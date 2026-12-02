import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import useLenis from "./hooks/useLenis.js";
import AnimatedMesh from "./components/AnimatedMesh.jsx";
import Preloader from "./components/Preloader.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";

const About = lazy(() => import("./sections/About.jsx"));
const TechStack = lazy(() => import("./sections/TechStack.jsx"));
const Projects = lazy(() => import("./sections/Projects.jsx"));
const Timeline = lazy(() => import("./sections/Timeline.jsx"));
const Blog = lazy(() => import("./sections/Blog.jsx"));
const Certificates = lazy(() => import("./sections/Certificates.jsx"));
const Contact = lazy(() => import("./sections/Contact.jsx"));
const BlogPost = lazy(() => import("./pages/BlogPost.jsx"));

function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <Suspense fallback={null}>
        <About />
        <TechStack />
        <Projects />
        <Timeline />
        <Blog />
        <Certificates />
        <Contact />
      </Suspense>
    </main>
  );
}

export default function App() {
  const location = useLocation();
  useLenis();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <AnimatedMesh />
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/blog/:slug"
            element={
              <Suspense fallback={<div className="wrap" style={{ padding: "80px 0" }}>Loading article…</div>}>
                <BlogPost />
              </Suspense>
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
}
