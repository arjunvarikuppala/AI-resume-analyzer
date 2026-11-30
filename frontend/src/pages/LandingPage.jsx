import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  FileSearch,
  History,
  KeyRound,
  PenLine,
  SpellCheck,
  Target,
  Upload,
  Wand2,
  ListChecks,
} from "lucide-react";

import BrandMark from "../components/BrandMark";
import ProductPreviewCard from "../components/ProductPreviewCard";
import PublicHeader from "../components/PublicHeader";
import { useAuthStore } from "../stores/authStore";

const features = [
  {
    icon: BarChart3,
    title: "ATS score out of 100",
    copy: "See how an applicant tracking system is likely to read your resume, with the reasons behind the number.",
  },
  {
    icon: KeyRound,
    title: "Missing keywords",
    copy: "Find the skills and terms recruiters search for that your resume doesn't mention yet.",
  },
  {
    icon: Target,
    title: "Job description match",
    copy: "Paste a job post to see how closely you fit it and what to add before you apply.",
  },
  {
    icon: PenLine,
    title: "Stronger bullet points",
    copy: "Get concrete suggestions to turn duties into measurable results for projects and experience.",
  },
  {
    icon: SpellCheck,
    title: "Grammar and clarity",
    copy: "Catch wording, tense and consistency issues that make a resume read as rushed.",
  },
  {
    icon: History,
    title: "Version history",
    copy: "Every analysis is saved, so you can compare drafts and see your score improve over time.",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Upload your resume",
    copy: "Drop in a PDF or Word file. Optionally paste the job description you're targeting.",
  },
  {
    icon: FileSearch,
    title: "Get your report",
    copy: "AI reviews structure, keywords, impact and writing, then scores each area.",
  },
  {
    icon: Wand2,
    title: "Fix and re-check",
    copy: "Apply the suggestions, upload the new version and watch the score move.",
  },
];

const employerPoints = [
  "Post a role with the skills it needs",
  "Every applicant is scored against the job description automatically",
  "Review ranked candidates and shortlist or reject in one click",
];

const sampleCandidates = [
  { name: "Candidate A", role: "Frontend Engineer", score: 91, status: "Shortlisted" },
  { name: "Candidate B", role: "Frontend Engineer", score: 84, status: "Applied" },
  { name: "Candidate C", role: "Frontend Engineer", score: 67, status: "Applied" },
];

const LandingPage = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const primaryLink = isAuthenticated ? "/dashboard" : "/register";

  return (
    <div className="min-h-screen overflow-x-clip text-slate-900">
      <PublicHeader />

      <main>
        {/* Hero */}
        <section className="container-page grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
          <div>
            <span className="pill">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Free AI resume review for job seekers and hiring teams
            </span>

            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.05] text-slate-950 sm:text-6xl">
              Know how your resume scores before a recruiter&nbsp;does.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Upload your resume and get an ATS score, the keywords you're missing, and specific fixes for every
              section, tailored to the job you want.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to={primaryLink} className="button-primary !px-5 !py-3 text-[15px]">
                {isAuthenticated ? "Open your workspace" : "Analyze my resume"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#how-it-works" className="button-secondary !px-5 !py-3 text-[15px]">
                See how it works
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              {["PDF or Word", "Up to 5 MB", "No credit card"].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <ProductPreviewCard />
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 border-t border-slate-200 bg-white">
          <div className="container-page py-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="section-title">What you get</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
                A full review, not a vague score.
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Each report breaks your resume down into the things that actually decide whether it gets read.
              </p>
            </div>

            <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {features.map(({ icon: Icon, title, copy }) => (
                <div key={title}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 border-t border-slate-200">
          <div className="container-page py-20 lg:py-24">
            <div className="max-w-2xl">
              <p className="section-title">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">Three steps, a few minutes.</h2>
            </div>

            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map(({ icon: Icon, title, copy }, index) => (
                <li key={title} className="panel !p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-sm font-medium text-slate-400">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Employers */}
        <section id="employers" className="scroll-mt-20 border-t border-slate-200 bg-white">
          <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
            <div>
              <p className="section-title">For employers</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
                See your best applicants first.
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Post a job and every application arrives scored against it, so you spend your time on the right people.
              </p>
              <ul className="mt-8 space-y-3">
                {employerPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link to={isAuthenticated ? "/dashboard" : "/register"} className="button-secondary mt-8">
                Create an employer account
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="panel !p-0 overflow-hidden" aria-label="Example ranked applicant list">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ListChecks className="h-4 w-4 text-indigo-600" />
                  Applicants · Frontend Engineer
                </div>
                <span className="text-xs text-slate-500">Sorted by match</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {sampleCandidates.map((candidate) => (
                  <li key={candidate.name} className="flex items-center gap-4 px-5 py-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                      {candidate.name.split(" ")[1]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-900">{candidate.name}</p>
                      <div className="mt-1.5 h-1.5 w-full max-w-[180px] overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${candidate.score >= 80 ? "bg-emerald-500" : "bg-amber-500"}`}
                          style={{ width: `${candidate.score}%` }}
                        />
                      </div>
                    </div>
                    <span className="font-mono text-sm font-semibold text-slate-900">{candidate.score}%</span>
                    <span
                      className={
                        candidate.status === "Shortlisted"
                          ? "pill-emerald hidden sm:inline-flex"
                          : "pill hidden sm:inline-flex"
                      }
                    >
                      {candidate.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container-page py-20">
          <div className="cta-band flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{ background: "radial-gradient(500px 200px at 85% 0%, rgba(99,102,241,.35), transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">Ready to see your score?</h2>
              <p className="mt-2 text-slate-400">It's free, and your first report takes about a minute.</p>
            </div>
            <Link
              to={primaryLink}
              className="relative inline-flex items-center gap-2 rounded-[10px] bg-white px-5 py-3 text-[15px] font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              {isAuthenticated ? "Open your workspace" : "Get started free"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
          <BrandMark to="/" />
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} ResumeAI. Built for job seekers and hiring teams.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
