"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import PressBand from "@/components/sections/PressBand";
import AppIntegrations from "@/components/sections/AppIntegrations";
import InteractiveDemo from "@/components/sections/InteractiveDemo";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <PressBand />
      <AppIntegrations />
      <InteractiveDemo />
      <Footer />
    </div>
  );
}
