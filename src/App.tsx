import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import AudienceBar from "./components/AudienceBar";
import Problem from "./components/Problem";
import System from "./components/System";
import Services from "./components/Services";
import Signature from "./components/Signature";
import Work from "./components/Work";
import CaseStudy from "./components/CaseStudy";
import Why from "./components/Why";
import Process from "./components/Process";
import Packages from "./components/Packages";
import CTA from "./components/CTA";
import EnquiryForm from "./components/EnquiryForm";
import WhatsAppFab from "./components/WhatsAppFab";
import CursorFollower from "./components/CursorFollower";
import Footer from "./components/Footer";

export default function App() {
  const [selectedPkg, setSelectedPkg] = useState("");

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink antialiased">
        <Nav />
        <main id="main">
          <Hero />
          <AudienceBar />
          <Problem />
          <System />
          <Services />
          <Signature />
          <Work />
          <CaseStudy />
          <Why />
          <Process />
          <Packages onSelect={setSelectedPkg} selected={selectedPkg} />
          <CTA />
          <EnquiryForm selectedPkg={selectedPkg} />
        </main>
        <Footer />
        <WhatsAppFab />
        <CursorFollower />
      </div>
    </MotionConfig>
  );
}
