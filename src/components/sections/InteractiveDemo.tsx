"use client";

import React, { useState } from "react";
import { Sparkles, Power, RefreshCw, CheckCircle, Clock, ArrowRight, Mail, MessageCircle, MessageSquare, Briefcase, Calendar, Link2 } from "lucide-react";

interface DemoApp {
  id: string;
  name: string;
  icon: React.ReactNode;
  isConnected: boolean;
  sampleData: {
    label: string;
    rawText: string;
    summary: string;
    reminders: string[];
  };
}

export default function InteractiveDemo() {
  const [apps, setApps] = useState<DemoApp[]>([
    {
      id: "gmail",
      name: "Gmail",
      icon: <Mail className="h-5 w-5" />,
      isConnected: true,
      sampleData: {
        label: "Inbox: Client Project Scopes",
        rawText: "From: Sarah Miller <sarah@millermedia.com>\nSubject: Project specifications for redesign\nHey! Just wanted to follow up on the website redesign spec. We need the final feedback on the figma wireframes by Friday 3 PM so we can start coding.",
        summary: "Sarah Miller is requesting design feedback for the website redesign project.",
        reminders: ["Submit final feedback on Figma wireframes (Deadline: Friday 3:00 PM)"],
      },
    },
    {
      id: "whatsapp",
      name: "WhatsApp",
      icon: <MessageCircle className="h-5 w-5" />,
      isConnected: false,
      sampleData: {
        label: "Group Chat: Dev & Launch Sprint",
        rawText: "Mihsan Alam: 'Hey team, I've pushed the main Next.js layout. Please review it.'\nJohn (QA): 'Looks great on desktop, but need to check mobile hamburger menu bug.'",
        summary: "Mihsan pushed the Next.js core layout. John is debugging the mobile hamburger menu tonight.",
        reminders: ["Inspect John's mobile hamburger menu fix on staging"],
      },
    },
    {
      id: "slack",
      name: "Slack",
      icon: <MessageSquare className="h-5 w-5" />,
      isConnected: true,
      sampleData: {
        label: "Mentions: #optimus-alerts",
        rawText: "system-bot: Alert! DB migration failed for workspace token table.\nLead Architect: 'I'll look into it around noon, let know if anyone else finds the root cause.'",
        summary: "A database migration failed for the workspace OAuth token table.",
        reminders: ["Check database migration logs for token table errors"],
      },
    },
    {
      id: "telegram",
      name: "Telegram",
      icon: <Link2 className="h-5 w-5" />,
      isConnected: false,
      sampleData: {
        label: "Inbox: Freelance Requests",
        rawText: "David K: 'Hey! Are you open to a new SaaS build next month? Need a fast developer for a stripe integration app.'",
        summary: "David K is inquiring about developer availability for a SaaS integration app.",
        reminders: ["Reply to David K regarding freelance rates and availability"],
      },
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      icon: <Briefcase className="h-5 w-5" />,
      isConnected: false,
      sampleData: {
        label: "Inbox: Partnership Invites",
        rawText: "Elena Rostova: 'Hi Mihsan! We are hosting a technical roundtable panel next Tuesday at 6 PM. We would love to have you as a guest speaker.'",
        summary: "Elena Rostova invited Mihsan to guest speak about AI agent coding at a technical panel next Tuesday.",
        reminders: ["Respond to Elena Rostova regarding the speaker invite"],
      },
    },
    {
      id: "outlook",
      name: "Outlook",
      icon: <Calendar className="h-5 w-5" />,
      isConnected: false,
      sampleData: {
        label: "Inbox: Client Invoices",
        rawText: "From: accounting@acme.corp\nSubject: Invoice #2035 past due\nDear Contractor, payment for Invoice #2035 of $2,500 is now past due. Please clear the pending balance by Monday June 18.",
        summary: "Accounting at Acme Corp sent a past-due notice for Invoice #2035 ($2,500).",
        reminders: ["Submit payment/reconcile invoice #2035 (Deadline: Monday, June 18)"],
      },
    },
  ]);

  const [activeAppId, setActiveAppId] = useState("gmail");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedResult, setProcessedResult] = useState<{ summary: string; reminders: string[] } | null>(null);

  const toggleConnection = (id: string) => {
    setApps((prev) => prev.map((app) => (app.id === id ? { ...app, isConnected: !app.isConnected } : app)));
    setProcessedResult(null);
  };

  const activeApp = apps.find((app) => app.id === activeAppId) || apps[0];

  const handleProcess = () => {
    if (!activeApp.isConnected) return;
    setIsProcessing(true);
    setProcessedResult(null);
    setTimeout(() => {
      setProcessedResult({ summary: activeApp.sampleData.summary, reminders: activeApp.sampleData.reminders });
      setIsProcessing(false);
    }, 1000);
  };

  return (
    <section id="demo" className="bg-canvas py-[56px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="eyebrow inline-block mb-6 px-3 py-1">
            Interactive Playground
          </span>
          <h2 className="display-md mb-4">
            See the AI Agent in Action
          </h2>
          <p className="body-lg">
            Connect applications, feed in raw notification feeds, and watch Optimus instantly synthesize summaries and schedule tasks.
          </p>
        </div>

        <div className="surface-card space-y-6 card-hover data-interactive">
          <div className="space-y-4">
            <span className="eyebrow block mb-3 px-3 py-1">
              Step 1: Toggle App Authentication
            </span>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
              {apps.map((app) => (
                <div key={app.id} className="surface-card p-4 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg mx-auto text-ink">
                    {app.icon}
                  </div>
                  <span className="mb-3 text-xs font-bold text-ink">{app.name}</span>
                  <button
                    onClick={() => toggleConnection(app.id)}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-sm border border-ink px-2.5 py-1.5 text-[10px] font-bold ${app.isConnected ? "bg-ink text-canvas" : "bg-canvas text-ink"} data-interactive`}
                  >
                    <Power className="h-2.5 w-2.5" />
                    {app.isConnected ? "Active" : "Connect"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="eyebrow block mb-3 px-3 py-1">
                Step 2: Choose Active Feed
              </span>
              <div className="flex flex-wrap gap-2">
                {apps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => {
                      setActiveAppId(app.id);
                      setProcessedResult(null);
                    }}
                    className={`rounded-md border border-ink px-4 py-2 text-xs font-semibold ${app.id === activeAppId ? "bg-ink text-canvas" : "bg-canvas text-ink hover:text-ink"} data-interactive`}
                  >
                    {app.name}
                  </button>
                ))}
              </div>
              <div className="surface-card p-5 mt-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">{activeApp.sampleData.label}</span>
                  <span className={`rounded-full border border-ink px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] ${activeApp.isConnected ? "bg-ink text-canvas" : "bg-canvas text-ink"}`}>
                    {activeApp.isConnected ? "Auth Enabled" : "Auth Required"}
                  </span>
                </div>
                <div className="min-h-37.5 whitespace-pre-line rounded-lg border border-ink bg-canvas p-4 font-mono text-xs leading-6 text-ink-muted">
                  {activeApp.sampleData.rawText}
                </div>
                <button
                  onClick={handleProcess}
                  disabled={isProcessing || !activeApp.isConnected}
                  className={`mt-5 w-full btn-primary ${!activeApp.isConnected ? "opacity-50 cursor-not-allowed" : ""} data-interactive`}
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Optimus AI Summarizing...
                    </>
                  ) : !activeApp.isConnected ? (
                    "Authorize App Connection Above"
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Run AI Summarizer & Reminder
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative min-h-[300px] overflow-hidden rounded-lg border border-ink bg-canvas p-5">
                {isProcessing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-canvas/[0.85]">
                    <RefreshCw className="h-8 w-8 animate-spin text-ink" />
                    <span className="text-xs font-medium text-ink-muted">Extracting action items...</span>
                  </div>
                )}
                {!processedResult && !isProcessing && (
                  <div className="flex h-full min-h-[200px] flex-col items-center justify-center text-center text-ink-muted">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-ink bg-canvas text-ink">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-ink">Output Stream Empty</p>
                    <p className="mt-1 max-w-xs text-xs text-ink-muted">
                      Select an active connected app and click "Run AI Summarizer" to view processed logs.
                    </p>
                  </div>
                )}
                {processedResult && !isProcessing && (
                  <div className="relative z-10 space-y-5 animate-reveal">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">AI Summary</span>
                      <p className="rounded-lg border border-ink bg-canvas p-4 text-sm leading-6 text-ink">
                        {processedResult.summary}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted">Smart Reminders & Schedules</span>
                      <div className="space-y-2.5">
                        {processedResult.reminders.map((reminder, index) => (
                          <div key={index} className="flex items-start gap-3 rounded-lg border border-ink bg-canvas p-3">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                            <p className="text-xs leading-5 text-ink-muted">{reminder}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {processedResult && !isProcessing && (
                  <div className="mt-6 flex items-center justify-between border-t border-ink pt-4 text-xs text-ink-muted">
                    <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em]">
                      <CheckCircle className="h-3.5 w-3.5 text-ink" />
                      Processed by Optimus Agent
                    </span>
                    <a href="#features" className="font-semibold text-ink hover:text-primary data-interactive">
                      See developer API
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
