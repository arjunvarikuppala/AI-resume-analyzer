import { useEffect, useState, useRef } from "react";
import { useResumeStore } from "../stores/resumeStore";

const STATUS_MESSAGES = [
  { threshold: 0, text: "Uploading your file..." },
  { threshold: 15, text: "Reading text and layout..." },
  { threshold: 40, text: "Finding sections and skills..." },
  { threshold: 65, text: "Checking against ATS criteria..." },
  { threshold: 85, text: "Writing your recommendations..." },
  { threshold: 98, text: "Finalizing report..." }
];

const AnalyzingOverlay = () => {
  const uploading = useResumeStore((state) => state.uploading);
  const dashboardError = useResumeStore((state) => state.dashboardError);
  const latestResume = useResumeStore((state) => state.latestResume);

  const [showOverlay, setShowOverlay] = useState(false);
  const [progress, setProgress] = useState(0);
  const [apiCompleted, setApiCompleted] = useState(false);

  const progressRef = useRef(0);
  const apiCompletedRef = useRef(false);
  const timerRef = useRef(null);

  // Sync refs to avoid stale closures in intervals
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    apiCompletedRef.current = apiCompleted;
  }, [apiCompleted]);

  // Sync upload/error states to show/hide overlay and mark API completion
  useEffect(() => {
    if (uploading) {
      setShowOverlay(true);
      setProgress(0);
      setApiCompleted(false);
    } else {
      if (dashboardError) {
        // Abort overlay immediately if there is a dashboard error
        setShowOverlay(false);
      } else if (showOverlay) {
        setApiCompleted(true);
      }
    }
  }, [uploading, dashboardError]);

  // Manage progress animation timer based on showOverlay state
  useEffect(() => {
    if (!showOverlay) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      const curProgress = progressRef.current;
      const isApiDone = apiCompletedRef.current;

      if (curProgress >= 100) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        return;
      }

      if (isApiDone) {
        // Rapidly accelerate progress to 100% since API is done
        setProgress((prev) => Math.min(100, prev + 12.0));
      } else if (curProgress < 98) {
        // Increment progress smoothly (takes ~7.5 seconds to reach 98%)
        const increment = 0.5 + Math.random() * 0.6; // 0.5% - 1.1% per tick
        setProgress((prev) => Math.min(98, prev + increment));
      }
    }, 60);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [showOverlay]);

  // Wait 2.0 seconds at 100% to display the success state before closing
  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setShowOverlay(false);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  if (!showOverlay) return null;

  // Determine active status message based on current progress
  let activeMessage = "Analyzing resume...";
  for (let i = STATUS_MESSAGES.length - 1; i >= 0; i--) {
    if (progress >= STATUS_MESSAGES[i].threshold) {
      activeMessage = STATUS_MESSAGES[i].text;
      break;
    }
  }

  if (progress >= 98 && !apiCompleted) {
    activeMessage = "Almost there…";
  } else if (progress >= 100) {
    const scoreVal = latestResume?.atsScore;
    activeMessage = scoreVal !== undefined
      ? `ATS score: ${scoreVal} out of 100`
      : "Opening your report…";
  }

  const radius = 52;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;
  const done = progress >= 100;
  const steps = STATUS_MESSAGES.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-6 backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-2xl">
        <div className="relative mx-auto flex h-[120px] w-[120px] items-center justify-center">
          <svg className="h-[120px] w-[120px] -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={radius} stroke="#eef0f4" strokeWidth={strokeWidth} fill="transparent" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              stroke={done ? "#10b981" : "#4f46e5"}
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 120ms ease-out, stroke 200ms" }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-mono text-3xl font-semibold tracking-tight text-slate-950">
              {done && latestResume?.atsScore !== undefined ? latestResume.atsScore : `${Math.round(progress)}%`}
            </span>
            <span className="mt-0.5 text-xs text-slate-500">{done ? "ATS score" : "Analyzing"}</span>
          </div>
        </div>

        <h2 className="mt-6 text-lg font-semibold text-slate-950">
          {done ? "Your report is ready" : "Analyzing your resume"}
        </h2>
        <p className="mt-1 text-sm text-slate-500">{activeMessage}</p>

        <ol className="mt-6 space-y-2 text-left">
          {steps.map((step, index) => {
            const next = steps[index + 1]?.threshold ?? 100;
            const complete = progress >= next;
            const active = !complete && progress >= step.threshold;
            return (
              <li key={step.text} className="flex items-center gap-3 text-sm">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                    complete
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : active
                      ? "border-indigo-500 text-indigo-600"
                      : "border-slate-200 text-transparent"
                  }`}
                  aria-hidden="true"
                >
                  {complete ? "✓" : active ? <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500" /> : null}
                </span>
                <span className={complete ? "text-slate-500" : active ? "font-medium text-slate-900" : "text-slate-400"}>
                  {step.text.replace(/\.\.\.$/, "")}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default AnalyzingOverlay;
