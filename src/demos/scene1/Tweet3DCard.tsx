import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { tween } from "./motion";
import { centered, SceneStage } from "./SceneStage";
import { TweetCard } from "./TweetCard";

export const Tweet3DCard = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 105 } });
  const time = frame / fps;
  const rise = Math.sin(time * 2.3) * 16;
  const pitch = 4 + Math.sin(time * 2.1 + 0.5) * 5;
  const yaw = Math.sin(time * 1.9 - 0.7) * 7.5;

  return (
    <SceneStage>
      <div
        style={{
          ...centered,
          width: 1080,
          height: 920,
          background: "radial-gradient(ellipse, #568aff2c, transparent 67%)",
          opacity: tween(frame, [0, 25], [0, 1]),
        }}
      />
      <div
        style={{
          ...centered,
          perspective: 1180,
          opacity: tween(frame, [0, 10], [0, 1]),
        }}
      >
        <div
          style={{
            transform: `translateY(${(1 - enter) * 92 + rise}px) scale(${0.9 + enter * 0.1}) rotateX(${pitch}deg) rotateY(${yaw}deg)`,
          }}
        >
          <TweetCard />
        </div>
      </div>
    </SceneStage>
  );
};
