import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { 
  FileText, 
  Sparkles, 
  TrendingUp, 
  Search, 
  Filter, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Calendar,
  SlidersHorizontal,
  ChevronRight,
  Target,
  Zap,
  BarChart3,
  Upload
} from "lucide-react";

import HistoryTable from "../components/HistoryTable";
import PageHeader, { StatCard } from "../components/PageHeader";
import LoadingSpinner from "../components/LoadingSpinner";
import { useResumeStore } from "../stores/resumeStore";

const formatInsightDate = (value) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

const HistoryPage = () => {
  const history = useResumeStore((state) => state.history);
  const loading = useResumeStore((state) => state.historyLoading);
  const error = useResumeStore((state) => state.historyError);
  const loadHistory = useResumeStore((state) => state.loadHistory);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterTier, setFilterTier] = useState("all"); // 'all', 'high', 'solid', 'needs_work'
  const [sortBy, setSortBy] = useState("newest"); // 'newest', 'oldest', 'score_desc', 'ats_desc'

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const totalAnalyses = history.length;
  const latestResume = history[0] ?? null;
  const averageScore = totalAnalyses
    ? Math.round(
        history.reduce((sum, resume) => sum + (Number(resume.score) || 0), 0) / totalAnalyses
      )
    : 0;
  const bestAtsScore = totalAnalyses
    ? Math.max(...history.map((resume) => Number(resume.atsScore) || 0))
    : 0;
  const atsReadyCount = history.filter((resume) => Number(resume.atsScore) >= 80).length;
  const totalMissingSkills = history.reduce(
    (sum, resume) => sum + (resume.missingSkills?.length ?? 0),
    0
  );

  // Filter and sort items
  const filteredHistory = useMemo(() => {
    return history
      .filter((item) => {
        const matchesQuery =
          !searchQuery.trim() ||
          item.fileName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.missingSkills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

        if (!matchesQuery) return false;

        const score = Number(item.score) || 0;
        if (filterTier === "high") return score >= 80;
        if (filterTier === "solid") return score >= 65 && score < 80;
        if (filterTier === "needs_work") return score < 65;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
        if (sortBy === "score_desc") return (Number(b.score) || 0) - (Number(a.score) || 0);
        if (sortBy === "ats_desc") return (Number(b.atsScore) || 0) - (Number(a.atsScore) || 0);
        return 0;
      });
  }, [history, searchQuery, filterTier, sortBy]);

  if (loading && !history.length) {
    return <LoadingSpinner label="Loading resume history..." />;
  }

  const tierOptions = [
    { id: "all", label: `All (${history.length})` },
    { id: "high", label: "80+" },
    { id: "solid", label: "65–79" },
    { id: "needs_work", label: "Below 65" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="History"
        description="Every resume you've analyzed, so you can compare versions and reopen full reports."
        actions={
          <Link to="/dashboard" className="button-primary">
            <Upload className="h-4 w-4" />
            Analyze a resume
          </Link>
        }
      />

      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Summary">
        <StatCard icon={FileText} label="Resumes analyzed" value={totalAnalyses} />
        <StatCard icon={BarChart3} label="Average score" value={totalAnalyses ? averageScore : "–"} hint="Out of 100" />
        <StatCard icon={Zap} label="Best ATS score" value={totalAnalyses ? bestAtsScore : "–"} hint={`${atsReadyCount} scored 80 or higher`} />
        <StatCard icon={AlertCircle} label="Skill gaps found" value={totalMissingSkills} hint="Across all reports" />
      </section>

      {error ? (
        <div role="alert" className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {history.length > 0 ? (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              aria-label="Search reports"
              placeholder="Search by file name or skill…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="field !pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-[10px] border border-slate-200 bg-white p-0.5 text-sm" role="group" aria-label="Filter by score">
              {tierOptions.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  aria-pressed={filterTier === tier.id}
                  onClick={() => setFilterTier(tier.id)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                    filterTier === tier.id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Sort reports"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="field !w-auto !py-2"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="score_desc">Highest score</option>
              <option value="ats_desc">Highest ATS match</option>
            </select>
          </div>
        </div>
      ) : null}

      <HistoryTable items={filteredHistory} totalCount={history.length} />
    </div>
  );
};

export default HistoryPage;
