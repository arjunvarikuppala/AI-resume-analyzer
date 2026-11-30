import { Link } from "react-router-dom";
import { 
  FileText, 
  ArrowUpRight, 
  Calendar, 
  Target, 
  AlertCircle, 
  Sparkles, 
  CheckCircle2, 
  Layers,
  ChevronRight,
  TrendingUp,
  FileCheck2
} from "lucide-react";

const formatDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

const getScoreBadge = (score) => {
  const value = Number(score) || 0;

  if (value >= 80) {
    return { label: "Strong", className: "border-emerald-200 bg-emerald-50 text-emerald-700", dotColor: "bg-emerald-500" };
  }
  if (value >= 60) {
    return { label: "Competitive", className: "border-indigo-100 bg-indigo-50 text-indigo-700", dotColor: "bg-indigo-500" };
  }
  if (value >= 45) {
    return { label: "Needs work", className: "border-amber-200 bg-amber-50 text-amber-800", dotColor: "bg-amber-500" };
  }
  return { label: "Needs attention", className: "border-rose-200 bg-rose-50 text-rose-700", dotColor: "bg-rose-500" };
};

const getFileBadge = (fileName = "") => {
  const extension = fileName.split(".").pop();

  if (extension && extension !== fileName) {
    return extension.slice(0, 3).toUpperCase();
  }

  return "PDF";
};

const HistoryTable = ({ items = [], totalCount = 0 }) => {
  if (totalCount === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
        <FileText className="h-8 w-8 text-slate-400" aria-hidden="true" />
        <h3 className="mt-4 text-base font-semibold text-slate-900">No reports yet</h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Analyze your first resume and the report will be saved here.
        </p>
        <Link to="/dashboard" className="button-primary mt-6">
          Analyze a resume
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center">
        <h3 className="text-base font-semibold text-slate-900">No reports match</h3>
        <p className="mt-1 text-sm text-slate-500">Try a different search or score filter.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="hidden grid-cols-[minmax(0,2.4fr)_1.2fr_1fr_1.4fr_24px] items-center gap-4 border-b border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-medium text-slate-500 md:grid">
        <span>Resume</span>
        <span>Analyzed</span>
        <span>ATS score</span>
        <span>Skill gaps</span>
        <span className="sr-only">Open</span>
      </div>

      <ul className="divide-y divide-slate-100">
        {items.map((resume) => {
          const badge = getScoreBadge(resume.atsScore ?? resume.score);
          const atsScore = Math.round(Number(resume.atsScore ?? resume.score) || 0);
          const missingSkills = resume.missingSkills || [];

          return (
            <li key={resume._id}>
              <Link
                to={`/resume/${resume._id}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50 md:grid-cols-[minmax(0,2.4fr)_1.2fr_1fr_1.4fr_24px]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 font-mono text-[11px] font-semibold text-slate-500">
                    {getFileBadge(resume.fileName)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-900 group-hover:text-indigo-600">{resume.fileName}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-500 md:hidden">
                      {formatDate(resume.createdAt)} · {missingSkills.length} skill {missingSkills.length === 1 ? "gap" : "gaps"}
                    </p>
                  </div>
                </div>

                <span className="hidden text-sm text-slate-600 md:block">{formatDate(resume.createdAt)}</span>

                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-base font-semibold text-slate-900">{atsScore}</span>
                  <span className={`hidden items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium sm:inline-flex ${badge.className}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${badge.dotColor}`} aria-hidden="true" />
                    {badge.label}
                  </span>
                </div>

                <div className="hidden flex-wrap items-center gap-1 md:flex">
                  {missingSkills.length > 0 ? (
                    <>
                      {missingSkills.slice(0, 2).map((skill, idx) => (
                        <span key={idx} className="rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-800">
                          {skill}
                        </span>
                      ))}
                      {missingSkills.length > 2 ? (
                        <span className="text-xs text-slate-400">+{missingSkills.length - 2}</span>
                      ) : null}
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" /> None
                    </span>
                  )}
                </div>

                <ChevronRight className="hidden h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500 md:block" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default HistoryTable;
