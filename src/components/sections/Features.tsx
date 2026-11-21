"use client";

import React from "react";
import { Layers, Sparkles, BellRing, MailCheck, ShieldCheck, Zap } from "lucide-react";

export default function Features() {
  const featuresList = [
    {
      icon: <Layers className="h-5 w-5" />,
      title: "Omni-App Connection",
      description: "Securely link Gmail, WhatsApp, Slack, Telegram, LinkedIn, and Outlook accounts to orchestrate all messages in one centralized database.",
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Contextual AI Summaries",
      description: "Convert cluttered Slack threads, massive chat backlogs, and multi-page email loops into succinct, readable summaries with bullet points.",
    },
    {
      icon: <BellRing className="h-5 w-5" />,
      title: "Predictive Reminders",
      description: "Our agent detects critical dates and commitments in your communications. It automatically logs them as reminders or schedules tasks for you.",
    },
    {
      icon: <MailCheck className="h-5 w-5" />,
      title: "Daily Morning Briefs",
      description: "Wake up to a synthesized overview of your schedules, urgent notifications, and upcoming deadlines, gathered across all connected platforms.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Secure Encryption Gateways",
      description: "Your session keys and credentials are safe. We use end-to-end OAuth protocols and AES-256 databases, meaning your private messages remain private.",
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Custom Workflows Automation",
      description: "Set up triggers like 'If client mentions billing on WhatsApp, notify my Slack channel and create an Outlook draft' in seconds.",
    },
  ];

  return (
    <section id="features" className="bg-canvas py-[56px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="eyebrow inline-block mb-6 px-3 py-1">
            Intelligent Features
          </span>
          <h2 className="display-md mb-4">
            How Optimus Elevates Your Workflow
          </h2>
          <p className="body-lg">
            Stop switching between tabs to check notifications. Let Optimus aggregate your channels, synthesize messages, and organize your schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuresList.map((feature, index) => (
            <div key={index} className="surface-card card-hover data-interactive">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg text-ink mb-5">
                {feature.icon}
              </div>
              <h4 className="display-md mb-3">
                {feature.title}
              </h4>
              <p className="body-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
