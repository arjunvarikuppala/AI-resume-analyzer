import { Link } from "react-router-dom";

// Logo: a document with a check-scan line, drawn inline so it stays crisp at any size.
export const LogoGlyph = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#4f46e5" />
    <path d="M10 8.5h8.5L23 13v10.5a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1Z" fill="#fff" fillOpacity=".96" />
    <path d="M18.5 8.5V12a1 1 0 0 0 1 1H23" fill="none" stroke="#c7d2fe" strokeWidth="1.2" />
    <path d="m12.5 18.2 2.2 2.2 4.6-4.8" fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BrandMark = ({ light = false, to = "/" }) => (
  <Link className="group inline-flex min-w-0 shrink-0 items-center gap-2.5" to={to} aria-label="ResumeAI home">
    <LogoGlyph className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
    <span
      className={`whitespace-nowrap text-[17px] font-semibold tracking-tight ${
        light ? "text-white" : "text-slate-900"
      }`}
    >
      Resume<span className={light ? "text-indigo-300" : "text-indigo-600"}>AI</span>
    </span>
  </Link>
);

export default BrandMark;
