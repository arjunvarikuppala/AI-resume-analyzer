import { FileText, Plus, Sparkles } from "lucide-react";

// Static example report shown on the landing page. Values are illustrative.
const breakdown = [
  { label: "Structure", value: 92 },
  { label: "Keywords", value: 78 },
  { label: "Impact", value: 71 },
  { label: "Writing", value: 88 },
];

const missingKeywords = ["CI/CD", "System design", "Kubernetes"];

const scoreColor = (value) => (value >= 85 ? "bg-emerald-500" : value >= 70 ? "bg-indigo-500" : "bg-amber-500");

export const ScoreRing = ({ value, size = 112, stroke = 10, label = "ATS score" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const color = clamped >= 80 ? "#10b981" : clamped >= 60 ? "#6366f1" : "#f59e0b";

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${label}: ${clamped} out of 100`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#eef0f4" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped / 100)}
          style={{ transition: "stroke-dashoffset 600ms ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-3xl font-semibold tracking-tight text-slate-950" style={{ fontSize: size * 0.27 }}>
          {clamped}
        </span>
        <span className="text-[11px] font-medium text-slate-500">/ 100</span>
      </div>
    </div>
  );
};

const ProductPreviewCard = () => (
  <div className="relative">
    <div
      className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] opacity-70 blur-2xl"
      style={{ background: "radial-gradient(60% 60% at 70% 20%, rgba(99,102,241,.18), transparent 70%)" }}
      aria-hidden="true"
    />

    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(15,23,42,0.25)]">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/70 px-5 py-3">
        <div className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
          <FileText className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="truncate font-medium">frontend_engineer_resume.pdf</span>
        </div>
        <span className="pill-emerald shrink-0">Example report</span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-6">
          <ScoreRing value={84} />
          <div className="min-w-0 flex-1 space-y-3">
            {breakdown.map((item) => (
              <div key={item.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">{item.label}</span>
                  <span className="font-mono font-semibold text-slate-900">{item.value}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${scoreColor(item.value)}`} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="eyebrow">Missing keywords</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {missingKeywords.map((keyword) => (
              <span
                key={keyword}
                className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800"
              >
                <Plus className="h-3 w-3" />
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" />
            Suggested rewrite
          </div>
          <p className="mt-2 text-sm text-slate-400 line-through decoration-slate-300">
            Responsible for building frontend features.
          </p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            Shipped 12 React features that cut page load time by 38% for 45k monthly users.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export default ProductPreviewCard;
