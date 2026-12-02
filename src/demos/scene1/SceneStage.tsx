import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { TechDotGrid } from "../../Composition";
import { CursorIcon, GrokIcon } from "./Icons";

export const mono = '"Cascadia Mono", Consolas, "Microsoft YaHei", monospace';

export const centered: CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "50%",
  translate: "-50% -50%",
};

export const SceneStage = ({ children }: { children: ReactNode }) => (
  <AbsoluteFill
    style={{
      overflow: "hidden",
      color: "#f4f7ff",
      fontFamily:
        'Inter, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif',
    }}
  >
    <TechDotGrid />
    {children}
  </AbsoluteFill>
);

export const BrandLockup = ({
  brand,
  fontSize,
  iconSize,
  stacked = false,
}: {
  brand: "Cursor" | "Grok Build";
  fontSize: number;
  iconSize: number;
  stacked?: boolean;
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: stacked ? "column" : "row",
      alignItems: "center",
      justifyContent: "center",
      gap: stacked ? fontSize * 0.29 : fontSize * 0.24,
      color: "inherit",
      whiteSpace: "nowrap",
      fontSize,
      fontWeight: 720,
      letterSpacing: "-.065em",
      lineHeight: 1,
    }}
  >
    {brand === "Cursor" ? (
      <CursorIcon size={iconSize} />
    ) : (
      <GrokIcon size={iconSize} />
    )}
    <span>{brand}</span>
  </div>
);
