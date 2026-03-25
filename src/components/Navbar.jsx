import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import techreportsLogo from "../assets/techreports.png";
import { motion } from "framer-motion";
import { useAuth } from '../context/AuthContext';
import ThemeToggleBtn from './ThemeToggleBtn';

const Navbar = ({ onContactClick, theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [assetOpen, setAssetOpen] = useState(false);
  const [isHero, setIsHero] = useState(false);
  const leaveTimerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuth, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      setSidebarOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  useEffect(() => {
    if (location.pathname !== "/") {
      setIsHero(false);
      return;
    }

    const heroEl = document.getElementById("hero");
    const heroHeight = heroEl ? heroEl.offsetHeight : 0;

    const handleScroll = () => {
      if (!heroEl) {
        setIsHero(false);
        return;
      }
      setIsHero(window.scrollY < Math.max(heroHeight - 80, 0));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("hero-nav", isHero);
    return () => {
      document.documentElement.classList.remove("hero-nav");
    };
  }, [isHero]);

  const navTextClass = isHero ? "text-slate-200" : "text-gray-700 dark:text-gray-100";
  const navHoverClass = isHero ? "hover:text-white" : "hover:text-primary";
  const navActiveClass = isHero ? "text-blue-300 nav-active-dot" : "text-primary nav-active-dot";
  const authButtonClass = isHero
    ? "px-4 py-2 rounded-full text-sm font-semibold bg-primary/90 text-white hover:bg-primary transition shadow-lg shadow-black/20 border border-white/10"
    : "btn btn-primary btn-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`site-navbar fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isHero
          ? "bg-transparent border-transparent"
          : "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700"
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0 min-w-0">
            <img
              src={techreportsLogo}
              alt="TechReports"
              className="max-h-11 w-auto max-w-[150px] object-contain sm:max-w-[220px]"
            />
          </Link>

      {/* Mobile Overlay */}
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`fixed top-0 right-0 h-screen w-72 z-50 transform transition-transform duration-300 lg:hidden
  ${sidebarOpen ? "translate-x-0" : "translate-x-full"}
  bg-white dark:bg-gray-900 shadow-2xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700/60">
          <img
            src={techreportsLogo}
            alt="TechReports"
            className="max-h-10 w-auto max-w-[170px] object-contain"
          />
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-700 dark:text-gray-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="mt-6 flex flex-col gap-1 px-4 text-base font-medium overflow-y-auto flex-1 pb-6">
          {[
            { to: "/", label: "Home", end: true },
            { to: "/explore", label: "Resources" },
          ].map(({ to, label, end }) => (
            <NavLink
              key={to}
              onClick={() => setSidebarOpen(false)}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-primary bg-primary/8 font-semibold"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          {isAuth && (
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/add-blog"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-primary bg-primary/8 font-semibold"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
              }
            >
              Add Resources
            </NavLink>
          )}

          {isAuth && (
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/viewer-inbox"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive
                    ? "text-primary bg-primary/8 font-semibold"
                    : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
              }
            >
              Viewer Inbox
            </NavLink>
          )}

          {/* Asset Type section */}
          <div className="mt-4 mb-1">
            <p className="px-3 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">
              Asset Type
            </p>
            {[
              { to: "/assets/white-paper", label: "White Paper" },
              { to: "/assets/webinar", label: "Webinar" },
              { to: "/assets/report", label: "Report" },
              { to: "/assets/ebook", label: "EBook" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                onClick={() => setSidebarOpen(false)}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "text-primary bg-primary/8 font-semibold"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Theme & CTA bottom area */}
          <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700/60 flex flex-col gap-3">
            <div className="flex items-center justify-between px-3">
              <span className="text-sm text-gray-600 dark:text-gray-400">Appearance</span>
              {theme && setTheme && (
                <ThemeToggleBtn theme={theme} setTheme={setTheme} />
              )}
            </div>
            {isAuth ? (
              <button
                onClick={handleLogout}
                className="btn btn-primary btn-md w-full"
              >
                Logout
              </button>
            ) : (
              <Link
                onClick={() => setSidebarOpen(false)}
                to="/login"
                className="btn btn-primary btn-md w-full text-center"
              >
                Log In
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Right Side Controls */}
      <div className="flex items-center gap-3">
        {/* Navigation Links (Hidden on Mobile) */}
        <nav className={`hidden lg:flex items-center gap-7 text-sm font-medium ${navTextClass}`}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${navHoverClass} transition-colors ${isActive ? navActiveClass : ""}`
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/explore"
            className={({ isActive }) =>
              `${navHoverClass} transition-colors ${isActive ? navActiveClass : ""}`
            }
          >
            Resources
          </NavLink>
          {isAuth && (
            <NavLink
              to="/add-blog"
              className={({ isActive }) =>
                `${navHoverClass} transition-colors ${isActive ? navActiveClass : ""}`
              }
            >
              Add Resources
            </NavLink>
          )}
          {isAuth && (
            <NavLink
              to="/viewer-inbox"
              className={({ isActive }) =>
                `${navHoverClass} transition-colors ${isActive ? navActiveClass : ""}`
              }
            >
              Viewer Inbox
            </NavLink>
          )}
          {/* Asset Type dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              if (leaveTimerRef.current) {
                clearTimeout(leaveTimerRef.current);
                leaveTimerRef.current = null;
              }
              setAssetOpen(true);
            }}
            onMouseLeave={() => {
              leaveTimerRef.current = setTimeout(() => {
                setAssetOpen(false);
                leaveTimerRef.current = null;
              }, 150);
            }}
          >
            <button className={`flex items-center gap-1.5 transition-colors focus-ring ${navHoverClass}`}>
              Asset Type
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-3.5 w-3.5 transition-transform duration-200 ${assetOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`${assetOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"} absolute right-0 mt-3 w-44 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200/80 dark:border-gray-700/60 z-50 transition-all duration-150 overflow-hidden`}
              onMouseEnter={() => {
                if (leaveTimerRef.current) {
                  clearTimeout(leaveTimerRef.current);
                  leaveTimerRef.current = null;
                }
                setAssetOpen(true);
              }}
              onMouseLeave={() => {
                leaveTimerRef.current = setTimeout(() => {
                  setAssetOpen(false);
                  leaveTimerRef.current = null;
                }, 150);
              }}
            >
              {[
                { to: "/assets/white-paper", label: "White Paper" },
                { to: "/assets/webinar", label: "Webinar" },
                { to: "/assets/report", label: "Report" },
                { to: "/assets/ebook", label: "EBook" },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setAssetOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "text-primary bg-primary/8 font-semibold"
                        : "text-gray-700 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700/60"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        {/* Theme Toggle (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center">
          {theme && setTheme && (
            <ThemeToggleBtn theme={theme} setTheme={setTheme} />
          )}
        </div>

        {/* Auth Buttons (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center">
          {isAuth ? (
            <button
              onClick={handleLogout}
              className={authButtonClass}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className={authButtonClass}
            >
              Log In
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="inline-flex items-center justify-center rounded-full p-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors lg:hidden"
          aria-label="Open menu"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-nav-drawer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

      </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;
