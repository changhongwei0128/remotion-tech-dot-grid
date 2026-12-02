import type { ReactNode } from "react";
import {
  AbsoluteFill,
  createEffect,
  HtmlInCanvas,
  useVideoConfig,
} from "remotion";

const vertexSource = `#version 300 es
  out vec2 uv;
  void main() {
    uv = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
  }
`;

const fragmentSource = `#version 300 es
  precision highp float;
  uniform sampler2D scene;
  uniform vec2 aspect;
  uniform float strength;
  in vec2 uv;
  out vec4 color;

  void main() {
    vec2 offset = uv - 0.5;
    vec2 distance = offset * aspect;
    float radiusSquared = 4.0 * dot(distance, distance) / dot(aspect, aspect);
    vec2 samplePoint = 0.5 + offset * (1.0 + strength * radiusSquared) / (1.0 + strength);
    color = texture(scene, samplePoint);
  }
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not allocate a fisheye shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(message ?? "Could not compile the fisheye shader");
  }
  return shader;
}

function createLens(target: HTMLCanvasElement) {
  const gl = target.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw new Error("Could not start WebGL for the fisheye lens");

  const program = gl.createProgram();
  const texture = gl.createTexture();
  if (!program || !texture)
    throw new Error("Could not allocate the fisheye effect");

  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(
      gl.getProgramInfoLog(program) ?? "Could not link the fisheye effect",
    );
  }

  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.uniform1i(gl.getUniformLocation(program, "scene"), 0);

  return {
    gl,
    program,
    texture,
    strength: gl.getUniformLocation(program, "strength"),
    aspect: gl.getUniformLocation(program, "aspect"),
  };
}

const fisheye = createEffect<
  { strength: number },
  ReturnType<typeof createLens>
>({
  type: "com.finqube.radialLens",
  label: "Radial Lens",
  documentationLink: null,
  backend: "webgl2",
  schema: {
    strength: {
      type: "number",
      min: 0,
      max: 1,
      step: 0.01,
      default: 0.34,
      description: "Fisheye strength",
      hiddenFromList: false,
    },
  },
  calculateKey: ({ strength }) => String(strength),
  validateParams: ({ strength }) => {
    if (!Number.isFinite(strength) || strength < 0 || strength > 1) {
      throw new Error("Fisheye strength must be between 0 and 1");
    }
  },
  setup: createLens,
  apply: ({ source, width, height, state, params, flipSourceY }) => {
    const { gl } = state;
    gl.viewport(0, 0, width, height);
    gl.useProgram(state.program);
    gl.bindTexture(gl.TEXTURE_2D, state.texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flipSourceY);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      source as TexImageSource,
    );
    gl.uniform2f(state.aspect, width / height, 1);
    gl.uniform1f(state.strength, params.strength);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  },
  cleanup: ({ gl, texture, program }) => {
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  },
});

export function Lens({
  children,
  strength,
}: {
  children: ReactNode;
  strength: number;
}) {
  const { width, height } = useVideoConfig();
  if (strength === 0) return children;

  if (!HtmlInCanvas.isSupported()) {
    return (
      <AbsoluteFill style={{ scale: 1 + 0.68 * strength }}>
        {children}
      </AbsoluteFill>
    );
  }

  return (
    <HtmlInCanvas
      width={width}
      height={height}
      pixelDensity={1.5}
      showInTimeline={false}
      effects={[fisheye({ strength })]}
    >
      {children}
    </HtmlInCanvas>
  );
}
