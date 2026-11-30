"use client";

import React from "react";
import {
  Mail,
  MessageCircle,
  MessageSquare,
  Link2,
  Briefcase,
  Calendar,
  ArrowUpRight,
} from "lucide-react";

const integrations = [
  {
    id: "gmail",
    name: "Gmail Indexer",
    icon: <Mail className="h-5 w-5" />,
    description:
      "Scans mail headers and newsletters, extracts critical tasks, drafts standard replies, and flags threads that need you.",
    accent: "var(--pink)",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Linker",
    icon: <MessageCircle className="h-5 w-5" />,
    description:
      "Transcribes voice memos in the background and turns family, client and team chats into actionable bullet points.",
    accent: "var(--lime)",
  },
  {
    id: "slack",
    name: "Slack Sync",
    icon: <MessageSquare className="h-5 w-5" />,
    description:
      "Aggregates mentions across workspaces, sorts threads by priority, and surfaces urgent blockages first.",
    accent: "var(--primary)",
  },
  {
    id: "telegram",
    name: "Telegram Bridge",
    icon: <Link2 className="h-5 w-5" />,
    description:
      "Extracts key topics from busy channels and communities, compiling a clean daily digest you can skim.",
    accent: "var(--arcblue)",
  },
  {
    id: "linkedin",
    name: "LinkedIn Connector",
    icon: <Briefcase className="h-5 w-5" />,
    description:
      "Scans connection requests and inbox messages, then recommends personalized, high-converting outreach replies.",
    accent: "var(--salmon)",
  },
  {
    id: "outlook",
    name: "Outlook Calendar",
    icon: <Calendar className="h-5 w-5" />,
    description:
      "Syncs deadlines with your calendar and blocks focus time automatically so the important work actually happens.",
    accent: "var(--lav)",
  },
];

export default function AppIntegrations() {
  return (
    <section id="integrations" className="relative bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow mb-5 block text-ink-muted">
              Connected workspaces
            </span>
            <h2 className="display-xl">
              Your whole stack,
              <br />
              <span className="serif-accent text-primary">one</span> brief.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="chip chip-surface">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              6 integrations live
            </span>
            <span className="chip chip-surface">More shipping weekly</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((app, i) => (
            <article
              key={app.id}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink"
            >
              <span
                className="absolute left-0 top-0 h-1 w-full opacity-70"
                style={{ background: app.accent }}
              />
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-line"
                  style={{
                    background:
                      "color-mix(in srgb, " + app.accent + " 14%, transparent)",
                  }}
                >
                  {app.icon}
                </span>
                <span className="font-mono text-[10px] font-bold text-ink-muted">
                  0{i + 1}
                </span>
              </div>
              <h3 className="display-md">{app.name}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {app.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-bold text-ink opacity-0 transition-all group-hover:opacity-100">
                Connect channel
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
