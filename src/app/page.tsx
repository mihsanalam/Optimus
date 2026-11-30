"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import WorkflowSteps from "@/components/sections/WorkflowSteps";
import PressBand from "@/components/sections/PressBand";
import AppIntegrations from "@/components/sections/AppIntegrations";
import InteractiveDemo from "@/components/sections/InteractiveDemo";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <WorkflowSteps />
        <PressBand />
        <AppIntegrations />
        <InteractiveDemo />
      </main>
      <Footer />
    </div>
  );
}
