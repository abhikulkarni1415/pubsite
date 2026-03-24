import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onContactClick }) => {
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

  const navTextClass = isHero ? "text-slate-200" : "text-gray-700 dark:text-white";
  const navHoverClass = isHero ? "hover:text-white" : "hover:text-primary";
  const navActiveClass = isHero ? "text-blue-300" : "text-primary";
  const authButtonClass = isHero
    ? "px-4 py-2 rounded-full font-semibold bg-primary/90 text-white hover:bg-primary transition shadow-lg shadow-black/20 border border-white/10"
    : "btn btn-primary btn-md";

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
          <Link to="/" className="flex items-center">
            <img src={assets.LeadWisdomLogo} alt="LeadWisdom Solutions" className="h-10" />
          </Link>

      {/* Mobile Overlay */}
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 sm:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-screen w-72 z-50 transform transition-transform duration-300 sm:hidden
  ${sidebarOpen ? "translate-x-0" : "translate-x-full"}
  bg-white dark:bg-gray-900 shadow-2xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <img src={assets.LeadWisdomLogo} alt="logo" className="w-28" />
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-900 dark:text-white"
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
        <div className="mt-8 ml-2 flex flex-col gap-6 px-6 text-gray-800 dark:text-gray-100 text-base font-medium">
          <NavLink
            onClick={() => setSidebarOpen(false)}
            to="/"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? "text-primary" : ""}`
            }
            end
          >
            Home
          </NavLink>
          <NavLink
            onClick={() => setSidebarOpen(false)}
            to="/explore"
            className={({ isActive }) =>
              `hover:text-primary ${isActive ? "text-primary" : ""}`
            }
          >
            Resources
          </NavLink>
          {isAuth && (
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/add-blog"
              className={({ isActive }) =>
                `hover:text-primary ${isActive ? "text-primary" : ""}`
              }
            >
              Add Resources
            </NavLink>
          )}

          {/* Asset Type links for mobile drawer */}
          <div className="flex flex-col ml-1 mt-2">
            <div className="text-sm font-medium mb-1">Asset Type</div>
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/assets/white-paper"
              className={({ isActive }) =>
                `hover:text-primary ${isActive ? "text-primary" : ""}`
              }
            >
              White Paper
            </NavLink>
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/assets/webinar"
              className={({ isActive }) =>
                `hover:text-primary ${isActive ? "text-primary" : ""}`
              }
            >
              Webinar
            </NavLink>
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/assets/report"
              className={({ isActive }) =>
                `hover:text-primary ${isActive ? "text-primary" : ""}`
              }
            >
              Report
            </NavLink>
            <NavLink
              onClick={() => setSidebarOpen(false)}
              to="/assets/ebook"
              className={({ isActive }) =>
                `hover:text-primary ${isActive ? "text-primary" : ""}`
              }
            >
              EBook
            </NavLink>
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-col gap-3">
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
      <div className="flex items-center gap-4">
        {/* Navigation Links (Hidden on Mobile) */}
        <div className={`hidden lg:flex items-center gap-8 text-sm font-medium ${navTextClass}`}>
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
            <button className={`flex items-center gap-1 transition-colors ${navHoverClass}`}>
              Asset Type
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`${assetOpen ? 'block' : 'hidden'} absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50`}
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
              <NavLink
                to="/assets/white-paper"
                className={({ isActive }) =>
                  `block px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 first:rounded-t-lg ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-700 dark:text-gray-100"
                  }`
                }
              >
                White Paper
              </NavLink>
              <NavLink
                to="/assets/webinar"
                className={({ isActive }) =>
                  `block px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-700 dark:text-gray-100"
                  }`
                }
              >
                Webinar
              </NavLink>
              <NavLink
                to="/assets/report"
                className={({ isActive }) =>
                  `block px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-700 dark:text-gray-100"
                  }`
                }
              >
                Report
              </NavLink>
              <NavLink
                to="/assets/ebook"
                className={({ isActive }) =>
                  `block px-4 py-2.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 last:rounded-b-lg ${
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-700 dark:text-gray-100"
                  }`
                }
              >
                EBook
              </NavLink>
            </div>
          </div>
        </div>

        {/* Auth Buttons (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center gap-3">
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
      </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;
