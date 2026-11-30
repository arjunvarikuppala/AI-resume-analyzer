import { useEffect, useState, useRef } from "react";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  FileCheck,
  FileText,
  MapPin,
  Search,
  Sparkles,
  Target,
  Upload,
  X,
  XCircle,
} from "lucide-react";

import AnalyzingOverlay from "../components/AnalyzingOverlay";
import { applyToJob, getEmployeeApplications } from "../services/applicationService";
import { getJobs } from "../services/jobService";
import PageHeader from "../components/PageHeader";
import { useAuthStore } from "../stores/authStore";
import { useResumeStore } from "../stores/resumeStore";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [applicationStatusMap, setApplicationStatusMap] = useState({});
  const [loading, setLoading] = useState(true);

  // Modal State for Apply & ATS Check
  const [selectedJob, setSelectedJob] = useState(null);
  const [newFile, setNewFile] = useState(null);
  const [analyzingResume, setAnalyzingResume] = useState(false);
  const [tempResume, setTempResume] = useState(null);
  const [applying, setApplying] = useState(false);
  const fileInputRef = useRef(null);

  const isEmployee = useAuthStore((state) => state.user?.role) !== "employer";
  const latestResume = useResumeStore((state) => state.latestResume);
  const uploadResume = useResumeStore((state) => state.uploadResume);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const [jobsData, applicationsData] = await Promise.all([
        getJobs(),
        // Only job seekers have applications; employers would get a 403 here.
        isEmployee ? getEmployeeApplications().catch(() => []) : Promise.resolve([]),
      ]);
      setJobs(jobsData);

      const statusMap = {};
      applicationsData.forEach((app) => {
        if (app.jobId) {
          const id = app.jobId._id || app.jobId;
          statusMap[id] = app.status;
        }
      });
      setApplicationStatusMap(statusMap);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenApplyModal = (job) => {
    setSelectedJob(job);
    setNewFile(null);
    setTempResume(null);
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setNewFile(null);
    setTempResume(null);
  };

  const handleUploadAndAnalyze = async () => {
    if (!newFile) return;
    setAnalyzingResume(true);
    try {
      const analyzed = await uploadResume(newFile, selectedJob?.description || "");
      if (analyzed) {
        setTempResume(analyzed);
      } else {
        alert("Failed to analyze resume. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error analyzing resume file.");
    } finally {
      setAnalyzingResume(false);
    }
  };

  const handleConfirmApply = async (resumeToUse) => {
    const targetResume = resumeToUse || tempResume || latestResume;
    if (!targetResume) {
      alert("Please upload or select a resume to apply.");
      return;
    }

    setApplying(true);
    try {
      await applyToJob(selectedJob._id, targetResume._id);
      setApplicationStatusMap((prev) => ({ ...prev, [selectedJob._id]: "applied" }));
      handleCloseModal();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message || "Failed to submit application");
    } finally {
      setApplying(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const q = searchQuery.toLowerCase();
    const titleMatch = (job.title || "").toLowerCase().includes(q);
    const locationMatch = (job.location || "").toLowerCase().includes(q);
    const descMatch = (job.description || "").toLowerCase().includes(q);
    const skillsMatch =
      Array.isArray(job.requiredSkills) &&
      job.requiredSkills.some((s) => s.toLowerCase().includes(q));
    return titleMatch || locationMatch || descMatch || skillsMatch;
  });

  if (loading) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <svg className="h-8 w-8 animate-spin text-indigo-600" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        <p className="text-sm font-semibold text-slate-500">Discovering open positions...</p>
      </div>
    );
  }

  const activeResumeToUse = tempResume || latestResume;

  return (
    <div className="flex flex-col gap-8 pb-12">
      <AnalyzingOverlay />

      <PageHeader
        title="Jobs"
        description="Open roles from employers on ResumeAI. Check how well your resume fits before you apply."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            aria-label="Search jobs"
            className="field !pl-9"
            placeholder="Search title, skill or location…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {latestResume ? (
          <div className="flex min-w-0 items-center gap-2 text-sm text-slate-600">
            <FileCheck className="h-4 w-4 shrink-0 text-indigo-600" />
            <span className="truncate">
              Applying with <span className="font-medium text-slate-900">{latestResume.fileName}</span>
            </span>
            <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-slate-700">
              {latestResume.atsScore || latestResume.score}
            </span>
          </div>
        ) : (
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-500" />
            No resume yet — you can upload one when you apply.
          </p>
        )}
      </div>

      {/* Job Grid */}
      {filteredJobs.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
          <Briefcase className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <h3 className="mt-4 text-base font-semibold text-slate-900">
            {searchQuery ? "No roles match your search" : "No open roles yet"}
          </h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            {searchQuery
              ? "Try a different title, skill or location."
              : "New roles appear here as soon as employers post them."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredJobs.map((job) => (
            <div
              key={job._id}
              className="panel-interactive flex flex-col justify-between !p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold capitalize text-slate-900">{job.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
                      <span className="capitalize">{job.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {job.employerId?.companyName ? (
                    <span className="pill shrink-0">{job.employerId.companyName}</span>
                  ) : null}
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {job.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {Array.isArray(job.requiredSkills) &&
                    job.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              </div>

              <div className="mt-6">
                {(() => {
                  const status = applicationStatusMap[job._id];
                  if (status === "shortlisted") {
                    return (
                      <div className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-emerald-200 bg-emerald-50 py-2.5 text-sm font-medium text-emerald-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Shortlisted</span>
                      </div>
                    );
                  }
                  if (status === "rejected") {
                    return (
                      <div className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-slate-50 py-2.5 text-sm font-medium text-slate-500">
                        <XCircle className="h-4 w-4" />
                        <span>Not selected</span>
                      </div>
                    );
                  }
                  if (status === "applied") {
                    return (
                      <div className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-indigo-100 bg-indigo-50 py-2.5 text-sm font-medium text-indigo-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Applied</span>
                      </div>
                    );
                  }

                  return (
                    <button
                      onClick={() => handleOpenApplyModal(job)}
                      className="button-primary w-full flex items-center justify-center gap-2"
                    >
                      <span>Check fit & apply</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Apply & Check ATS Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="apply-title">
          <div className="animate-fadeIn my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <p className="eyebrow">Apply</p>
                <h2 id="apply-title" className="mt-1 text-xl font-semibold capitalize text-slate-900">
                  {selectedJob.title}
                </h2>
                <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                  {selectedJob.employerId?.companyName ? <span>{selectedJob.employerId.companyName}</span> : null}
                  {selectedJob.employerId?.companyName ? <span aria-hidden="true">·</span> : null}
                  <span>{selectedJob.location}</span>
                </div>
              </div>
              <button
                onClick={handleCloseModal}
                aria-label="Close"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              {/* Option A: Current Active Resume */}
              {latestResume && !tempResume && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">{latestResume.fileName}</p>
                        <p className="text-xs text-slate-500">Your latest resume</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                        ATS: {latestResume.atsScore || latestResume.score}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleConfirmApply(latestResume)}
                    disabled={applying}
                    className="button-primary w-full mt-4"
                  >
                    {applying ? (
                      <span>Submitting…</span>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Apply with this resume</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Temp Analyzed Resume Feedback */}
              {tempResume && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-900">
                        Resume checked
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-500">{tempResume.fileName}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-xl bg-white p-3 border border-emerald-100 text-center">
                      <div className="flex items-center justify-center gap-1 text-emerald-600 text-xs font-bold">
                        <Award className="h-3.5 w-3.5" />
                        <span>ATS Score</span>
                      </div>
                      <p className="text-2xl font-semibold text-slate-900 mt-1">
                        {tempResume.atsScore || tempResume.score}%
                      </p>
                    </div>

                    <div className="rounded-xl bg-white p-3 border border-emerald-100 text-center">
                      <div className="flex items-center justify-center gap-1 text-indigo-600 text-xs font-bold">
                        <Target className="h-3.5 w-3.5" />
                        <span>Job Match</span>
                      </div>
                      <p className="text-2xl font-semibold text-slate-900 mt-1">
                        {tempResume.jobMatchScore}%
                      </p>
                    </div>
                  </div>

                  {tempResume.aiSummary && (
                    <p className="text-xs text-slate-600 leading-relaxed bg-white/70 p-3 rounded-xl border border-emerald-100">
                      {tempResume.aiSummary}
                    </p>
                  )}

                  <button
                    onClick={() => handleConfirmApply(tempResume)}
                    disabled={applying}
                    className="button-primary w-full mt-2"
                  >
                    {applying ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Apply with this resume</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Option B: Upload New Resume for ATS Check */}
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-6 text-center transition-colors hover:border-indigo-400">
                <input
                  type="file"
                  accept=".pdf,.docx"
                  ref={fileInputRef}
                  onChange={(e) => setNewFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="modal-resume-upload"
                />

                <label htmlFor="modal-resume-upload" className="cursor-pointer flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-2 border border-indigo-100">
                    <Upload className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-slate-900">
                    {newFile ? newFile.name : "Or upload a different resume"}
                  </span>
                  <span className="text-xs text-slate-500 mt-1">
                    PDF or DOCX. We'll score it against this job before you apply.
                  </span>
                </label>

                {newFile && (
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleUploadAndAnalyze}
                      disabled={analyzingResume}
                      className="button-secondary !py-2 !px-4 !text-xs font-bold"
                    >
                      {analyzingResume ? (
                        <span>Checking…</span>
                      ) : (
                        <>
                          <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                          <span>Check fit for this job</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end pt-5 mt-6 border-t border-slate-100">
              <button onClick={handleCloseModal} className="button-secondary !py-2">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsPage;
