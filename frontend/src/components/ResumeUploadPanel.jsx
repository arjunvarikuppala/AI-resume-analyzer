import { useRef, useState } from "react";
import {
  AlertCircle,
  Briefcase,
  ChevronDown,
  ChevronUp,
  FileText,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

import { useResumeStore } from "../stores/resumeStore";

const acceptedExtensions = [".pdf", ".docx"];

const ResumeUploadPanel = () => {
  const uploadResume = useResumeStore((state) => state.uploadResume);
  const loading = useResumeStore((state) => state.uploading);
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [showJobDesc, setShowJobDesc] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const validateFile = (file) => {
    if (!file) {
      return "Select a PDF or DOCX file to continue.";
    }

    const extension = `.${file.name.split(".").pop()?.toLowerCase()}`;

    if (!acceptedExtensions.includes(extension)) {
      return "Only PDF and DOCX resumes are supported.";
    }

    if (file.size > 5 * 1024 * 1024) {
      return "File size exceeds 5MB limit.";
    }

    return "";
  };

  const updateFile = (file) => {
    const validationError = validateFile(file);

    if (validationError) {
      setSelectedFile(null);
      setError(validationError);
      return;
    }

    setSelectedFile(file);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationError = validateFile(selectedFile);

    if (validationError) {
      setError(validationError);
      return;
    }

    await uploadResume(selectedFile, jobDescription.trim() || undefined);
    setSelectedFile(null);
    setJobDescription("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <form className="panel flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Upload a resume</h2>
          <p className="mt-1 text-sm text-slate-500">PDF or Word (.docx), up to 5 MB.</p>
        </div>
      </div>

      {/* Drag and Drop Zone */}
      <div
        role={selectedFile ? undefined : "button"}
        tabIndex={selectedFile ? undefined : 0}
        aria-label={selectedFile ? undefined : "Choose a resume file to upload"}
        onClick={() => {
          if (!selectedFile) inputRef.current?.click();
        }}
        onKeyDown={(event) => {
          if (!selectedFile && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`relative flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-10 text-center transition-colors ${
          dragging
            ? "border-indigo-500 bg-indigo-50/60"
            : selectedFile
            ? "border-emerald-300 bg-emerald-50/40"
            : "cursor-pointer border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-indigo-50/30"
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          updateFile(event.dataTransfer.files?.[0] || null);
        }}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.docx"
          onChange={(event) => updateFile(event.target.files?.[0] || null)}
        />

        {selectedFile ? (
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <FileText className="h-5 w-5" />
            </div>
            <div className="text-center">
              <p className="max-w-xs truncate text-sm font-semibold text-slate-900 sm:max-w-md">{selectedFile.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">
                {(selectedFile.size / 1024).toFixed(1)} KB · Ready to analyze
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="mt-1 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              <X className="h-3.5 w-3.5" /> Remove file
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-indigo-600 shadow-xs">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-900">
                <span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop
              </p>
              <p className="mt-1 text-xs text-slate-500">PDF or DOCX, max 5 MB</p>
            </div>
          </div>
        )}
      </div>

      {/* Target Job Description Accordion (Optional Tailoring) */}
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <button
          type="button"
          onClick={() => setShowJobDesc(!showJobDesc)}
          aria-expanded={showJobDesc}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-4 w-4 text-slate-400" />
            <span>
              Compare with a job description <span className="font-normal text-slate-400">(optional)</span>
            </span>
          </div>
          {showJobDesc ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>

        {showJobDesc && (
          <div className="space-y-2 border-t border-slate-200 bg-slate-50/50 p-4">
            <p className="text-xs text-slate-500">
              Paste the job post. You'll get a match score, the skills it asks for that you're missing, and tips to tailor your resume.
            </p>
            <textarea
              className="field min-h-[120px]"
              placeholder="Paste the job description here…"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>
        )}
      </div>

      {error ? (
        <div className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-center text-xs text-slate-500 sm:text-left">
          Analysis usually takes under a minute. Reports are saved to your history.
        </p>
        <button
          type="submit"
          className="button-primary w-full sm:w-auto"
          disabled={loading || !selectedFile}
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              <span>Analyzing…</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Analyze resume</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ResumeUploadPanel;


