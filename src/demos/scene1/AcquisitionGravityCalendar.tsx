import type { CSSProperties } from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CursorIcon, SpaceXIcon } from "./Icons";
import { easeInOut, easeOut, tween } from "./motion";
import { centered, mono, SceneStage } from "./SceneStage";

const tile: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 134,
  height: 134,
  border: "1px solid #9eb7f673",
  borderRadius: 30,
  background: "linear-gradient(146deg,#212c44,#0b101a)",
  boxShadow: "inset 0 1px #ffffff26, 0 15px 38px #0009",
};

const CalendarHalf = ({
  number,
  half,
  rotation = 0,
  moving = false,
}: {
  number: number;
  half: "top" | "bottom";
  rotation?: number;
  moving?: boolean;
}) => {
  const upper = half === "top";
  return (
    <div
      style={{
        position: "absolute",
        top: upper ? 0 : 87,
        width: "100%",
        height: 85,
        overflow: "hidden",
        borderRadius: upper ? "18px 18px 3px 3px" : "3px 3px 18px 18px",
        background: upper
          ? "linear-gradient(#293248,#151b29)"
          : "linear-gradient(#111623,#1c2538)",
        boxShadow: upper ? "inset 0 1px #a4b9df58" : "inset 0 -1px #9db1da36",
        transform: moving ? `rotateX(${rotation}deg)` : undefined,
        transformOrigin: upper ? "bottom" : "top",
        backfaceVisibility: "hidden",
        zIndex: moving ? 2 : 1,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: upper ? 0 : -87,
          width: "100%",
          height: 172,
          display: "grid",
          placeItems: "center",
          font: `700 121px ${mono}`,
          letterSpacing: "-.08em",
          color: "#eef4ff",
          paddingRight: 6,
          boxSizing: "border-box",
        }}
      >
        {String(number).padStart(2, "0")}
      </div>
    </div>
  );
};

const FlipCalendar = () => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - 83);
  const page = Math.min(4, Math.floor(elapsed / 10));
  const progress = elapsed % 10;
  const nextPage = Math.min(4, page + 1);

  return (
    <div
      style={{
        position: "relative",
        width: 267,
        height: 172,
        perspective: 620,
        border: "1px solid #7f96bc69",
        borderRadius: 19,
        boxShadow: "0 21px 64px #000b, 0 0 35px #79a3ff24",
        background: "#03050a",
      }}
    >
      <CalendarHalf number={nextPage} half="top" />
      <CalendarHalf number={page} half="bottom" />
      {page === 4 ? null : frame < 83 || progress < 5 ? (
        <CalendarHalf
          number={page}
          half="top"
          rotation={
            frame < 83 ? 0 : tween(progress, [0, 5], [0, -90], easeInOut)
          }
          moving
        />
      ) : (
        <CalendarHalf
          number={nextPage}
          half="bottom"
          rotation={tween(progress, [5, 10], [90, 0], easeOut)}
          moving
        />
      )}
      {[16, 16 + 228].map((left) => (
        <div
          key={left}
          style={{
            position: "absolute",
            left,
            top: 77,
            width: 7,
            height: 18,
            zIndex: 3,
            borderRadius: 4,
            background: "linear-gradient(#a2b5d3,#3c4a65)",
          }}
        />
      ))}
    </div>
  );
};

export const AcquisitionGravityCalendar = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = tween(frame, [0, 15], [0, 1], easeOut);
  const value = spring({
    frame: frame - 10,
    fps,
    config: { damping: 17, stiffness: 147 },
  });
  const pull = tween(frame, [34, 43, 71], [0, 0.045, 1], easeInOut);
  const merge = tween(frame, [62, 68, 81], [0, 1, 0], easeOut);
  const panel = spring({
    frame: frame - 72,
    fps,
    config: { damping: 18, stiffness: 145 },
  });
  const label = spring({
    frame: frame - 122,
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const brandY = 680;
  const spaceX = 264;
  const cursorX = 816;
  const brandBase: CSSProperties = {
    ...centered,
    top: brandY,
    display: "grid",
    justifyItems: "center",
    gap: 14,
    fontSize: 36,
    fontWeight: 730,
    letterSpacing: "-.055em",
    opacity: intro,
  };

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          top: 860,
          width: 1080,
          height: 1130,
          background: "radial-gradient(ellipse, #557cda27, transparent 67%)",
          opacity: intro,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: spaceX,
          top: brandY - 16,
          width: cursorX - spaceX,
          height: 1,
          background:
            "repeating-linear-gradient(90deg, #9dbeff83 0 6px, transparent 6px 15px)",
          opacity: tween(frame, [19, 32, 70], [0, 0.7, 0]),
        }}
      />
      {[0, 1, 2].map((index) => {
        const start = 28 + index * 9;
        const radius = tween(frame, [start, start + 35], [165, 665], easeOut);
        return (
          <div
            key={index}
            style={{
              ...centered,
              left: spaceX,
              top: brandY - 28,
              width: radius,
              height: radius * 0.69,
              border: "2px solid #7baaff",
              borderRadius: "50%",
              boxShadow: "0 0 22px #5994ff77 inset, 0 0 17px #5994ff55",
              opacity: tween(
                frame,
                [start, start + 5, start + 35],
                [0, 0.64, 0],
              ),
            }}
          />
        );
      })}
      <div
        style={{
          ...brandBase,
          left:
            spaceX +
            (540 - spaceX) * tween(frame, [72, 105], [0, 1], easeInOut),
          scale: 1 + merge * 0.14,
        }}
      >
        <div
          style={{
            ...tile,
            boxShadow: `inset 0 1px #ffffff30, 0 0 ${18 + merge * 75}px #7aabff${merge > 0 ? "ad" : "35"}`,
          }}
        >
          <SpaceXIcon size={81} />
        </div>
        <span>SpaceX</span>
      </div>
      <div
        style={{
          ...brandBase,
          left: cursorX + (spaceX - cursorX) * pull,
          top: brandY - Math.sin(pull * Math.PI) * 75,
          opacity: intro * tween(pull, [0, 0.77, 1], [1, 0.9, 0]),
          scale: 1 - pull * 0.75,
          rotate: `${-pull * 24}deg`,
        }}
      >
        <div style={tile}>
          <CursorIcon size={79} />
        </div>
        <span>Cursor</span>
      </div>

      <div
        style={{
          ...centered,
          top: 879,
          textAlign: "center",
          whiteSpace: "nowrap",
          opacity: tween(frame, [10, 17], [0, 1]),
          scale: 0.88 + value * 0.12,
        }}
      >
        <div
          style={{
            padding: "22px 35px 25px",
            border: "1px solid #9ac0ff73",
            borderRadius: 18,
            background: "linear-gradient(170deg,#283b60,#111b2e)",
            boxShadow:
              "0 12px 36px #0009, inset 0 1px #c6e0ff4d, 0 0 50px #5e97ff29",
            color: "#eaf4ff",
            font: `700 76px ${mono}`,
            letterSpacing: "-.07em",
          }}
        >
          $60,000,000,000
        </div>
        <div style={{ marginTop: 18, color: "#aabbd8", fontSize: 30 }}>
          600 亿美元
        </div>
      </div>

      <div
        style={{
          ...centered,
          top: 1171 + (1 - panel) * 94,
          opacity: tween(frame, [72, 86], [0, 1]),
        }}
      >
        <FlipCalendar />
      </div>
      <div
        style={{
          ...centered,
          top: 1347,
          padding: "14px 37px 17px",
          borderRadius: 80,
          background: "linear-gradient(150deg,#592620,#2a1317)",
          border: "1px solid #ff927d94",
          color: "#ffd2bd",
          fontSize: 42,
          fontWeight: 730,
          whiteSpace: "nowrap",
          boxShadow: "0 0 36px #fe65383d",
          opacity: tween(frame, [122, 130], [0, 1]),
          scale: 0.71 + label * 0.29,
        }}
      >
        不到 4 个月
      </div>
    </SceneStage>
  );
};
