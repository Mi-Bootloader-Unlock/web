import About from "./components/About";
import Comparison from "./components/Comparison";
import { lazy, Suspense, useEffect } from "react";
import { startIconDots } from "./iconDots";
import { LazyMotion, domAnimation } from "./lib/motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import CookieBanner from "./components/CookieBanner";

// Below-the-fold — load on demand
const VideoDemo = lazy(() => import("./components/VideoDemo"));
const HowItWorks = lazy(() => import("./components/HowItWorks"));
const Features = lazy(() => import("./components/Features"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const FAQ = lazy(() => import("./components/FAQ"));
const CTA = lazy(() => import("./components/CTA"));
const Footer = lazy(() => import("./components/Footer"));

const Skeleton = ({ h = "h-96" }) => (
  <div className={`${h} w-full`} aria-hidden="true" />
);

export default function App() {
  // small icons break into dots and re-form by themselves (browser only)
  useEffect(() => startIconDots(), []);
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="min-h-screen w-full overflow-x-clip bg-mi-dark text-white antialiased selection:bg-mi-orange">
        <Navbar />
        <main>
          <Hero />
          <StatsBar />
          <Comparison />
          <Suspense fallback={<Skeleton />}>
            <VideoDemo />
            <Testimonials />
            <HowItWorks />
            <Features />
            <About />
            <FAQ />
            <CTA />
          </Suspense>
        </main>
        <Suspense fallback={<Skeleton h="h-64" />}>
          <Footer />
        </Suspense>
        <CookieBanner />
      </div>
    </LazyMotion>
  );
}
