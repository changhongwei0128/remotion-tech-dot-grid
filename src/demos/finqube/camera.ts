import { Easing } from "remotion";

type Pose = readonly [
  x: number,
  y: number,
  z: number,
  pitch: number,
  yaw: number,
  roll: number,
];

const opening: Pose = [18, 31, -675, -9, 12, -2];

const moves: readonly { from: number; to: number; target: Pose; bank: Pose }[] =
  [
    {
      from: 0.53,
      to: 1.28,
      target: [205, -452, -148, 3, -6, -1],
      bank: [0, 0, 0, 9, -12, -2],
    },
    {
      from: 1.86,
      to: 2.56,
      target: [250, 504, 48, -5, 8, 1.4],
      bank: [0, 0, 0, -10, 12, 2.5],
    },
    {
      from: 3,
      to: 3.68,
      target: [-534, 318, -198, 5, -8, -1.5],
      bank: [0, 0, 0, 7, -14, -2.8],
    },
    {
      from: 4.08,
      to: 4.98,
      target: [0, 14, -1075, 8, -8, 1],
      bank: [0, 0, 0, -6, 8, 1.5],
    },
  ];

const lag = [0, 0.026, -0.04, 0.07, 0.06, 0.08] as const;
const easeTravel = Easing.bezier(0.42, 0, 0.26, 1);
export const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function cameraAt(time: number) {
  const pose = [...opening];
  let previous = opening;

  for (const { from, to, target, bank } of moves) {
    const duration = to - from;
    const progress = clamp((time - from) / duration);
    const bankAmount = Math.sin(progress * Math.PI) ** 4;
    lag.forEach((delay, axis) => {
      const travel = easeTravel(clamp((time - from - delay) / duration));
      pose[axis] +=
        (target[axis] - previous[axis]) * travel + bank[axis] * bankAmount;
    });
    previous = target;
  }

  const [x, y, z, pitch, yaw, roll] = pose;
  return {
    x: x + Math.sin(time * 0.66) * 5 + time * 1.8,
    y: y + Math.sin(time * 0.54 + 0.5) * 4,
    z: z + time * 2.6,
    pitch: pitch + 0.6 * Math.sin(time * 0.58),
    yaw: yaw + Math.sin(time * 0.53),
    roll,
  };
}

export function cameraVelocity(time: number) {
  const halfFrame = 1 / 120;
  const before = cameraAt(time - halfFrame);
  const after = cameraAt(time + halfFrame);
  return {
    x: after.x - before.x,
    y: after.y - before.y,
    z: after.z - before.z,
  };
}
