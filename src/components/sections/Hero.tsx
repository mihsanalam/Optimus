"use client";

import React from "react";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-canvas py-[56px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <span className="eyebrow inline-block mb-6 px-3 py-1">
            Introducing Optimus
          </span>
          <h1 className="hero-heading mb-6">
            Unify Your Apps.<br />
            Let AI Orchestrate Your Day.
          </h1>
          <p className="body-lg mb-10 max-w-xl">
            Securely connect Gmail, WhatsApp, Slack, Telegram, LinkedIn, and
            Outlook. Get automated chat digests, context-aware reminders, and
            synchronized daily briefs crafted by artificial intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#demo" className="btn-primary data-interactive">
              Connect Your Apps
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <Link href="#features" className="btn-secondary data-interactive">
              <Play className="mr-2 h-4 w-4" />
              How It Works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
