import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const spacing = 36;
const backgroundColor = "#020305";
const dotColor = "rgb(58 59 61)";

export const TechDotGrid = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const offset = (frame / durationInFrames) * spacing;

  return (
    <AbsoluteFill style={{ backgroundColor, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          // Extend the tile layer above the canvas so it can scroll a full row.
          top: -spacing,
          height: `calc(100% + ${spacing}px)`,
          backgroundImage: `radial-gradient(circle, ${dotColor} 0.85px, transparent 2.12px)`,
          backgroundSize: `${spacing}px ${spacing}px`,
          translate: `0 ${offset}px 0`,
          willChange: "translate",
        }}
      />
    </AbsoluteFill>
  );
};
