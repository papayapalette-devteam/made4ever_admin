import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import Webinars from "./pages/Webinars";
import Pricing from "./pages/Pricing";
import AboutVision from "./pages/AboutVision";
import UserSignup from "./pages/UserSignup";
import ContactUs from "./pages/ContactUs";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/webinars" element={<Webinars />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<AboutVision />} />
          <Route path="/signup" element={<UserSignup />} />
          <Route path="/register" element={<UserSignup />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
