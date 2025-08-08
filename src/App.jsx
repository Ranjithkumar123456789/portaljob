import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import PostJobPage from "./pages/PostJobPage";
import ApplyJobPage from "./pages/ApplyJobPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App(){
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/apply/:id" element={
          <ProtectedRoute><ApplyJobPage /></ProtectedRoute>
        } />
        <Route path="/post-job" element={
          <ProtectedRoute><PostJobPage /></ProtectedRoute>
        } />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<div className="container"><p>Page not found</p></div>} />
      </Routes>
      <footer className="footer">© {new Date().getFullYear()} JobPortal - Demo app</footer>
    </>
  );
}
