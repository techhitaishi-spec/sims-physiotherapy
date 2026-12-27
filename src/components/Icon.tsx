const paths = {
  arrow: "M5 12h14M13 6l6 6-6 6", chevron: "m6 9 6 6 6-6", close: "M6 6l12 12M18 6 6 18", menu: "M4 7h16M4 12h16M4 17h10",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6", pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  check: "m5 12.5 4.5 4.5L19 7.5", plus: "M12 5v14M5 12h14", left: "M15 6l-6 6 6 6", right: "m9 6 6 6-6 6",
  pause: "M8 5v14M16 5v14", play: "M8 5l11 7-11 7z",
  down: "M12 5v14M6 13l6 6 6-6", file: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", out: "M8 16 17 7M9 7h8v8",
} as const;
export type IconName = keyof typeof paths;
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
