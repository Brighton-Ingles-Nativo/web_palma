import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "pin"
  | "menu"
  | "close"
  | "waves"
  | "building"
  | "field"
  | "phone"
  | "calendar"
  | "external"
  | "compass"
  | "document"
  | "check"
  | "mail";

const paths: Record<IconName, ReactNode> = {
  "arrow-right": (
    <>
      <path d="M4.5 12h14" />
      <path d="m12.5 5.5 6.5 6.5-6.5 6.5" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M6 18 18 6" />
      <path d="M8 6h10v10" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  waves: (
    <>
      <path d="M3 9c2.1 0 2.1-2 4.2-2s2.1 2 4.2 2 2.1-2 4.2-2 2.1 2 4.2 2" />
      <path d="M3 15c2.1 0 2.1-2 4.2-2s2.1 2 4.2 2 2.1-2 4.2-2 2.1 2 4.2 2" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V6.5L12 3v18" />
      <path d="M12 9.5 20 7v14" />
      <path d="M7.5 8.5h1" />
      <path d="M7.5 12.5h1" />
      <path d="M7.5 16.5h1" />
      <path d="M15.5 11h1" />
      <path d="M15.5 15h1" />
      <path d="M3 21h18" />
    </>
  ),
  field: (
    <>
      <path d="M3 19c4-4 6-4 10-3 3 .7 5-.2 8-3" />
      <path d="M3 15c4-4 6-4 10-3" />
      <path d="M12 8a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z" />
      <path d="M16 12v5" />
    </>
  ),
  phone: (
    <>
      <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M10 17.5h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4" />
      <path d="M17 3v4" />
      <path d="M3 10h18" />
    </>
  ),
  external: (
    <>
      <path d="M13 5h6v6" />
      <path d="m19 5-9 9" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  document: (
    <>
      <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v6h5" />
      <path d="M9 14h6" />
      <path d="M9 17h6" />
    </>
  ),
  check: <path d="m5 12 4.5 4.5L19 7" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
};

export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
