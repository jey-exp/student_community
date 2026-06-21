import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";

import Home            from "./pages/Home/Home";
import Events          from "./pages/Events/Events";
import Notes           from "./pages/Notes/Notes";
import Login           from "./pages/Login/Login";
import Signin          from "./pages/Signin/Signin";
import SelectCommunity from "./pages/Select_community/Select_community";
import SearchResults   from "./pages/Search/SearchResults";

/* ─── Route guards ───────────────────────────────────────────────────────────
   ProtectedRoute  → requires isAuthenticated; redirects to /login otherwise.
   OnboardingRoute → requires isAuthenticated but NOT isOnboarded.
   AppRoute        → requires both; redirects to /selectcommunity if not onboarded.
*/

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function OnboardingRoute({ children }) {
  const { isAuthenticated, isOnboarded } = useApp();  
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isOnboarded)      return <Navigate to="/"     replace />;
  return children;
}

function AppRoute({ children }) {
  const { isAuthenticated, isOnboarded } = useApp();
  if (!isAuthenticated) return <Navigate to="/login"           replace />;
  if (!isOnboarded)     return <Navigate to="/selectcommunity" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* ── Public auth routes ─────────────────── */}
      <Route path="/login"  element={<Login />} />
      <Route path="/signin" element={<Signin />} />

      {/* ── Onboarding (auth required, not yet onboarded) */}
      <Route
        path="/selectcommunity"
        element={
          <OnboardingRoute>
            <SelectCommunity />
          </OnboardingRoute>
        }
      />

      {/* ── Protected app routes ───────────────── */}
      <Route path="/"       element={<AppRoute><Home          /></AppRoute>} />
      <Route path="/events" element={<AppRoute><Events        /></AppRoute>} />
      <Route path="/notes"  element={<AppRoute><Notes         /></AppRoute>} />
      <Route path="/search" element={<AppRoute><SearchResults /></AppRoute>} />

      {/* ── Fallback ───────────────────────────── */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}
