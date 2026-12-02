import {
  AbsoluteFill,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CursorIcon, GrokIcon } from "./Icons";
import { easeInOut, easeOut, tween } from "./motion";
import { centered, mono, SceneStage } from "./SceneStage";

const pixelRows = [4, 7, 10, 10, 10, 10, 10, 8, 5, 2];

const pixels = pixelRows.flatMap((count, row) =>
  Array.from({ length: count }, (_, column) => {
    const id = `${row}-${column}`;
    const x = (column - (count - 1) / 2) * 20;
    const y = (row - 4.5) * 20 - 54;
    const angle = random(`${id}-angle`) * Math.PI * 2;
    const distance = 180 + random(`${id}-distance`) * 335;
    return {
      id,
      x,
      y,
      scatterX: x + Math.cos(angle) * distance,
      scatterY: y + Math.sin(angle) * distance * 0.75,
      targetX: (random(`${id}-target`) - 0.5) * 740,
      targetY: -Math.abs(x) * 0.08 + (random(`${id}-y`) - 0.5) * 100,
      spin: (random(`${id}-spin`) - 0.5) * 210,
      brightness: 0.52 + random(`${id}-shade`) * 0.48,
      delay: random(`${id}-delay`) * 9,
    };
  }),
);

const tearBands = [
  { inset: "13% 0 77%", shift: -42, color: "#ff4c89" },
  { inset: "33% 0 56%", shift: 34, color: "#64e5ff" },
  { inset: "54% 0 36%", shift: -52, color: "#6c94ff" },
  { inset: "75% 0 16%", shift: 27, color: "#ffffff" },
];

export const RenameGlitchRebuild = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame, fps, config: { damping: 17, stiffness: 125 } });
  const breath = Math.sin(frame * 0.135);
  const disruption = tween(frame, [44, 45, 55, 66, 75], [0, 1, 0.75, 0.45, 0]);
  const jitter = (random(`tear-${frame}`) - 0.5) * disruption;
  const rebuild = spring({
    frame: frame - 102,
    fps,
    config: { damping: 13, stiffness: 142 },
  });

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          width: 1000,
          height: 790,
          background:
            "radial-gradient(ellipse, #719cff2a, #526cf014 31%, transparent 66%)",
          opacity: tween(
            frame,
            [0, 18, 43, 50, 96, 118],
            [0, 1, 0.86, 0.12, 0.12, 1],
          ),
          scale: 1 + breath * 0.04,
        }}
      />
      <div
        style={{
          ...centered,
          width: 710,
          height: 306,
          opacity: tween(frame, [0, 9, 48, 63], [0, 1, 1, 0]),
          scale: 0.83 + intro * 0.17,
          filter: `grayscale(${tween(frame, [44, 45], [0, 1])})`,
          transform: `perspective(800px) rotateY(${breath * 9}deg) rotateX(${breath * -5}deg) translateX(${jitter * 55}px)`,
          textAlign: "center",
        }}
      >
        <CursorIcon
          size={218}
          style={{ filter: `drop-shadow(0 0 ${32 + breath * 11}px #b6d1ff75)` }}
        />
        <div
          style={{
            marginTop: 38,
            font: `600 25px ${mono}`,
            letterSpacing: ".24em",
            color: "#b4c5e2",
          }}
        >
          AI CODING LEGEND
        </div>
      </div>
      {frame >= 45 && frame < 75 ? (
        <>
          <AbsoluteFill
            style={{
              background:
                "repeating-linear-gradient(180deg, transparent 0px 5px, #a1c5ff36 5px 6px, transparent 6px 9px)",
              maskImage:
                "radial-gradient(ellipse at center, black 0%, transparent 52%)",
              opacity: disruption * (0.5 + random(`scan-${frame}`) * 0.5),
              translate: `0 ${frame % 5}px`,
            }}
          />
          {tearBands.map(({ inset, shift, color }, index) => (
            <div
              key={inset}
              style={{
                ...centered,
                top: "calc(50% - 44px)",
                width: 218,
                height: 218,
                color,
                opacity:
                  disruption * (0.38 + random(`band-${index}-${frame}`) * 0.55),
                clipPath: `inset(${inset})`,
                transform: `translateX(${shift + jitter * 75}px)`,
                mixBlendMode: "screen",
              }}
            >
              <CursorIcon size={218} />
            </div>
          ))}
        </>
      ) : null}

      {frame >= 51 && frame < 116
        ? pixels.map((pixel) => {
            const scatter = tween(
              frame,
              [52 + pixel.delay, 83],
              [0, 1],
              easeOut,
            );
            const gather = tween(
              frame,
              [89 + pixel.delay * 0.4, 111],
              [0, 1],
              easeInOut,
            );
            const x =
              (pixel.x + (pixel.scatterX - pixel.x) * scatter) * (1 - gather) +
              pixel.targetX * gather;
            const y =
              (pixel.y + (pixel.scatterY - pixel.y) * scatter) * (1 - gather) +
              pixel.targetY * gather;
            return (
              <div
                key={pixel.id}
                style={{
                  ...centered,
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  width: 18,
                  height: 18,
                  opacity:
                    tween(
                      frame,
                      [51, 59, 81, 90, 105, 116],
                      [0, 1, 0.4, 0.37, 0.92, 0],
                    ) * pixel.brightness,
                  scale: tween(scatter, [0, 1], [1, 0.38]) + gather * 0.26,
                  rotate: `${pixel.spin * scatter * (1 - gather)}deg`,
                  background: frame < 89 ? "#e5e8f0" : "#b4dcff",
                  boxShadow: "0 0 14px #9fbbff80",
                }}
              />
            );
          })
        : null}

      <div
        style={{
          ...centered,
          textAlign: "center",
          whiteSpace: "nowrap",
          opacity: tween(frame, [101, 112], [0, 1]),
          scale: 0.64 + 0.36 * rebuild,
          textShadow: "0 0 54px #71a7ff66",
        }}
      >
        <GrokIcon
          size={103}
          style={{
            color: "#c6e2ff",
            filter: "drop-shadow(0 0 24px #76a5ffa0)",
          }}
        />
        <div
          style={{
            marginTop: 14,
            fontSize: 142,
            fontWeight: 760,
            lineHeight: 1,
            letterSpacing: "-.076em",
          }}
        >
          Grok Build
        </div>
      </div>
    </SceneStage>
  );
};
