import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clipboard,
  ClipboardCheck,
  FileText,
  Plus,
  Target,
  Wand2,
} from "lucide-react";

import { ScoreRing } from "./ProductPreviewCard";
import { useResumeStore } from "../stores/resumeStore";

const verdictFor = (value) => {
  if (value >= 80) return { label: "Strong", className: "pill-emerald" };
  if (value >= 60) return { label: "Competitive", className: "pill-indigo" };
  if (value >= 45) return { label: "Needs work", className: "pill !border-amber-200 !bg-amber-50 !text-amber-800" };
  return { label: "Needs attention", className: "pill !border-rose-200 !bg-rose-50 !text-rose-700" };
};

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); fail quietly.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-slate-400 opacity-100 transition hover:bg-slate-100 hover:text-slate-700 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100"
      aria-label={copied ? "Copied" : "Copy suggestion"}
    >
      {copied ? <ClipboardCheck className="h-3.5 w-3.5 text-emerald-600" /> : <Clipboard className="h-3.5 w-3.5" />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};

const SectionCard = ({ title, description, children, aside }) => (
  <section className="panel !p-0">
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 px-6 py-4">
      <div>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description ? <p className="mt-0.5 text-sm text-slate-500">{description}</p> : null}
      </div>
      {aside}
    </div>
    <div className="px-6 py-5">{children}</div>
  </section>
);

const BulletList = ({ items, icon: Icon, iconClass, empty }) =>
  items.length > 0 ? (
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="group flex items-start justify-between gap-3 text-sm leading-relaxed text-slate-700">
          <span className="flex items-start gap-2.5">
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
            <span>{item}</span>
          </span>
          <CopyButton text={item} />
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-sm text-slate-400">{empty}</p>
  );

const Chips = ({ items, variant, empty }) => {
  const styles = {
    missing: "border-amber-200 bg-amber-50 text-amber-800",
    skill: "border-indigo-100 bg-indigo-50 text-indigo-700",
    danger: "border-rose-200 bg-rose-50 text-rose-700",
  };

  return items?.length > 0 ? (
    <div className="flex flex-wrap gap-2">
      {items.map((item, idx) => (
        <span
          key={idx}
          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium ${styles[variant]}`}
        >
          {variant === "missing" ? <Plus className="h-3 w-3" aria-hidden="true" /> : null}
          {item}
        </span>
      ))}
    </div>
  ) : (
    <p className="text-sm text-slate-400">{empty}</p>
  );
};

const SuggestionGroup = ({ title, items }) =>
  items.length > 0 ? (
    <div>
      <h4 className="eyebrow">{title}</h4>
      <ol className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
        {items.map((item, idx) => (
          <li key={idx} className="group flex items-start justify-between gap-3 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="flex items-start gap-3">
              <span className="mt-px font-mono text-xs font-semibold text-slate-400">{String(idx + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </span>
            <CopyButton text={item} />
          </li>
        ))}
      </ol>
    </div>
  ) : null;

const ScoreOverview = () => {
  const { id } = useParams();
  const resume = useResumeStore((state) => (id ? state.selectedResume : state.latestResume));
  const [activeTab, setActiveTab] = useState("all");

  if (!resume) {
    return null;
  }

  const atsScore = Math.round(Number(resume.atsScore ?? resume.score ?? 0));
  const aiSummary =
    resume.aiSummary ||
    "This resume has been processed. Upload it again with a job description for a tailored summary.";
  const strengths = resume.strengths || [];
  const weaknesses = resume.weaknesses || [];
  const missingKeywords = resume.missingKeywords || [];
  const recommendedSkills = resume.recommendedSkills || [];
  const projectImprovements = resume.projectImprovements || [];
  const experienceImprovements = resume.experienceImprovements || [];
  const grammarSuggestions = resume.grammarSuggestions || [];
  const overallRecommendation = resume.overallRecommendation || "";
  const jobMatchScore = Math.round(Number(resume.jobMatchScore ?? 0));
  const jobMatchAnalysis = resume.jobMatchAnalysis || null;
  const hasJobMatch = jobMatchScore > 0 && jobMatchAnalysis;
  const verdict = verdictFor(atsScore);
  const improvementCount = projectImprovements.length + experienceImprovements.length + grammarSuggestions.length;

  const tabs = [
    { id: "all", label: "Overview" },
    { id: "strengths", label: "Strengths & gaps", count: strengths.length + weaknesses.length },
    { id: "keywords", label: "Keywords", count: missingKeywords.length + recommendedSkills.length },
    { id: "improvements", label: "Suggestions", count: improvementCount },
    ...(hasJobMatch ? [{ id: "jobmatch", label: "Job match" }] : []),
  ];

  const show = (tab) => activeTab === "all" || activeTab === tab;

  return (
    <div className="flex flex-col gap-6">
      {/* Summary */}
      <section className="panel grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
        <div className="flex items-center justify-center gap-6 md:flex-col md:border-r md:border-slate-200 md:pr-8">
          <div className="flex flex-col items-center gap-2">
            <ScoreRing value={atsScore} size={128} stroke={11} label="ATS score" />
            <span className="text-sm font-medium text-slate-600">ATS score</span>
          </div>
          {hasJobMatch ? (
            <div className="flex flex-col items-center gap-2">
              <ScoreRing value={jobMatchScore} size={96} stroke={9} label="Job match" />
              <span className="text-sm font-medium text-slate-600">Job match</span>
            </div>
          ) : null}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={verdict.className}>{verdict.label}</span>
            <span className="flex min-w-0 items-center gap-1.5 text-sm text-slate-500">
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{resume.fileName || "Uploaded resume"}</span>
            </span>
          </div>
          <h2 className="mt-3 text-xl font-semibold text-slate-950">Summary</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{aiSummary}</p>

          {overallRecommendation ? (
            <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-indigo-800">
                <Wand2 className="h-4 w-4" aria-hidden="true" />
                Top recommendation
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{overallRecommendation}</p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Tabs */}
      <div className="-mb-2 overflow-x-auto border-b border-slate-200" role="tablist" aria-label="Report sections">
        <div className="flex min-w-max gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 pb-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "text-slate-900 after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-indigo-600"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {tab.label}
              {tab.count !== undefined ? (
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">{tab.count}</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {show("strengths") && (
        <div className="grid gap-6 md:grid-cols-2">
          <SectionCard title="Strengths" description="What already works in your favour.">
            <BulletList items={strengths} icon={CheckCircle2} iconClass="text-emerald-600" empty="No strengths flagged." />
          </SectionCard>
          <SectionCard title="Gaps to fix" description="What's most likely to hold you back.">
            <BulletList items={weaknesses} icon={AlertTriangle} iconClass="text-amber-500" empty="No major gaps found." />
          </SectionCard>
        </div>
      )}

      {show("keywords") && (
        <SectionCard
          title="Keywords"
          description="Work these into your experience bullets. ATS systems rank on matching terms."
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="eyebrow">Missing keywords · {missingKeywords.length}</h4>
              <div className="mt-3">
                <Chips items={missingKeywords} variant="missing" empty="No missing keywords flagged." />
              </div>
            </div>
            <div>
              <h4 className="eyebrow">Skills worth adding · {recommendedSkills.length}</h4>
              <div className="mt-3">
                <Chips items={recommendedSkills} variant="skill" empty="No specific skills suggested." />
              </div>
            </div>
          </div>
        </SectionCard>
      )}

      {show("improvements") && (
        <SectionCard title="Suggestions" description="Specific changes to add impact, metrics and polish.">
          {improvementCount > 0 ? (
            <div className="space-y-6">
              <SuggestionGroup title="Projects" items={projectImprovements} />
              <SuggestionGroup title="Experience" items={experienceImprovements} />
              <SuggestionGroup title="Grammar and wording" items={grammarSuggestions} />
            </div>
          ) : (
            <p className="text-sm text-slate-400">No suggestions for this version.</p>
          )}
        </SectionCard>
      )}

      {hasJobMatch && show("jobmatch") && (
        <SectionCard
          title="Job description match"
          description="How this resume compares with the job description you provided."
          aside={
            <span className="pill-indigo">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              {jobMatchScore}% match
            </span>
          }
        >
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="eyebrow">Skills the job asks for</h4>
              <div className="mt-3">
                <Chips items={jobMatchAnalysis.missingSkills} variant="danger" empty="You cover the required skills." />
              </div>
            </div>
            <div>
              <h4 className="eyebrow">Keywords from the posting</h4>
              <div className="mt-3">
                <Chips items={jobMatchAnalysis.missingKeywords} variant="missing" empty="No missing keywords." />
              </div>
            </div>
          </div>

          {jobMatchAnalysis.recommendedImprovements?.length > 0 ? (
            <div className="mt-8">
              <h4 className="eyebrow">How to tailor your resume</h4>
              <div className="mt-3">
                <BulletList items={jobMatchAnalysis.recommendedImprovements} icon={Check} iconClass="text-indigo-600" empty="" />
              </div>
            </div>
          ) : null}
        </SectionCard>
      )}
    </div>
  );
};

export default ScoreOverview;
