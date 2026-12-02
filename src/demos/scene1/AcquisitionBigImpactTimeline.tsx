import { random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SpaceXIcon } from "./Icons";
import { easeOut, tween } from "./motion";
import { centered, SceneStage } from "./SceneStage";

const trackWidth = 690;
const impactFrame = 19;

export const AcquisitionBigImpactTimeline = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebound = spring({
    frame: frame - impactFrame,
    fps,
    config: { damping: 13, stiffness: 220 },
  });
  const drop = tween(
    frame,
    [0, impactFrame],
    [-540, 0],
    (value) => value ** 2.7,
  );
  const shake = tween(frame, [impactFrame, impactFrame + 15], [1, 0], easeOut);
  const shiftX = (random(`impact-x-${frame}`) * 2 - 1) * shake * 22;
  const shiftY = (random(`impact-y-${frame}`) * 2 - 1) * shake * 26;
  const trail = tween(frame, [73, 105], [0, trackWidth], easeOut);
  const arrive = spring({
    frame: frame - 105,
    fps,
    config: { damping: 12, stiffness: 175 },
  });
  const arrivalLight = tween(frame, [104, 108, 128], [0, 1, 0], easeOut);
  const shock = tween(
    frame,
    [impactFrame, impactFrame + 32],
    [0.22, 1.8],
    easeOut,
  );

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          top: 913,
          width: 1170,
          height: 990,
          background:
            "radial-gradient(ellipse, #c5ff691e, #6297320c 42%, transparent 68%)",
          opacity: tween(frame, [3, 19, 45, 110], [0, 1, 0.66, 0.83]),
        }}
      />
      <div
        style={{
          ...centered,
          width: 1070,
          height: 890,
          transform: `translate(${shiftX}px, ${shiftY}px)`,
        }}
      >
        <div
          style={{
            ...centered,
            top: 435,
            width: 730,
            height: 360,
            borderRadius: "50%",
            border: "2px solid #d9ff96",
            boxShadow: "0 0 28px #c4ff68aa, inset 0 0 32px #a4f24255",
            scale: shock,
            opacity: tween(
              frame,
              [18, 19, 23, 51],
              [0, 0.77, 0.47, 0],
              easeOut,
            ),
          }}
        />
        <div
          style={{
            ...centered,
            top: 328 + drop - tween(rebound, [1, 1.25], [0, 28]),
            textAlign: "center",
            whiteSpace: "nowrap",
            opacity: tween(frame, [0, 8], [0, 1]),
          }}
        >
          <div
            style={{
              fontSize: 268,
              fontWeight: 850,
              lineHeight: 0.98,
              letterSpacing: "-.04em",
              paddingRight: 20,
              color: "#e9ffd0",
              textShadow: "0 0 48px #b7ff7677, 0 13px 65px #000a",
              scale: `1 ${frame < impactFrame ? 1.07 : 0.86 + rebound * 0.14}`,
            }}
          >
            $60B
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              marginTop: 23,
              fontSize: 35,
              fontWeight: 530,
              color: "#d0dfc2",
              opacity: tween(frame, [19, 34], [0, 1], easeOut),
            }}
          >
            <SpaceXIcon size={36} /> 600 亿美元 · SpaceX 收购
          </div>
        </div>

        <div
          style={{
            ...centered,
            top: 609,
            width: trackWidth,
            height: 108,
            opacity: tween(frame, [56, 69], [0, 1]),
            translate: `-50% calc(-50% + ${tween(frame, [56, 73], [25, 0], easeOut)}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 18,
              width: `${tween(frame, [57, 74], [0, 100], easeOut)}%`,
              height: 3,
              background: "#77876e61",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 18,
              width: trail,
              height: 3,
              background: "linear-gradient(90deg,#95c66a,#e0ffa4)",
              boxShadow: "0 0 17px #a8f461aa",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: trail,
              top: 19,
              translate: "-50% -50%",
              width: 20,
              height: 20,
              borderRadius: "50%",
              background: "#eaffc8",
              boxShadow: "0 0 32px #adff65",
              opacity: tween(frame, [69, 73], [0, 1]),
            }}
          />
          {[
            { text: "收购完成", x: 0 },
            { text: "今日改名", x: trackWidth },
          ].map(({ text, x }) => (
            <div
              key={text}
              style={{
                position: "absolute",
                left: x,
                top: 2,
                translate: "-50% 0",
                display: "grid",
                justifyItems: "center",
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 33,
                  height: 33,
                  borderRadius: "50%",
                  boxSizing: "border-box",
                  border: `2px solid ${x === 0 || frame >= 105 ? "#daffb091" : "#8397776e"}`,
                }}
              />
              <div
                style={{
                  color: x === 0 || frame >= 105 ? "#dbefcf" : "#9daa94",
                  fontSize: 28,
                  whiteSpace: "nowrap",
                }}
              >
                {text}
              </div>
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              left: trackWidth,
              top: 19,
              translate: "-50% -50%",
              width: 86,
              height: 86,
              border: "2px solid #e0ffaf",
              borderRadius: "50%",
              scale: tween(frame, [104, 130], [0.16, 1.15], easeOut),
              opacity: arrivalLight * 0.75,
            }}
          />
        </div>
        <div
          style={{
            ...centered,
            top: 520,
            left: 880,
            whiteSpace: "nowrap",
            padding: "13px 29px 15px",
            borderRadius: 50,
            border: "1px solid #f3ffd5",
            background: "#d8f5a1",
            color: "#17200f",
            fontSize: 37,
            fontWeight: 780,
            boxShadow: "0 0 40px #c4ff6a55",
            opacity: tween(frame, [105, 111], [0, 1]),
            scale: 0.62 + arrive * 0.38,
          }}
        >
          &lt; 4 个月
        </div>
      </div>
    </SceneStage>
  );
};
