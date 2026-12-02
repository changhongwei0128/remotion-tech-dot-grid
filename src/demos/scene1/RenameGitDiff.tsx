import type { CSSProperties } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GrokIcon } from "./Icons";
import { easeInOut, easeOut, tween } from "./motion";
import { BrandLockup, centered, mono, SceneStage } from "./SceneStage";

const shortcuts = [
  { label: "Tab", x: -272, y: -158, delay: 7, angle: -7 },
  { label: "Cmd+K", x: 273, y: -131, delay: 12, angle: 6 },
  { label: "Composer", x: 156, y: 165, delay: 17, angle: -4 },
];

const diffRow: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 25,
  height: 91,
  paddingInline: 26,
  borderLeft: "3px solid",
  fontSize: 43,
};

const newName = "Grok Build";

export const RenameGitDiff = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame, fps, config: { damping: 19, stiffness: 150 } });
  const introOut = tween(frame, [40, 55], [1, 0], easeInOut);
  const terminalIn = tween(frame, [45, 59], [0, 1], easeOut);
  const terminalOut = tween(frame, [111, 126], [1, 0], easeInOut);
  const deleteReveal = tween(frame, [54, 64], [0, 1], easeOut);
  const strike = tween(frame, [61, 79], [0, 100], easeInOut);
  const letters = Math.floor(tween(frame, [90, 109], [0, newName.length]));
  const breakout = spring({
    frame: frame - 110,
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          width: 1000,
          height: 760,
          background: "radial-gradient(ellipse, #779aff21, transparent 65%)",
          opacity: tween(
            frame,
            [0, 15, 43, 75, 108, 124],
            [0, 0.85, 0.85, 0.16, 0.16, 1],
          ),
        }}
      />

      <div
        style={{
          ...centered,
          opacity: tween(frame, [0, 10], [0, 1]) * introOut,
          scale: 0.86 + intro * 0.14,
        }}
      >
        <BrandLockup brand="Cursor" fontSize={115} iconSize={112} />
      </div>
      {shortcuts.map(({ label, x, y, delay, angle }) => {
        const enter = spring({
          frame: frame - delay,
          fps,
          config: { damping: 13, stiffness: 170 },
        });
        return (
          <div
            key={label}
            style={{
              ...centered,
              left: `calc(50% + ${x * enter * introOut}px)`,
              top: `calc(50% + ${y * enter * introOut}px)`,
              opacity: tween(frame, [delay, delay + 6], [0, 1]) * introOut,
              scale: 0.62 + enter * 0.38,
              rotate: `${angle}deg`,
              padding: "12px 23px",
              color: "#d7e8ff",
              background: "linear-gradient(180deg,#1c2941,#0c101a)",
              border: "1px solid #7191be80",
              borderRadius: 35,
              boxShadow: "inset 0 1px #d7e8ff42, 0 0 25px #a0c4ff21",
              fontFamily: mono,
              fontSize: 26,
            }}
          >
            {label}
          </div>
        );
      })}

      <div
        style={{
          ...centered,
          width: 800,
          fontFamily: mono,
          opacity: terminalIn * terminalOut,
          scale: tween(frame, [45, 62, 110, 126], [0.96, 1, 1, 1.05]),
          border: "1px solid #72809959",
          borderRadius: 26,
          background: "#0a0e16",
          overflow: "hidden",
          boxShadow: "0 28px 95px #000b, inset 0 1px #ffffff18",
        }}
      >
        <div
          style={{
            height: 76,
            display: "flex",
            alignItems: "center",
            gap: 23,
            paddingInline: 29,
            borderBottom: "1px solid #ffffff14",
            color: "#a1aec5",
            fontSize: 24,
          }}
        >
          <span style={{ color: "#80adf6" }}>›_</span>
          <span>git diff -- brand/name</span>
        </div>
        <div style={{ padding: "27px 26px 30px" }}>
          <div
            style={{
              ...diffRow,
              opacity: deleteReveal,
              color: "#ff8196",
              background: "#ff36551f",
              filter: `brightness(${tween(frame, [64, 89, 108], [1, 0.69, 0.48])})`,
            }}
          >
            <span>-</span>
            <span style={{ position: "relative" }}>
              Cursor
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "53%",
                  width: `${strike}%`,
                  height: 3,
                  background: "#ff7a8f",
                  boxShadow: "0 0 10px #ff4b6d",
                }}
              />
            </span>
          </div>
          <div
            style={{
              ...diffRow,
              opacity: tween(frame, [89, 92], [0, 1]),
              marginTop: 8,
              color: "#87f9b7",
              background: "#54ec961e",
            }}
          >
            <span>+</span>
            <span>
              {newName.slice(0, letters)}
              {letters < newName.length ? (
                <span style={{ opacity: frame % 8 < 5 ? 1 : 0.2 }}>▍</span>
              ) : null}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          ...centered,
          top: `calc(50% + ${tween(frame, [110, 129], [80, 0], easeOut)}px)`,
          opacity: tween(frame, [110, 116], [0, 1]),
          scale: 0.45 + breakout * 0.55,
          display: "flex",
          alignItems: "center",
          gap: 29,
          whiteSpace: "nowrap",
          fontSize: 128,
          fontWeight: 780,
          letterSpacing: "-.075em",
          lineHeight: 1,
          filter: "drop-shadow(0 0 26px #9acbff55)",
        }}
      >
        <GrokIcon
          size={106}
          style={{ opacity: tween(frame, [114, 126], [0, 1]) }}
        />
        <span>Grok Build</span>
      </div>
    </SceneStage>
  );
};
