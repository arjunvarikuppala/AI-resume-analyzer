import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Briefcase, History, LayoutDashboard, LogOut, Menu, Users, X } from "lucide-react";

import { useAuthStore } from "../stores/authStore";
import { useResumeStore } from "../stores/resumeStore";
import BrandMark from "./BrandMark";

const desktopLinkClass = ({ isActive }) =>
  `relative inline-flex h-16 items-center gap-2 px-1 text-sm font-medium transition-colors ${
    isActive
      ? "text-slate-900 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-indigo-600"
      : "text-slate-500 hover:text-slate-900"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-700 hover:bg-slate-50"
  }`;

const Navbar = () => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const clearResumeData = useResumeStore((state) => state.clearResumeData);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    clearResumeData();
    navigate("/login");
  };

  const isEmployer = user?.role === "employer";
  const displayName = user?.companyName || user?.email?.split("@")[0] || "Account";
  const initial = (displayName[0] || "U").toUpperCase();

  const links = isEmployer
    ? [
        { to: "/dashboard", label: "Job postings", icon: LayoutDashboard },
        { to: "/applicants", label: "Candidates", icon: Users },
      ]
    : [
        { to: "/dashboard", label: "Analyze", icon: LayoutDashboard },
        { to: "/history", label: "History", icon: History },
        { to: "/jobs", label: "Jobs", icon: Briefcase },
      ];

  return (
    <header className="glass-nav sticky top-0 z-30">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <BrandMark to="/dashboard" />

          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className={desktopLinkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
              {initial}
            </div>
            <div className="hidden flex-col leading-tight lg:flex">
              <span className="max-w-[160px] truncate text-sm font-medium text-slate-900">{displayName}</span>
              <span className="text-xs text-slate-500">{isEmployer ? "Employer" : "Job seeker"}</span>
            </div>
          </div>

          <span className="h-6 w-px bg-slate-200" aria-hidden="true" />

          <button type="button" className="button-ghost !px-2.5" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            <span>Log out</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-page space-y-1 py-3">
            <div className="mb-2 flex items-center gap-3 px-3 py-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                {initial}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-slate-900">{user?.email}</p>
                <p className="text-xs text-slate-500">
                  {isEmployer ? `Employer · ${user?.companyName || ""}` : "Job seeker"}
                </p>
              </div>
            </div>

            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={mobileLinkClass}>
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}

            <button
              type="button"
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
