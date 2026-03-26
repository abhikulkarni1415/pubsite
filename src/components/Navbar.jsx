import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ onContactClick, theme, setTheme }) => {
  const [assetOpen, setAssetOpen] = useState(false);
  const [isHero, setIsHero] = useState(false);
  const leaveTimerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuth, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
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

  useEffect(() => {
    return () => {
      if (leaveTimerRef.current) {
        clearTimeout(leaveTimerRef.current);
      }
    };
  }, []);

  const navTextClass = isHero ? "text-slate-200" : "text-gray-700 dark:text-gray-100";
  const navHoverClass = isHero ? "hover:text-white" : "hover:text-primary";
  const navActiveClass = isHero ? "text-blue-300 nav-active-dot" : "text-primary nav-active-dot";
  const authButtonClass = isHero
    ? "px-4 py-2 rounded-full text-sm font-semibold bg-primary/90 text-white hover:bg-primary transition shadow-lg shadow-black/20 border border-white/10"
    : "btn btn-primary btn-sm";

  const assetLinks = [
    { to: "/assets/white-paper", label: "White Paper" },
    { to: "/assets/webinar", label: "Webinar" },
    { to: "/assets/report", label: "Report" },
    { to: "/assets/ebook", label: "EBook" },
  ];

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
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 min-h-18">
          <Link to="/" className="flex items-center flex-shrink-0 min-w-0">
            <img
              src={assets.LeadWisdomLogo}
              alt="B2BReports"
              className="max-h-11 w-auto max-w-[150px] object-contain sm:max-w-[220px]"
            />
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4">
            <nav className={`flex flex-wrap items-center gap-4 sm:gap-7 text-xs sm:text-sm font-medium ${navTextClass}`}>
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
                  {assetLinks.map(({ to, label }) => (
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

            <div className="flex items-center">
              {isAuth ? (
                <button onClick={handleLogout} className={authButtonClass}>
                  Logout
                </button>
              ) : (
                <Link to="/login" className={authButtonClass}>
                  Log In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;