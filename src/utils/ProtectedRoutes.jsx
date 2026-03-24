import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from '../context/AuthContext';

const ProtectedRoutes = ({ children }) => {
  const navigate = useNavigate();
  const { isAuth, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!isAuth) {
      navigate("/login");
    }
  }, [isAuth, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="inline-flex items-center gap-2 text-gray-600">
          <span className="inline-flex h-5 w-5 rounded-full border-2 border-gray-300 border-t-primary animate-spin" />
          <span className="text-sm">Loading...</span>
        </div>
      </div>
    );
  }
  return children;
};

export default ProtectedRoutes;
