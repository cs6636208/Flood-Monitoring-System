import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "water"
  | "pin"
  | "route"
  | "shelter"
  | "alert"
  | "phone"
  | "box"
  | "clock"
  | "check"
  | "close"
  | "car"
  | "motorcycle"
  | "truck"
  | "bus"
  | "boat"
  | "menu"
  | "search"
  | "arrow"
  | "arrowLeft"
  | "rain"
  | "chevronDown"
  | "chevronRight"
  | "plus"
  | "minus"
  | "layers"
  | "expand"
  | "collapse"
  | "refresh"
  | "info"
  | "users"
  | "signal"
  | "bell"
  | "flag"
  | "parking"
  | "locate"
  | "external";

const paths: Record<IconName, ReactNode> = {
  water: <path d="M3 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  route: <><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="6" r="2.5" /><path d="M8.5 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.5" /></>,
  shelter: <><path d="m3 10.5 9-7.5 9 7.5" /><path d="M5 9v12h14V9" /><path d="M10 21v-6h4v6" /></>,
  alert: <><path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  phone: <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />,
  box: <><path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z" /><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  car: <><path d="M5 16H3.5v-4.5L5.5 7h13l2 4.5V16H19" /><path d="M3.5 11.5h17" /><circle cx="7.5" cy="16.5" r="2" /><circle cx="16.5" cy="16.5" r="2" /><path d="M9.5 16.5h5" /></>,
  motorcycle: <><circle cx="5.5" cy="16.5" r="3" /><circle cx="18.5" cy="16.5" r="3" /><path d="M8.5 16.5h4l3-5.5h-5l-2-3H6M15.5 11l3 5.5M14 6h3" /></>,
  truck: <><path d="M2.5 15.5V6h11v9.5" /><path d="M13.5 9.5h4l3.5 3.5v2.5h-1.5" /><circle cx="6.5" cy="16.5" r="2" /><circle cx="17" cy="16.5" r="2" /><path d="M8.5 16.5h6.5" /></>,
  bus: <><rect x="4.5" y="3" width="15" height="14" rx="2" /><path d="M4.5 10.5h15M8 17v3M16 17v3M8 13.8h.01M16 13.8h.01" /></>,
  boat: <><path d="M3 15.5 5 20h14l2-4.5-9 1.5-9-1.5Z" /><path d="M12 17V4l6 9h-6" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  arrow: <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5" />,
  arrowLeft: <path d="M19 12H5m5.5-5.5L5 12l5.5 5.5" />,
  rain: <><path d="M19.5 14.5A4.5 4.5 0 0 0 17 6.3a6 6 0 0 0-11.3 2A4 4 0 0 0 6 16" /><path d="m9 18-1 2.5M13 18l-1 2.5M17 18l-1 2.5" /></>,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  layers: <><path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" /></>,
  expand: <path d="M8 3H4v4M16 3h4v4M8 21H4v-4M16 21h4v-4" />,
  collapse: <path d="M4 8h4V4M20 8h-4V4M4 16h4v4M20 16h-4v4" />,
  refresh: <><path d="M20 12a8 8 0 1 1-2.3-5.7L20 8.5" /><path d="M20 3.5v5h-5" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 16v-5M12 8h.01" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14a5 5 0 0 1 3 4.6V20" /></>,
  signal: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  bell: <><path d="M6 9a6 6 0 0 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9Z" /><path d="M10.3 20.5a2 2 0 0 0 3.4 0" /></>,
  flag: <path d="M5 21V4h11l-2 4 2 4H5" />,
  parking: <><rect x="4" y="4" width="16" height="16" rx="2.5" /><path d="M10 16.5v-9h3a2.75 2.75 0 0 1 0 5.5h-3" /></>,
  locate: <><circle cx="12" cy="12" r="6.5" /><circle cx="12" cy="12" r="2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" /></>,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
}

export function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={`icon${className ? ` ${className}` : ""}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="currentColor" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="2.2">
        <path d="M8 9h9M8 13h6" opacity=".55" />
        <path d="M6 20c2.5 0 2.5-2.2 5-2.2s2.5 2.2 5 2.2 2.5-2.2 5-2.2 2.5 2.2 5 2.2" />
        <path d="M6 25c2.5 0 2.5-2.2 5-2.2s2.5 2.2 5 2.2 2.5-2.2 5-2.2 2.5 2.2 5 2.2" opacity=".55" />
      </g>
    </svg>
  );
}
