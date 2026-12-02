import { type ReactNode, useId, useMemo } from "react";
import { AbsoluteFill, Img, useVideoConfig } from "remotion";

const mapRange = 0.55;

function createDisplacementMap(width: number, height: number) {
  const canvas = document.createElement("canvas");
  const mapWidth = (canvas.width = Math.ceil(width / 4));
  const mapHeight = (canvas.height = Math.ceil(height / 4));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create the lens displacement map");

  const image = context.createImageData(mapWidth, mapHeight);
  const halfWidth = width / 2;
  const halfHeight = height / 2;
  const cornerRadiusSquared = halfWidth ** 2 + halfHeight ** 2;
  const range = Math.max(width, height) * mapRange;

  // An inverse barrel transform samples inward by an amount that tends to zero at the corners.
  for (let row = 0; row < mapHeight; row++) {
    const y = ((row + 0.5) / mapHeight - 0.5) * height;
    for (let column = 0; column < mapWidth; column++) {
      const x = ((column + 0.5) / mapWidth - 0.5) * width;
      const falloff = (x * x + y * y) / cornerRadiusSquared - 1;
      const pixel = (row * mapWidth + column) * 4;
      image.data[pixel] = 255 * (0.5 + (x * falloff) / range);
      image.data[pixel + 1] = 255 * (0.5 + (y * falloff) / range);
      image.data[pixel + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

export function Lens({
  children,
  strength,
}: {
  children: ReactNode;
  strength: number;
}) {
  const id = `finqube-lens-${useId()}`;
  const { width, height } = useVideoConfig();
  const map = useMemo(
    () => createDisplacementMap(width, height),
    [width, height],
  );
  const displacement =
    (Math.max(width, height) * mapRange * strength) / (1 + strength);

  return (
    <>
      <Img
        src={map}
        alt=""
        showInTimeline={false}
        style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
      />
      <svg width={0} height={0} aria-hidden style={{ position: "absolute" }}>
        <filter
          id={id}
          x={0}
          y={0}
          width={width}
          height={height}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={map}
            width={width}
            height={height}
            preserveAspectRatio="none"
            result="radial-map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="radial-map"
            scale={displacement}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <AbsoluteFill
        style={{ filter: strength > 0 ? `url(#${id})` : undefined }}
      >
        {children}
      </AbsoluteFill>
    </>
  );
}
