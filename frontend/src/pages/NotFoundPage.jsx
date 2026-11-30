import { Link } from "react-router-dom";

import { LogoGlyph } from "../components/BrandMark";

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
    <LogoGlyph className="h-10 w-10" />
    <p className="mt-8 font-mono text-sm font-semibold text-indigo-600">404</p>
    <h1 className="mt-2 text-3xl font-semibold text-slate-950">Page not found</h1>
    <p className="mt-3 max-w-sm text-[15px] text-slate-600">
      The page you're looking for doesn't exist or has moved.
    </p>
    <div className="mt-8 flex gap-3">
      <Link className="button-primary" to="/">
        Go home
      </Link>
      <Link className="button-secondary" to="/dashboard">
        Open workspace
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
