import { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  Sparkles,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import { getEmployerApplications, updateApplicationStatus } from "../services/applicationService";

const ApplicantsPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedResume, setSelectedResume] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const data = await getEmployerApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await updateApplicationStatus(id, status);
      setApplications(
        applications.map((app) => (app._id === id ? { ...app, status } : app))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update applicant status");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-3">
        <svg className="h-8 w-8 animate-spin text-indigo-600" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        <p className="text-sm font-semibold text-slate-500">Loading candidate applications...</p>
      </div>
    );
  }

  const statusStyles = {
    shortlisted: { className: "pill-emerald", icon: CheckCircle2, label: "Shortlisted" },
    rejected: { className: "pill !border-rose-200 !bg-rose-50 !text-rose-700", icon: XCircle, label: "Rejected" },
    applied: { className: "pill", icon: Clock, label: "New" },
  };

  const fitLabel = (score) => (score >= 80 ? "Strong fit" : score >= 50 ? "Possible fit" : "Low fit");
  const fitColor = (score) => (score >= 80 ? "bg-emerald-500" : score >= 50 ? "bg-amber-500" : "bg-rose-500");

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Candidates"
        description={
          applications.length
            ? `${applications.length} ${applications.length === 1 ? "applicant" : "applicants"}, ranked by how well their resume matches the job.`
            : "Applicants to your jobs appear here, ranked by how well they match."
        }
      />

      {applications.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 px-6 py-16 text-center">
          <Users className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <h3 className="mt-4 text-base font-semibold text-slate-900">No applicants yet</h3>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            When job seekers apply to your postings, they&apos;ll show up here with a match score.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          {applications.map((app) => {
            const status = statusStyles[app.status] || statusStyles.applied;
            const StatusIcon = status.icon;
            const score = Math.round(Number(app.matchScore) || 0);
            const atsScore = app.resumeId?.atsScore || app.resumeId?.score;

            return (
              <li key={app._id} className="flex flex-col gap-5 p-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex min-w-0 flex-1 gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold uppercase text-slate-600">
                    {app.employeeId?.email?.[0] || "C"}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-sm font-semibold text-slate-900">{app.employeeId?.email}</h3>
                      <span className={status.className}>
                        <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {status.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-500">
                      Applied for <span className="font-medium capitalize text-slate-700">{app.jobId?.title || "a job"}</span>
                      {atsScore ? (
                        <>
                          {" "}
                          · ATS score <span className="font-mono font-medium text-slate-700">{atsScore}</span>
                        </>
                      ) : null}
                    </p>

                    {app.resumeId?.aiSummary ? (
                      <p className="mt-3 line-clamp-3 max-w-3xl text-sm leading-relaxed text-slate-600">{app.resumeId.aiSummary}</p>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => setSelectedResume(app.resumeId)}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      <FileText className="h-4 w-4" />
                      View resume
                    </button>
                  </div>
                </div>

                <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4 lg:w-56 lg:flex-col lg:items-end lg:border-0 lg:pt-0">
                  <div className="w-full max-w-[200px] lg:text-right">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs text-slate-500">{fitLabel(score)}</span>
                      <span className="font-mono text-xl font-semibold text-slate-950">{score}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${fitColor(score)}`} style={{ width: `${score}%` }} />
                    </div>
                  </div>

                  {app.status === "applied" ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(app._id, "rejected")}
                        disabled={updatingId === app._id}
                        className="button-secondary !px-3 !py-1.5"
                      >
                        <X className="h-4 w-4" />
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(app._id, "shortlisted")}
                        disabled={updatingId === app._id}
                        className="button-emerald !px-3 !py-1.5"
                      >
                        <Check className="h-4 w-4" />
                        Shortlist
                      </button>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {selectedResume && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-title"
        >
          <div className="animate-fadeIn flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div className="min-w-0">
                <p className="eyebrow">Resume</p>
                <h2 id="resume-title" className="mt-1 truncate text-lg font-semibold text-slate-900">
                  {selectedResume.fileName || "Candidate resume"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResume(null)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 px-6 py-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">
                {selectedResume.resumeText || "No text could be extracted from this document."}
              </pre>
            </div>

            <div className="flex justify-end border-t border-slate-200 px-6 py-4">
              <button type="button" onClick={() => setSelectedResume(null)} className="button-secondary">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicantsPage;

