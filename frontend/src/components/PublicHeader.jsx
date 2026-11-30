import { Link } from "react-router-dom";

import BrandMark from "./BrandMark";
import { useAuthStore } from "../stores/authStore";

const navItems = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#employers", label: "For employers" },
];

const PublicHeader = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return (
    <header className="glass-nav sticky top-0 z-30">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <BrandMark to="/" />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <a key={item.label} className="button-ghost" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <Link className="button-primary whitespace-nowrap !py-2" to="/dashboard">
              Open workspace
            </Link>
          ) : (
            <>
              <Link className="button-ghost hidden whitespace-nowrap sm:inline-flex" to="/login">
                Sign in
              </Link>
              <Link className="button-primary whitespace-nowrap !py-2" to="/register">
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default PublicHeader;
