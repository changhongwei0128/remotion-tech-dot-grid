import type { CSSProperties } from "react";

type IconProps = {
  size?: number;
  style?: CSSProperties;
};

export const CursorIcon = ({ size = 64, style }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    style={style}
  >
    <path fill="currentColor" fillOpacity=".58" d="M32 2 59 17 32 33 5 17Z" />
    <path fill="currentColor" fillOpacity=".33" d="M5 17v31l27 15V33Z" />
    <path fill="currentColor" fillOpacity=".76" d="M32 33 59 17v31L32 63Z" />
    <path fill="currentColor" d="M5 17h54L32 63V33Z" />
  </svg>
);

export const GrokIcon = ({ size = 64, style }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    style={style}
  >
    <path
      fill="currentColor"
      d="M59 3 32 31h11L60 3ZM51 20l-7 8a18 18 0 1 1-8-9l5-6a26 26 0 1 0 10 7ZM9 60l24-23h10L20 60Z"
    />
  </svg>
);

export const SpaceXIcon = ({ size = 64, style }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 72 64"
    width={size}
    height={size}
    style={style}
  >
    <path
      fill="currentColor"
      d="M4 20h12l15 13-7 6ZM38 47l9-7 20 17H54ZM1 57C18 31 43 13 72 7c-23 11-43 28-58 50Z"
    />
  </svg>
);

export const XIcon = ({ size = 32, style }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    style={style}
  >
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M3 3h5l5 7 6-7h2l-7 9 7 9h-5l-5-7-6 7H3l7-9Zm3 1.5L17 19.5h1L7 4.5Z"
    />
  </svg>
);

export const VerifiedIcon = ({ size = 24 }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      fill="#49aaff"
      d="m12 1.5 2.6 2.1 3.4.1 1 3.2 2.7 2 .1 3.2-1.8 2.8-.1 3.4-3.2 1-2.1 2.6-3.3-.4-3.1.4-2.1-2.6-3.2-1-.1-3.4L1 12.1 1.1 9l2.7-2 1-3.2 3.4-.1Z"
    />
    <path
      d="m7.5 12 3 3 6-6"
      fill="none"
      stroke="#07121e"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ViewsIcon = ({ size = 32 }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M5 19v-6m7 6V5m7 14v-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.7"
      strokeLinecap="round"
    />
  </svg>
);

export const HeartIcon = ({
  size = 32,
  filled = false,
}: IconProps & { filled?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M12 20.3 4.1 12.8C-1.2 7.6 6.1 1.6 12 7c5.9-5.4 13.2.6 7.9 5.8Z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export const ReplyIcon = ({ size = 28 }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M20 11a7 7 0 0 1-7 7h-3l-5 3v-5a7 7 0 0 1 5-12h3a7 7 0 0 1 7 7Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const RepostIcon = ({ size = 32 }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="m2 8 4-4 4 4M6 4v12a2 2 0 0 0 2 2h4m2-2 4 4 4-4m-4 4V8a2 2 0 0 0-2-2h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShareIcon = ({ size = 28 }: IconProps) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M12 15V3m-4 4 4-4 4 4M5 13v7h14v-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
