import type { CSSProperties } from "react";
import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { easeInOut, easeOut, tween } from "./motion";
import { BrandLockup, centered, SceneStage } from "./SceneStage";

const face: CSSProperties = {
  display: "grid",
  placeItems: "center",
  backfaceVisibility: "hidden",
  overflow: "hidden",
  borderRadius: 44,
  border: "1px solid #aeccff55",
};

export const RenameFlipCard = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = spring({ frame, fps, config: { damping: 19, stiffness: 130 } });
  const flip = tween(frame, [85, 121], [0, 180], easeInOut);
  const overshoot = tween(frame, [119, 125, 144], [0, 6, 0], easeInOut);
  const settle = spring({
    frame: frame - 121,
    fps,
    config: { damping: 11, stiffness: 160 },
  });
  const breath = tween(frame, [0, 12, 45, 82], [0, 1, 1, 0]);
  const tiltX = -3 + Math.sin(frame * 0.1) * 4 * breath;
  const tiltY = Math.sin(frame * 0.083 + 0.4) * 7 * breath;
  const depth =
    tween(frame, [45, 84, 117, 126], [0, -140, 36, 18], easeInOut) *
    (1 - settle);
  const edgeLight = tween(frame, [0, 15, 45, 75], [0, 1, 0.86, 0.04]);
  const backLight = tween(frame, [99, 112, 125], [0.15, 1, 0.82], easeOut);

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          width: 1050,
          height: 950,
          background: "radial-gradient(ellipse, #5b84e129, transparent 67%)",
          opacity: tween(
            frame,
            [0, 17, 45, 83, 111, 133],
            [0, 0.75, 0.75, 0.18, 1, 0.77],
          ),
        }}
      />
      <div
        style={{
          ...centered,
          width: 824,
          height: 500,
          perspective: 1200,
          opacity: tween(frame, [0, 12], [0, 1]),
        }}
      >
        <AbsoluteFill
          style={{
            transformStyle: "preserve-3d",
            transform: `translateY(${(1 - entry) * 43}px) translateZ(${depth}px) rotateX(${tiltX * (1 - settle)}deg) rotateY(${flip + tiltY + overshoot}deg)`,
          }}
        >
          <div
            style={{
              ...centered,
              width: 6,
              height: 445,
              borderRadius: 6,
              background:
                "linear-gradient(transparent, #81a8eb 24%, #cce0ff 48%, #576f9d 79%, transparent)",
              boxShadow: "0 0 17px #7ca9f88a",
              transform: "rotateY(-90deg) translateZ(410px)",
              opacity: tween(frame, [96, 103, 111], [0, 0.92, 0]),
            }}
          />
          <AbsoluteFill
            style={{
              ...face,
              transform: "translateZ(1px)",
              background:
                "radial-gradient(ellipse at 24% 5%, #313c55 0%, #151c2b 39%, #0a0e17 100%)",
              boxShadow: "0 42px 110px #000b, inset 0 1px #fff2",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                padding: 2,
                background: `conic-gradient(from ${tween(frame, [0, 85], [12, 240])}deg, transparent 12%, #a5d0ff 30%, #7f8bff66 42%, transparent 56%, transparent 79%, #8bc5ff 94%, transparent)`,
                mask: "linear-gradient(white 0 0) content-box, linear-gradient(white 0 0)",
                maskComposite: "exclude",
                opacity: edgeLight,
              }}
            />
            <div
              style={{
                color: "#eef4ff",
                filter: "drop-shadow(0 0 23px #b4c8ff4f)",
                opacity: tween(frame, [45, 83], [1, 0.47], easeInOut),
              }}
            >
              <BrandLockup
                brand="Cursor"
                fontSize={96}
                iconSize={117}
                stacked
              />
            </div>
            <AbsoluteFill
              style={{
                background: "#000",
                opacity: tween(frame, [44, 85], [0, 0.53], easeInOut),
              }}
            />
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              ...face,
              transform: "rotateY(180deg) translateZ(1px)",
              background:
                "radial-gradient(ellipse at 49% 23%, #354c7b 0%, #161e35 45%, #090d18 100%)",
              boxShadow: `0 42px 110px #000b, inset 0 0 62px #6599ff3a, 0 0 ${56 * backLight}px #6b98ff50`,
            }}
          >
            <AbsoluteFill
              style={{
                opacity: tween(frame, [101, 114, 130], [0, 0.75, 0]),
                background:
                  "linear-gradient(113deg, transparent 35%, #b5d4ff30 49%, #cfe7ff13 53%, transparent 65%)",
                translate: `${tween(frame, [101, 130], [-380, 580])}px 0`,
              }}
            />
            <div
              style={{
                color: "#fff",
                filter: `drop-shadow(0 0 ${25 * backLight}px #a9c5ff99)`,
              }}
            >
              <BrandLockup
                brand="Grok Build"
                fontSize={103}
                iconSize={112}
                stacked
              />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </div>
    </SceneStage>
  );
};
