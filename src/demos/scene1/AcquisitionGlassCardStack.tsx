import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SpaceXIcon } from "./Icons";
import { easeInOut, easeOut, tween } from "./motion";
import { centered, mono, SceneStage } from "./SceneStage";
import { TweetCard } from "./TweetCard";

const digitHeight = 154;

const OdometerDigit = ({ position }: { position: number }) => {
  const digit = Math.floor(position);
  const offset = (position - digit) * digitHeight;

  return (
    <div
      style={{
        position: "relative",
        width: "0.62em",
        height: digitHeight,
        overflow: "hidden",
        maskImage:
          "linear-gradient(transparent, black 13%, black 88%, transparent)",
      }}
    >
      <div style={{ translate: `0 ${-offset}px` }}>
        {[digit, digit + 1].map((value) => (
          <div
            key={value}
            style={{
              height: digitHeight,
              display: "grid",
              placeItems: "center",
            }}
          >
            {value % 10}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AcquisitionGlassCardStack = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pushedBack = tween(frame, [0, 33], [0, 1], easeInOut);
  const slide = spring({
    frame: frame - 13,
    fps,
    config: { damping: 20, stiffness: 114, mass: 1.1 },
  });
  const highlight = spring({
    frame: frame - 91,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          top: 1024,
          width: 1080,
          height: 1120,
          background:
            "radial-gradient(ellipse,#6a9aff2f,#405d9d14 43%,transparent 69%)",
          opacity: tween(frame, [0, 38], [0.46, 1]),
        }}
      />
      <div
        style={{ ...centered, top: 917 - pushedBack * 187, perspective: 1100 }}
      >
        <div
          style={{
            transform: `translateZ(${-pushedBack * 135}px) scale(${1 - pushedBack * 0.12}) rotateX(${2 + pushedBack * 11}deg) rotateY(${-3 - pushedBack * 6}deg)`,
            opacity: 0.86 - pushedBack * 0.37,
            filter: `brightness(${0.87 - pushedBack * 0.29}) blur(${pushedBack * 2.5}px)`,
          }}
        >
          <TweetCard animated={false} />
        </div>
      </div>

      <div
        style={{
          ...centered,
          top: 1065 + (1 - slide) * 1320,
          perspective: 1200,
        }}
      >
        <article
          style={{
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box",
            width: 844,
            padding: "46px 53px 49px",
            borderRadius: 42,
            border: "1px solid #b3ceff75",
            backdropFilter: "blur(18px)",
            background:
              "linear-gradient(145deg,#334769ee 0%,#19243aef 42%,#0d1627f5 100%)",
            boxShadow:
              "0 48px 115px #000b, 0 0 65px #7aa5ff37, inset 0 1px #d9e7ff60",
            transform: `rotateX(${(1 - slide) * 24 - 2}deg) rotateY(${(1 - slide) * -5 + 2}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: tween(frame, [24, 39, 77], [0, 0.72, 0.17]),
              translate: `${tween(frame, [24, 78], [-640, 640], easeInOut)}px 0`,
              background:
                "linear-gradient(122deg,transparent 27%,#c6dcff29 49%,transparent 69%)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 17,
              color: "#c3d8fb",
              fontSize: 28,
              fontWeight: 660,
            }}
          >
            <SpaceXIcon size={42} />
            并购档案卡
          </div>
          <div
            style={{
              marginTop: 30,
              display: "flex",
              alignItems: "center",
              whiteSpace: "nowrap",
              font: `750 132px/${digitHeight}px ${mono}`,
              color: "#f3f8ff",
              textShadow: "0 0 32px #9abfff55",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span style={{ fontSize: 79, marginRight: 15, color: "#aaccfb" }}>
              $
            </span>
            <OdometerDigit position={tween(frame, [29, 78], [0, 6], easeOut)} />
            <OdometerDigit
              position={tween(frame, [31, 83], [0, 10], easeOut)}
            />
            <OdometerDigit
              position={tween(frame, [33, 88], [0, 20], easeOut)}
            />
            <span style={{ fontSize: 76, marginLeft: 24 }}>亿</span>
          </div>
          <div
            style={{
              marginTop: 5,
              color: "#c1d1ea",
              fontSize: 38,
              letterSpacing: "-.02em",
            }}
          >
            SpaceX 收购 Cursor
          </div>
          <div
            style={{
              marginTop: 34,
              borderTop: "1px solid #acccff42",
              paddingTop: 29,
            }}
          >
            <div
              style={{
                width: "fit-content",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "11px 22px 13px",
                borderRadius: 50,
                border: "1px solid #91bcff71",
                background: "linear-gradient(145deg,#355e96,#22375a)",
                boxShadow: "0 0 24px #70a2fa2e",
                color: "#eaf4ff",
                fontSize: 31,
                fontWeight: 700,
                opacity: tween(frame, [91, 101], [0, 1]),
                scale: 0.88 + highlight * 0.12,
                transformOrigin: "left center",
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: "#b4d9ff",
                  boxShadow: "0 0 13px #91c2ff",
                }}
              />
              距今 &lt; 4 个月
            </div>
          </div>
        </article>
      </div>
    </SceneStage>
  );
};
