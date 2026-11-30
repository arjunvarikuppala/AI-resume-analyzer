import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  CheckCircle,
  FileCheck2,
  FileText,
  History,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

import EmployerDashboard from "./EmployerDashboard";
import AnalyzingOverlay from "../components/AnalyzingOverlay";
import LoadingSpinner from "../components/LoadingSpinner";
import ResumeUploadPanel from "../components/ResumeUploadPanel";
import ScoreOverview from "../components/ScoreOverview";
import PageHeader, { StatCard } from "../components/PageHeader";
import { useAuthStore } from "../stores/authStore";
import { useResumeStore } from "../stores/resumeStore";

const DashboardPage = () => {
  const user = useAuthStore((state) => state.user);
  const history = useResumeStore((state) => state.history);
  const latestResume = useResumeStore((state) => state.latestResume);
  const loading = useResumeStore((state) => state.dashboardLoading);
  const error = useResumeStore((state) => state.dashboardError);
  const loadDashboard = useResumeStore((state) => state.loadDashboard);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loading && user?.role !== "employer") {
    return <LoadingSpinner label="Loading dashboard..." />;
  }

  if (user?.role === "employer") {
    return <EmployerDashboard />;
  }

  const latestScore = latestResume?.score ?? "--";
  const atsScore = latestResume?.atsScore ?? latestResume?.score ?? "--";
  const jobMatchScore = latestResume?.jobMatchScore ? `${latestResume.jobMatchScore}%` : "--";

  return (
    <div className="flex flex-col gap-8">
      <AnalyzingOverlay />

      <PageHeader
        title="Analyze your resume"
        description="Upload a resume to get an ATS score, missing keywords and specific fixes. Add a job description to see how well you match it."
        actions={
          history.length > 0 ? (
            <Link to="/history" className="button-secondary">
              <History className="h-4 w-4" />
              View history
            </Link>
          ) : null
        }
      />

      <section className="grid grid-cols-3 gap-3 sm:gap-4" aria-label="Summary">
        <StatCard icon={FileText} label="Analyses" value={history.length} hint="Resumes you've checked" />
        <StatCard
          icon={Award}
          label="Latest ATS score"
          value={atsScore !== "--" ? atsScore : "–"}
          hint={atsScore !== "--" ? "Out of 100" : "Upload a resume to get one"}
        />
        <StatCard
          icon={Target}
          label="Job match"
          value={jobMatchScore !== "--" ? jobMatchScore : "–"}
          hint={jobMatchScore !== "--" ? "Against your job description" : "Add a job description when uploading"}
        />
      </section>

      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {/* Upload Component */}
      <ResumeUploadPanel />

      {latestResume ? (
        <ScoreOverview />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
          <FileCheck2 className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="mt-4 text-base font-semibold text-slate-900">Your report will appear here</h2>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Upload a resume above to see your score, strengths, missing keywords and suggested fixes.
          </p>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;

