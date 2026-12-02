import { Composition, Folder } from "remotion";
import { TechDotGrid } from "./Composition";
import { FinqubeCardTour, finqubeSchema } from "./demos/finqube/FinqubeCardTour";
import { AcquisitionBigImpactTimeline } from "./demos/scene1/AcquisitionBigImpactTimeline";
import { AcquisitionGlassCardStack } from "./demos/scene1/AcquisitionGlassCardStack";
import { AcquisitionGravityCalendar } from "./demos/scene1/AcquisitionGravityCalendar";
import { RenameFlipCard } from "./demos/scene1/RenameFlipCard";
import { RenameGitDiff } from "./demos/scene1/RenameGitDiff";
import { RenameGlitchRebuild } from "./demos/scene1/RenameGlitchRebuild";
import { Tweet3DCard } from "./demos/scene1/Tweet3DCard";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="TechDotGrid"
        component={TechDotGrid}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="FinqubeCardTour"
        component={FinqubeCardTour}
        width={720}
        height={1280}
        fps={60}
        durationInFrames={360}
        schema={finqubeSchema}
        defaultProps={{
          accent: "#d9ff83",
          background: "#042f20",
          incomeTitle: "Track Income",
          invoiceTitle: "Manage Invoices",
          transactionsTitle: "Organize Transactions",
          outroTitle: "Understand\nBusiness",
          motionBlur: true,
          fisheyeStrength: 0.34,
        }}
      />
      <Folder name="Scene1-Demos">
        <Composition
          id="Scene1-Rename-A-GitDiff"
          component={RenameGitDiff}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Rename-B-GlitchRebuild"
          component={RenameGlitchRebuild}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Rename-C-3DFlipCard"
          component={RenameFlipCard}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Tweet-3DCard"
          component={Tweet3DCard}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Acquisition-1-GravityCalendar"
          component={AcquisitionGravityCalendar}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Acquisition-2-BigImpactTimeline"
          component={AcquisitionBigImpactTimeline}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="Scene1-Acquisition-3-GlassCardStack"
          component={AcquisitionGlassCardStack}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
