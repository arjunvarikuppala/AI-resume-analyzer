import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout, { FormError, FormField, PasswordInput, Spinner } from "../components/AuthLayout";
import { useAuthStore } from "../stores/authStore";

const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const user = useAuthStore((state) => state.user);
  const [form, setForm] = useState({ email: "", password: "" });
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
      await login(form);
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to see your reports and analyze new versions."
      footer={
        <>
          New to ResumeAI?{" "}
          <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/register">
            Create an account
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit} noValidate={false}>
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

        <FormField id="password" label="Password">
          <PasswordInput
            autoComplete="current-password"
            placeholder="Your password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          />
        </FormField>

        <FormError message={error} />

        <button type="submit" className="button-primary w-full !py-2.5" disabled={submitting}>
          {submitting ? (
            <>
              <Spinner />
              Signing in…
            </>
          ) : (
            "Sign in"
          )}
        </button>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
