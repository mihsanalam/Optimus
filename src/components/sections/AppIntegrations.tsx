"use client";

import React from "react";
import { Mail, MessageCircle, MessageSquare, Link2, Briefcase, Calendar } from "lucide-react";

const integrations = [
  {
    id: "gmail",
    name: "Gmail Indexer",
    icon: <Mail className="h-5 w-5" />,
    description: "Scans incoming mail headers and newsletters. Extracts critical tasks, drafts standard auto-replies, and flags threads requiring manual input.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Linker",
    icon: <MessageCircle className="h-5 w-5" />,
    description: "Transcribes WhatsApp voice memos in the background. Creates brief, actionable bullet points from family, client, or team chat groups.",
  },
  {
    id: "slack",
    name: "Slack Webhook",
    icon: <MessageSquare className="h-5 w-5" />,
    description: "Aggregates mentions across multiple Slack workspaces. Sorts threads by priority, ensuring you answer urgent blockages first.",
  },
  {
    id: "telegram",
    name: "Telegram Bridge",
    icon: <Link2 className="h-5 w-5" />,
    description: "Extracts key topics from busy Telegram channels and cryptomarkets/startup communities, compiling a daily PDF digest.",
  },
  {
    id: "linkedin",
    name: "LinkedIn Connector",
    icon: <Briefcase className="h-5 w-5" />,
    description: "Scans connection requests and inbox messages. Recommends customized, high-converting outreach replies based on user background.",
  },
  {
    id: "outlook",
    name: "Outlook Sync",
    icon: <Calendar className="h-5 w-5" />,
    description: "Synchronizes task deadlines with Outlook Calendar schedules. Book block times dynamically to ensure focused workspace sessions.",
  },
];

export default function AppIntegrations() {
  return (
    <section id="integrations" className="bg-canvas py-[56px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="eyebrow inline-block mb-6 px-3 py-1">
            Connected Workspaces
          </span>
          <h2 className="display-md mb-4">
            Supported Communications Ecosystem
          </h2>
          <p className="body-lg">
            Optimus bridges your communication channels into structured workspace briefings.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {integrations.map((app) => (
            <div key={app.id} className="surface-card card-hover data-interactive">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg text-ink mb-4">
                {app.icon}
              </div>
              <h4 className="font-sans font-bold text-lg text-ink mb-3">{app.name}</h4>
              <p className="body-lg">
                {app.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
