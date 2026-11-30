import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText, Sparkles } from "lucide-react";

import LoadingSpinner from "../components/LoadingSpinner";
import ScoreOverview from "../components/ScoreOverview";
import PageHeader from "../components/PageHeader";
import { useResumeStore } from "../stores/resumeStore";

const ResumeDetailPage = () => {
  const { id } = useParams();
  const resume = useResumeStore((state) => state.selectedResume);
  const loading = useResumeStore((state) => state.detailLoading);
  const error = useResumeStore((state) => state.detailError);
  const loadResume = useResumeStore((state) => state.loadResume);

  useEffect(() => {
    loadResume(id);
  }, [id, loadResume]);

  if (loading) {
    return <LoadingSpinner label="Loading report…" />;
  }

  if (error) {
    return (
      <div className="mx-auto my-12 max-w-md text-center">
        <h1 className="text-xl font-semibold text-slate-900">We couldn't load this report</h1>
        <p className="mt-2 text-sm text-slate-600">{error}</p>
        <Link className="button-secondary mt-6" to="/history">
          <ArrowLeft className="h-4 w-4" />
          Back to history
        </Link>
      </div>
    );
  }

  const analyzedOn = resume?.createdAt
    ? new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(resume.createdAt))
    : null;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Link to="/history" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900">
          <ArrowLeft className="h-4 w-4" />
          History
        </Link>
        <div className="mt-3">
          <PageHeader
            title="Resume report"
            description={analyzedOn ? `Analyzed on ${analyzedOn}` : undefined}
          />
        </div>
      </div>

      <ScoreOverview />
    </div>
  );
};

export default ResumeDetailPage;
