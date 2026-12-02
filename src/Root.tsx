import { Composition } from "remotion";
import { TechDotGrid } from "./Composition";

export const RemotionRoot = () => {
  return (
    <Composition
      id="TechDotGrid"
      component={TechDotGrid}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
