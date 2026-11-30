import { useState } from "react";
import { Check, Eye, EyeOff } from "lucide-react";

import BrandMark from "./BrandMark";
import { ScoreRing } from "./ProductPreviewCard";

const highlights = [
  "ATS score with the reasons behind it",
  "Missing keywords for the job you want",
  "Specific rewrites for weak bullet points",
];

// Split-screen layout shared by the sign-in and sign-up pages.
const AuthLayout = ({ title, subtitle, children, footer }) => (
  <div className="grid min-h-screen bg-white lg:grid-cols-[1fr_1.05fr]">
    <div className="flex flex-col px-6 py-8 sm:px-10">
      <BrandMark to="/" />

      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
        <h1 className="text-2xl font-semibold text-slate-950 sm:text-[28px]">{title}</h1>
        {subtitle ? <p className="mt-2 text-[15px] text-slate-600">{subtitle}</p> : null}
        <div className="mt-8">{children}</div>
        {footer ? <div className="mt-8 text-center text-sm text-slate-600">{footer}</div> : null}
      </main>

      <p className="text-xs text-slate-400">© {new Date().getFullYear()} ResumeAI</p>
    </div>

    <aside className="relative hidden overflow-hidden bg-slate-950 lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 400px at 80% 0%, rgba(99,102,241,.35), transparent 70%), radial-gradient(500px 300px at 0% 100%, rgba(16,185,129,.12), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-md">
        <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl">
          <div className="flex items-center gap-5">
            <ScoreRing value={84} size={96} stroke={9} />
            <div>
              <p className="text-sm font-semibold text-slate-900">Strong resume</p>
              <p className="mt-1 text-sm text-slate-500">3 keywords to add before you apply.</p>
            </div>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-semibold leading-snug text-white">
          Know exactly what to fix before you hit apply.
        </h2>
        <ul className="mt-6 space-y-3">
          {highlights.map((item) => (
            <li key={item} className="flex items-center gap-3 text-[15px] text-slate-300">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
                <Check className="h-3.5 w-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  </div>
);

export const FormField = ({ id, label, hint, children }) => (
  <div>
    <div className="mb-1.5 flex items-baseline justify-between">
      <label className="text-sm font-medium text-slate-800" htmlFor={id}>
        {label}
      </label>
      {hint ? <span className="text-xs text-slate-400">{hint}</span> : null}
    </div>
    {children}
  </div>
);

export const PasswordInput = ({ id = "password", value, onChange, placeholder, autoComplete }) => {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? "text" : "password"}
        required
        autoComplete={autoComplete}
        className="field !pr-10"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:text-slate-600"
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
};

export const FormError = ({ message }) =>
  message ? (
    <div role="alert" className="rounded-[10px] border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
      {message}
    </div>
  ) : null;

export const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

export default AuthLayout;
