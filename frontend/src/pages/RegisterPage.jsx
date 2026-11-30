import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Building2, UserRound } from "lucide-react";

import AuthLayout, { FormError, FormField, PasswordInput, Spinner } from "../components/AuthLayout";
import { useAuthStore } from "../stores/authStore";

const roles = [
  { id: "employee", label: "Job seeker", description: "Check and improve my resume", icon: UserRound },
  { id: "employer", label: "Employer", description: "Post jobs and rank applicants", icon: Building2 },
];

const RegisterPage = () => {
  const navigate = useNavigate();
  const register = useAuthStore((state) => state.register);
  const user = useAuthStore((state) => state.user);
  const [form, setForm] = useState({ email: "", password: "", role: "employee", companyName: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await register(form);
      navigate("/dashboard");
    } catch (requestError) {
      const details = requestError.details?.length ? requestError.details.join(" ") : "";
      setError(details || requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const setRole = (role) =>
    setForm((current) => ({ ...current, role, companyName: role === "employee" ? "" : current.companyName }));

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Free to use. Get your first resume report in about a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/login">
            Sign in
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-slate-800">I&apos;m signing up as</legend>
          <div className="grid grid-cols-2 gap-2" role="radiogroup">
            {roles.map(({ id, label, description, icon: Icon }) => {
              const selected = form.role === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setRole(id)}
                  className={`flex flex-col items-start gap-2 rounded-[10px] border p-3 text-left transition ${
                    selected
                      ? "border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-600"
                      : "border-slate-300 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${selected ? "text-indigo-600" : "text-slate-500"}`} aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium text-slate-900">{label}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-slate-500">{description}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {form.role === "employer" ? (
          <FormField id="companyName" label="Company name">
            <input
              id="companyName"
              type="text"
              required
              autoComplete="organization"
              className="field"
              placeholder="Your company"
              value={form.companyName}
              onChange={(event) => setForm((current) => ({ ...current, companyName: event.target.value }))}
            />
          </FormField>
        ) : null}

        <FormField id="email" label="Email">
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
        </FormField>

        <FormField id="password" label="Password" hint="At least 8 characters">
          <PasswordInput
            autoComplete="new-password"
            placeholder="Create a password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          />
        </FormField>

        <FormError message={error} />

        <button type="submit" className="button-primary w-full !py-2.5" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </button>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
