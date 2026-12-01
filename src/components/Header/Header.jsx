import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Link, useNavigate } from "@router";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";

const links = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Contact", "/contact"], ["Github", "/github"], ["Blog", "/blog"],
];

export default function Header() {
  const navigate = useNavigate();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isOwnerAdmin, setIsOwnerAdmin] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const savedIsLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    const savedUserRole = localStorage.getItem("userRole") || null;
    const savedOwnerFlag = localStorage.getItem("isOwnerAdmin") === "true";
    const savedEmail = (localStorage.getItem("userEmail") || "").toLowerCase();
    setIsLoggedIn(savedIsLoggedIn);
    setUserRole(savedUserRole);
    setIsOwnerAdmin(savedOwnerFlag || savedEmail === "muhammadyousaf5482@gmail.com");
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const isAdminView = isLoggedIn && (userRole === "Admin" || isOwnerAdmin);
  const closeMenu = () => setIsMenuOpen(false);
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("isOwnerAdmin");
    setIsLoggedIn(false);
    setUserRole(null);
    setIsOwnerAdmin(false);
    closeMenu();
    navigate("/");
    alert("You have been logged out successfully!");
  };
  const currentPath = router.isReady ? `/${(router.asPath.split(/[?#]/)[0] || "/").split("/").filter(Boolean).join("/")}` : "";
  const isActiveLink = (href) => currentPath === href || (href !== "/" && currentPath.startsWith(`${href}/`)) || (href === "/services" && currentPath.startsWith("/service/"));
  const navClass = (href) => `rounded-lg px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${isActiveLink(href) ? "bg-brand/10 text-mint" : "text-muted hover:bg-white/5 hover:text-text"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/75 shadow-[0_8px_32px_rgba(0,0,0,.2)] backdrop-blur-xl">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link to="/" onClick={closeMenu} className="shrink-0 font-mono text-lg font-bold tracking-tight text-text transition-colors hover:text-mint sm:text-xl">
          Muhammad Yousaf<span className="text-brand">  </span>
        </Link>

        {!isAdminView && (
          <div className="hidden md:block">
            <ul className="flex items-center gap-1">
              {links.map(([label, href]) => (
                <li key={href}><Link to={href} aria-current={isActiveLink(href) ? "page" : undefined} className={navClass(href)}>{label}</Link></li>
              ))}
            </ul>
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          {isLoggedIn ? (
            <>
              <span className="hidden rounded-full border border-brand/20 bg-brand/5 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-mint lg:inline-flex">
                {userRole && (isOwnerAdmin ? "Owner Admin" : userRole)}
              </span>
              {userRole === "Admin" && (
                <Link to="/blog/admin" className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-text transition-colors hover:border-brand/40 hover:text-mint sm:flex">
                  <LayoutDashboard size={16} aria-hidden="true" /><span>Dashboard</span>
                </Link>
              )}
              <button type="button" onClick={handleLogout} className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-muted transition-colors hover:border-brand/40 hover:text-text sm:flex">
                <LogOut size={16} aria-hidden="true" /><span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-text sm:inline-flex">Login</Link>
              <Link to="/contact" className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-bg shadow-[0_0_24px_rgba(61,220,151,.15)] transition hover:bg-mint sm:inline-flex">Hire me</Link>
            </>
          )}
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`inline-flex items-center justify-center rounded-lg border border-white/10 p-2.5 text-text transition-colors hover:border-brand/40 hover:bg-white/5 ${isAdminView ? "" : "md:hidden"}`}
          >
            {isMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>

        {isMenuOpen && (
          <div id="mobile-navigation" className={`absolute left-3 right-3 top-full mt-2 rounded-2xl border border-white/10 bg-surface/95 p-3 shadow-2xl backdrop-blur-xl ${isAdminView ? "md:left-auto md:right-6 md:w-80" : "md:hidden"}`}>
            <ul className="flex flex-col gap-1">
              {links.map(([label, href]) => (
                <li key={href}><Link to={href} onClick={closeMenu} aria-current={isActiveLink(href) ? "page" : undefined} className={navClass(href)}>{label}</Link></li>
              ))}
              {isLoggedIn && userRole === "Admin" && <li><Link to="/blog/admin" onClick={closeMenu} aria-current={isActiveLink("/blog/admin") ? "page" : undefined} className={navClass("/blog/admin")}>Dashboard</Link></li>}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              {isLoggedIn ? (
                <button type="button" onClick={handleLogout} className="col-span-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm text-text">Log out</button>
              ) : (
                <>
                  <Link to="/login" onClick={closeMenu} className="rounded-lg border border-white/10 px-3 py-2.5 text-center text-sm text-text">Login</Link>
                  <Link to="/contact" onClick={closeMenu} className="rounded-lg bg-brand px-3 py-2.5 text-center text-sm font-semibold text-bg">Hire me</Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
