// Standard header for signed-in pages: title, one-line description, optional actions.
const PageHeader = ({ eyebrow, title, description, actions, children }) => (
  <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
    <div className="min-w-0">
      {eyebrow ? <p className="eyebrow mb-2">{eyebrow}</p> : null}
      <h1 className="text-2xl font-semibold text-slate-950 sm:text-[28px]">{title}</h1>
      {description ? <p className="mt-1.5 max-w-2xl text-[15px] text-slate-600">{description}</p> : null}
      {children}
    </div>
    {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
  </div>
);

export const StatCard = ({ icon: Icon, label, value, hint }) => (
  <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
    <div className="flex items-start justify-between gap-2">
      <p className="text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
      {Icon ? <Icon className="hidden h-4 w-4 shrink-0 text-slate-400 sm:block" aria-hidden="true" /> : null}
    </div>
    <p className="mt-2 font-mono text-2xl font-semibold leading-none tracking-tight text-slate-950 sm:text-[28px]">{value}</p>
    {hint ? <p className="mt-2 hidden text-xs text-slate-500 sm:block">{hint}</p> : null}
  </div>
);

export default PageHeader;
