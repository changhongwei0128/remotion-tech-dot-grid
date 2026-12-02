import { type ReactNode, useId } from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import {
  Breakdown,
  Card,
  Categories,
  Income,
  Invoice,
  Transactions,
} from "./Cards";
import { Lens } from "./Optics";
import { cameraAt, cameraVelocity, clamp } from "./camera";

const color = z.string().regex(/^#[0-9a-f]{6}$/i);
export const finqubeSchema = z.object({
  accent: color,
  background: color,
  incomeTitle: z.string().max(28),
  invoiceTitle: z.string().max(28),
  transactionsTitle: z.string().max(28),
  outroTitle: z.string().max(40),
  motionBlur: z.boolean(),
  fisheyeStrength: z.number().min(0).max(0.6),
});

type TourProps = z.infer<typeof finqubeSchema>;
type Placement = readonly [
  x: number,
  y: number,
  z: number,
  pitch: number,
  yaw: number,
  roll: number,
];

function Atmosphere({
  time,
  camera,
  background,
}: {
  time: number;
  camera: ReturnType<typeof cameraAt>;
  background: string;
}) {
  const parallaxX = camera.x * 0.08;
  const parallaxY = camera.y * 0.11;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: background,
        backgroundImage: [
          "radial-gradient(ellipse at center, transparent 35%, #00140855 100%)",
          `radial-gradient(ellipse 57% 43% at ${12 + Math.sin(time * 0.87) * 15 - parallaxX / 8}% ${10 + Math.cos(time * 0.6) * 12 - parallaxY / 12}%, #86bf2a65, transparent 100%)`,
          `radial-gradient(ellipse 45% 39% at ${91 + Math.sin(time * 0.64 + 1.6) * 13 - parallaxX / 7}% ${44 + Math.cos(time * 0.61) * 9 - parallaxY / 10}%, #99d12b60, transparent 100%)`,
          `radial-gradient(ellipse 61% 38% at ${9 + Math.sin(time * 0.77 + 2) * 17 - parallaxX / 10}% ${93 + Math.sin(time * 0.7) * 8 - parallaxY / 10}%, #73a92266, transparent 100%)`,
        ].join(","),
      }}
    >
      {[0, 0.23].map((delay, index) => {
        const local = time - delay;
        const fade =
          clamp((local + 0.2) / 0.2) * (1 - clamp((local - 0.47) / 0.55));
        return (
          <div
            key={delay}
            style={{
              position: "absolute",
              left: 120 + index * 270 + Math.sin(local * 2.3) * 158,
              top: 446 - index * 217 + local * 152,
              width: 72 - index * 23,
              height: 21 - index * 7,
              transform: `rotate(${12 + Math.sin(local * 2.7) * 14}deg)`,
              borderRadius: 20,
              background: "#ebff79",
              boxShadow: "0 0 16px #eaff79, 0 0 46px #aefe3ca6",
              opacity: fade * 0.84,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

function Title({
  text,
  accent,
  from,
  until,
  size = 51,
}: {
  text: string;
  accent: string;
  from: number;
  until: number;
  size?: number;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  if (time < from || time >= until || text.trim() === "") return null;

  const lines = text
    .trim()
    .split("\n")
    .map((line) => line.trim().split(/\s+/));
  const longest = Math.max(...lines.map((line) => line.join(" ").length));
  const fontSize = size * Math.min(1, (size > 60 ? 12 : 23) / longest);
  const exit = interpolate(time, [until - 0.15, until], [0, 1], {
    extrapolateLeft: "clamp",
  });
  let wordOffset = 0;

  return (
    <div
      style={{
        textAlign: "center",
        color: accent,
        fontSize,
        fontWeight: 800,
        lineHeight: 1.06,
        letterSpacing: -fontSize * 0.033,
        opacity: 1 - exit,
        translate: `0 ${-28 * exit}px`,
        textShadow: `0 0 6px ${accent}b3, 0 0 23px ${accent}73`,
        whiteSpace: "nowrap",
      }}
    >
      {lines.map((words, line) => (
        <div
          key={line}
          style={{
            overflow: "hidden",
            padding: `0.32em 0 0.28em`,
            marginTop: line ? "-0.58em" : 0,
          }}
        >
          {words.map((word, index) => {
            const localFrame = frame - from * fps - wordOffset * fps * 0.078;
            wordOffset++;
            const bounce = spring({
              frame: localFrame,
              fps,
              config: { damping: 13, stiffness: 225, mass: 0.72 },
            });

            return (
              <span
                key={index}
                style={{
                  display: "inline-block",
                  marginLeft: index ? "0.22em" : 0,
                  visibility: localFrame < 0 ? "hidden" : "visible",
                  transformOrigin: "center bottom",
                  translate: `0 ${(1 - bounce) * 1.25}em`,
                  rotate: `${(bounce - 1) * 9}deg`,
                  scale: `${0.87 + 0.13 * bounce} ${0.72 + 0.28 * bounce}`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function FloatingCard({
  placement,
  width,
  height,
  children,
  title,
  velocity,
  time,
  blurId,
}: {
  placement: Placement;
  width: number;
  height: number;
  children: ReactNode;
  title?: ReactNode;
  velocity: ReturnType<typeof cameraVelocity>;
  time: number;
  blurId?: string;
}) {
  const [x, y, z, pitch, yaw, roll] = placement;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transformStyle: "preserve-3d",
        transform: `translateZ(${z}px) rotateX(${pitch + velocity.y * 0.066}deg) rotateY(${yaw - velocity.x * 0.072 + Math.sin(time * 0.8 + x / 180) * 1.4}deg) rotateZ(${roll}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -width / 2,
          top: -height / 2,
          filter: blurId ? `url(#${blurId})` : undefined,
        }}
      >
        <Card width={width} height={height}>
          {children}
        </Card>
      </div>
      {title && (
        <div
          style={{
            position: "absolute",
            width: 740,
            left: -370,
            top: -height / 2 - 98,
            transform: "translateZ(12px)",
          }}
        >
          {title}
        </div>
      )}
    </div>
  );
}

export function FinqubeCardTour(props: TourProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const camera = cameraAt(time);
  const velocity = cameraVelocity(time);
  const speed = Math.hypot(velocity.x, velocity.y, velocity.z);
  const blurX = Math.min(
    9,
    Math.max(0, Math.abs(velocity.x) - 7) * 0.15 + Math.abs(velocity.z) * 0.026,
  );
  const blurY = Math.min(
    12,
    Math.max(0, Math.abs(velocity.y) - 7) * 0.15 + Math.abs(velocity.z) * 0.026,
  );
  const blurId = `finqube-shutter-${useId()}`;
  const activeBlur =
    props.motionBlur && Math.max(blurX, blurY) > 0.12 ? blurId : undefined;
  const optics = props.fisheyeStrength * (0.77 + (0.57 * speed) / (speed + 23));
  const motion = { velocity, time, blurId: activeBlur };

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        background: props.background,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <Lens strength={optics}>
        <Atmosphere time={time} camera={camera} background={props.background} />
        <svg width={0} height={0} aria-hidden style={{ position: "absolute" }}>
          <filter
            id={blurId}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={`${blurX} ${blurY}`} />
          </filter>
        </svg>
        <div style={{ position: "absolute", inset: 0, perspective: 950 }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transformStyle: "preserve-3d",
              transform: `translateZ(${camera.z}px) rotateX(${camera.pitch}deg) rotateY(${camera.yaw}deg) rotateZ(${camera.roll}deg) translate(${-camera.x}px, ${-camera.y}px)`,
            }}
          >
            <FloatingCard
              {...motion}
              placement={[205, -452, 132, -3, -7, 1]}
              width={568}
              height={302}
              title={
                <Title
                  text={props.incomeTitle}
                  accent={props.accent}
                  from={1.01}
                  until={2.01}
                />
              }
            >
              <Income />
            </FloatingCard>
            <FloatingCard
              {...motion}
              placement={[262, 504, -65, 4, 7, -1.6]}
              width={548}
              height={488}
              title={
                <Title
                  text={props.invoiceTitle}
                  accent={props.accent}
                  from={2.34}
                  until={3.13}
                />
              }
            >
              <Invoice />
            </FloatingCard>
            <FloatingCard
              {...motion}
              placement={[-510, 318, 192, -3, -5, -2]}
              width={548}
              height={423}
              title={
                <Title
                  text={props.transactionsTitle}
                  accent={props.accent}
                  from={3.45}
                  until={4.25}
                  size={48}
                />
              }
            >
              <Transactions />
            </FloatingCard>
            <FloatingCard
              {...motion}
              placement={[654, -93, 277, 8, -17, 3]}
              width={416}
              height={194}
            >
              <Categories />
            </FloatingCard>
            <FloatingCard
              {...motion}
              placement={[-537, -504, -182, -7, 14, 3]}
              width={291}
              height={348}
            >
              <Breakdown />
            </FloatingCard>
            <div
              style={{
                position: "absolute",
                left: -340,
                top: -108,
                width: 680,
                transform: "translateZ(84px)",
              }}
            >
              <Title
                text={props.outroTitle}
                accent={props.accent}
                from={4.55}
                until={7}
                size={86}
              />
            </div>
          </div>
        </div>
      </Lens>
    </AbsoluteFill>
  );
}
