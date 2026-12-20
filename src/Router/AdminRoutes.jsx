import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router";
import ModernHome from "../Modern/ModernHome";

// Admin pages are loaded only when visited, so visitors download less JS.
const Login = lazy(() => import("../Admin/Login"));
const AdminLayout = lazy(() => import("../Admin/Layout"));
const Dashboard = lazy(() => import("../Admin/Dashboard"));
const Slides = lazy(() => import("../Admin/Slides"));
const Portfolio = lazy(() => import("../Admin/Portfolio"));
const Qualifications = lazy(() => import("../Admin/Qualifications"));
const Messages = lazy(() => import("../Admin/Messages"));
const Contact = lazy(() => import("../Admin/Contact"));
const SiteContent = lazy(() => import("../Admin/SiteContent"));

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  return token ? children : <Navigate to="/admin" />;
};

const AdminRoutes = () => {
  return (
    <Suspense fallback={<div className="pt-20 text-center">Loading...</div>}>
      <Routes>
        <Route path="/" element={<ModernHome />} />
        <Route path="/admin" element={<Login />} />
        <Route path="/admin/dashboard" element={<PrivateRoute><AdminLayout /></PrivateRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="site" element={<SiteContent />} />
          <Route path="slides" element={<Slides />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="qualifications" element={<Qualifications />} />
          <Route path="contact" element={<Contact />} />
          <Route path="messages" element={<Messages />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AdminRoutes;
