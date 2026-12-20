import type { SVGProps } from "react";

export type IconName = "arrow-up-right" | "clock" | "map-pin" | "phone" | "utensils" | "beer" | "music" | "leaf" | "flame";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 16, ...props }: IconProps) {
  const common = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, strokeWidth: 1.7 };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} {...common} {...props}>
      {name === "arrow-up-right" && <><path d="M7 17 17 7"/><path d="M8 7h9v9"/></>}
      {name === "clock" && <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>}
      {name === "map-pin" && <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>}
      {name === "phone" && <path d="M7.5 3.5 10 8l-2 2c1 2.5 3.5 5 6 6l2-2 4.5 2.5-.7 3.4c-.2 1-1.1 1.7-2.1 1.6C9.4 20.7 3.3 14.6 2.5 6.3c-.1-1 .6-1.9 1.6-2.1l3.4-.7Z"/>}
      {name === "utensils" && <><path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M17 3v18M17 3c2 2 3 4 3 7h-3"/></>}
      {name === "beer" && <><path d="M5 8h11v12H5zM16 10h2.5a2.5 2.5 0 0 1 0 5H16M8 4v2M12 3v3M15 5v1"/></>}
      {name === "music" && <><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>}
      {name === "leaf" && <><path d="M20 4C10 4 5 8 5 14a6 6 0 0 0 6 6c6 0 9-7 9-16Z"/><path d="M4 21c3-5 7-8 12-11"/></>}
      {name === "flame" && <path d="M12 22c5 0 8-3.5 8-8 0-3-1.5-5.5-4-7-.2 2-1.2 3.2-2.5 4C13 7 11 4 8 2c.2 4-1 6-3 8a9 9 0 0 0-1 4c0 4.5 3 8 8 8Z"/>}
    </svg>
  );
}
