const LoadingSpinner = ({ label = "Loading…" }) => (
  <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 text-slate-500" role="status">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600" aria-hidden="true" />
    <p className="text-sm">{label}</p>
  </div>
);

export default LoadingSpinner;
