import { useCurrentFrame } from "remotion";
import {
  CursorIcon,
  HeartIcon,
  ReplyIcon,
  RepostIcon,
  ShareIcon,
  VerifiedIcon,
  ViewsIcon,
  XIcon,
} from "./Icons";
import { easeOut, tween } from "./motion";
import { mono } from "./SceneStage";

const sparks = Array.from({ length: 7 }, (_, index) => ({
  angle: (index * Math.PI * 2) / 7,
  radius: 45 + (index % 3) * 13,
  size: index % 3 === 0 ? 17 : 7,
}));

const HeartBurst = () => {
  const frame = useCurrentFrame();
  const cycle = frame % 12;
  const turn = Math.floor(frame / 12);
  const progress = tween(cycle, [2, 11], [0, 1], easeOut);
  const visibility = tween(cycle, [2, 3, 6, 11], [0, 0.95, 0.72, 0]);

  return (
    <div
      style={{
        position: "relative",
        display: "grid",
        placeItems: "center",
        width: 50,
        height: 48,
      }}
    >
      <div
        style={{
          display: "flex",
          color: cycle >= 2 ? "#ff547d" : "#adb9ce",
          scale: tween(cycle, [0, 1, 4, 7, 11], [1, 0.73, 1.32, 0.95, 1]),
          filter: cycle >= 2 ? "drop-shadow(0 0 10px #ff355e80)" : undefined,
        }}
      >
        <HeartIcon size={39} filled={cycle >= 2} />
      </div>
      <div
        style={{
          position: "absolute",
          width: 42,
          height: 42,
          border: "2px solid #ff6b8c",
          borderRadius: "50%",
          opacity: visibility * 0.52,
          scale: 0.72 + progress * 1.95,
        }}
      />
      {sparks.map(({ angle, radius, size }, index) => {
        const direction = angle + turn * 0.31;
        return (
          <div
            key={angle}
            style={{
              position: "absolute",
              display: "grid",
              placeItems: "center",
              width: size,
              height: size,
              color: index % 2 ? "#ffa0b0" : "#ff537d",
              opacity: visibility,
              scale: 1 - progress * 0.42,
              translate: `${Math.cos(direction) * radius * progress}px ${Math.sin(direction) * radius * progress}px`,
            }}
          >
            {size === 17 ? (
              <HeartIcon size={size} filled />
            ) : (
              <div
                style={{
                  width: size,
                  height: size,
                  borderRadius: "50%",
                  background: "currentColor",
                  boxShadow: "0 0 9px currentColor",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const countFormat = new Intl.NumberFormat("en-US");

export const TweetCard = ({ animated = true }: { animated?: boolean }) => {
  const frame = useCurrentFrame();
  const count = tween(frame, [14, 91], [0, 4_200_000], easeOut);
  const number =
    !animated || frame >= 91 ? "4.2M" : countFormat.format(Math.floor(count));
  const zoom = animated
    ? tween(frame, [19, 43, 81, 94, 111], [1, 1.09, 1.04, 1.13, 1], easeOut)
    : 1;
  const highlight = animated
    ? tween(frame, [16, 43, 81, 95, 111], [0, 0.34, 0.17, 0.8, 0.24])
    : 0;

  return (
    <article
      style={{
        position: "relative",
        width: 832,
        boxSizing: "border-box",
        borderRadius: 39,
        padding: "39px 45px 35px",
        isolation: "isolate",
        background:
          "linear-gradient(146deg,#191f2f 0%, #101520 44%, #090d17 100%)",
        border: "1px solid #8499b766",
        color: "#f5f7ff",
        boxShadow:
          "0 46px 100px #000c, 0 0 76px #638cff20, inset 0 1px #e2edff26",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          borderRadius: "inherit",
          zIndex: -1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-50% -75%",
            opacity: animated ? 0.22 : 0,
            background:
              "linear-gradient(116deg, transparent 39%, #b3ceff36 48%, #c4ddff6a 50%, transparent 58%)",
            translate: `${tween(frame, [4, 141], [-1060, 1080])}px 0`,
          }}
        />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 21 }}>
        <div
          style={{
            width: 78,
            height: 78,
            display: "grid",
            placeItems: "center",
            borderRadius: 24,
            background: "linear-gradient(140deg,#303d58,#121826)",
            border: "1px solid #849ac559",
          }}
        >
          <CursorIcon size={50} />
        </div>
        <div style={{ display: "grid", gap: 5 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 33,
              fontWeight: 740,
              lineHeight: 1,
            }}
          >
            Cursor <VerifiedIcon size={28} />
          </div>
          <div style={{ font: `400 22px ${mono}`, color: "#a1afc5" }}>
            @cursor_ai · 10h
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 13,
            color: "#b6c2d6",
          }}
        >
          <span style={{ fontSize: 18, letterSpacing: "0.08em" }}>
            推文示意
          </span>
          <XIcon size={36} style={{ color: "#e8edf8" }} />
        </div>
      </div>

      <div style={{ paddingBlock: "49px 43px", lineHeight: 1.13 }}>
        <div
          style={{ fontSize: 39, letterSpacing: "-.03em", color: "#cdd7e8" }}
        >
          Cursor is now
        </div>
        <div
          style={{
            marginTop: 4,
            fontSize: 89,
            fontWeight: 755,
            letterSpacing: "-.07em",
          }}
        >
          Grok Build.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 36,
          paddingTop: 24,
          height: 56,
          borderTop: "1px solid #91a9d03b",
          color: "#9caac1",
        }}
      >
        <ReplyIcon size={33} />
        <RepostIcon size={36} />
        {animated ? <HeartBurst /> : <HeartIcon size={37} />}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 13,
            color: "#d9e9ff",
          }}
        >
          <ViewsIcon size={38} />
          <span
            style={{
              display: "inline-block",
              transformOrigin: "left center",
              scale: zoom,
              font: `700 44px ${mono}`,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "-.045em",
              color: "#f1f8ff",
              textShadow: `0 0 23px rgba(112,182,255,${highlight})`,
              WebkitTextStroke: `${highlight}px #a4dbff`,
            }}
          >
            {number}
          </span>
        </div>
        <span style={{ display: "flex", marginLeft: "auto" }}>
          <ShareIcon size={32} />
        </span>
      </div>
    </article>
  );
};
