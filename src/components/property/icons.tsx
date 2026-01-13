import type { SVGProps } from "react";

function IconBase(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export const Icons = {
  Home: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M9 21v-6h6v6" />
    </IconBase>
  ),
  Bed: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M3 17v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6" />
      <path d="M3 17h18" />
      <path d="M7 8v-2" />
      <path d="M17 8v-2" />
    </IconBase>
  ),
  Bath: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M7 6a2 2 0 1 1 4 0v6" />
      <path d="M4 12h16v4a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-4Z" />
      <path d="M20 12v-1a2 2 0 0 0-2-2h-2" />
    </IconBase>
  ),
  Area: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M4 4h16v16H4z" />
      <path d="M9 9h6v6H9z" />
    </IconBase>
  ),
  Location: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <path d="M12 10a2.5 2.5 0 1 0 0.001 0Z" />
    </IconBase>
  ),
  Check: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M20 6 9 17l-5-5" />
    </IconBase>
  ),
  Shield: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M12 2 20 6v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4Z" />
      <path d="M9 12l2 2 4-5" />
    </IconBase>
  ),
  Camera: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M4 7h3l2-2h6l2 2h3v12H4z" />
      <path d="M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    </IconBase>
  ),
  ChevronLeft: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M15 18 9 12l6-6" />
    </IconBase>
  ),
  ChevronRight: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M9 18l6-6-6-6" />
    </IconBase>
  ),
  Doc: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </IconBase>
  ),
  Phone: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M22 16.5v3a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3.1 18.7 18.7 0 0 1-5.8-5.8A19 19 0 0 1 2.5 4.2 2 2 0 0 1 4.5 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.6a2 2 0 0 1-.5 2.1L9 9.9a16 16 0 0 0 5.1 5.1l1.5-1.6a2 2 0 0 1 2.1-.5c.9.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
    </IconBase>
  ),
  Calendar: (p: SVGProps<SVGSVGElement>) => (
    <IconBase {...p}>
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <path d="M3 8h18" />
      <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    </IconBase>
  ),
};
