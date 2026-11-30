"use client";

import React from "react";
import {
  ArrowRight,
  Play,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
  Briefcase,
  Calendar,
  CheckCircle2,
  Sparkles,
  Clock,
  Zap,
} from "lucide-react";
import Link from "next/link";

const marqueeApps = [
  { name: "Gmail", icon: <Mail className="h-4 w-4" /> },
  { name: "WhatsApp", icon: <MessageCircle className="h-4 w-4" /> },
  { name: "Slack", icon: <MessageSquare className="h-4 w-4" /> },
  { name: "Telegram", icon: <Send className="h-4 w-4" /> },
  { name: "LinkedIn", icon: <Briefcase className="h-4 w-4" /> },
  { name: "Outlook", icon: <Calendar className="h-4 w-4" /> },
  { name: "Notion", icon: <Sparkles className="h-4 w-4" /> },
  { name: "Calendar", icon: <Clock className="h-4 w-4" /> },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas">
      <div className="pointer-events-none absolute inset-0 gradient-orbs" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-6">
            <div className="animate-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="eyebrow text-[10px]">The AI operating system</span>
            </div>

            <h1 className="display-hero animate-reveal-delay-1">
              Unify your apps.
              <br />
              Let AI <span className="serif-accent text-primary">orchestrate</span>
              <br />
              your day.
            </h1>

            <p className="body-lg animate-reveal-delay-2 mt-7 max-w-xl">
              Optimus connects Gmail, WhatsApp, Slack, Telegram, LinkedIn and
              Outlook into one shared brain. Get automated chat digests,
              context-aware reminders, and a daily brief written for you.
            </p>

            <div className="animate-reveal-delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/sign-up" className="btn-primary">
                Connect your apps
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#demo" className="btn-secondary">
                <Play className="h-4 w-4" />
                See it in action
              </a>
            </div>

            <div className="animate-reveal-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-arcblue" />
                No credit card
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-arcblue" />
                6 channels out of the box
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-arcblue" />
                OAuth encrypted
              </span>
            </div>
          </div>

          {/* Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[560px]">
              {/* glow */}
              <div className="absolute -inset-8 rounded-[48px] bg-primary/10 blur-3xl" />

              {/* main window */}
              <div className="relative rotate-[-2deg] rounded-[26px] border border-line bg-surface shadow-[0_40px_80px_-40px_rgba(10,10,10,0.45)] animate-float">
                <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-pink" />
                    <span className="h-2.5 w-2.5 rounded-full bg-salmon" />
                    <span className="h-2.5 w-2.5 rounded-full bg-lime" />
                  </div>
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                    Morning Brief · 08:00
                  </span>
                </div>

                <div className="p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="eyebrow text-[9px] text-ink-muted">Good morning</p>
                      <h3 className="display-md mt-1">Your day, decoded.</h3>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                      <Sparkles className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { c: "var(--pink)", t: "Sarah needs design feedback", m: "Gmail · due 3 PM" },
                      { c: "var(--primary)", t: "DB migration failed in #alerts", m: "Slack · high priority" },
                      { c: "var(--arcblue)", t: "Reply to David about the SaaS build", m: "Telegram · follow-up" },
                    ].map((row) => (
                      <div
                        key={row.t}
                        className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-3 py-2.5"
                      >
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ background: row.c }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-bold">{row.t}</p>
                          <p className="text-[9px] text-ink-muted">{row.m}</p>
                        </div>
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8px] text-ink-muted">
                          synced
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl bg-ink px-3.5 py-3 text-canvas">
                    <span className="flex items-center gap-2 text-[10px] font-bold">
                      <Zap className="h-3.5 w-3.5 text-lime" />
                      3 actions drafted for you
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>

              {/* floating app chips */}
              <div className="absolute -left-20 top-24 hidden animate-float rounded-2xl border border-line bg-surface p-3 shadow-lg sm:block [animation-delay:-2s]">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-canvas text-ink">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[10px] font-bold">Gmail</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                </div>
              </div>

              <div className="absolute -right-12 top-24 hidden animate-float rounded-2xl border border-line bg-surface p-3 shadow-lg sm:block [animation-delay:-4s]">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-canvas text-ink">
                    <MessageSquare className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[10px] font-bold">Slack</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                </div>
              </div>

              <div className="absolute -bottom-6 right-6 hidden animate-float rounded-2xl border border-line bg-primary p-3 text-white shadow-lg sm:block [animation-delay:-1s]">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  <span className="text-[10px] font-bold">3 follow-ups due</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* marquee */}
        <div className="relative mt-16 lg:mt-24">
          <div className="mb-5 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-line" />
            <span className="eyebrow text-[10px] text-ink-muted">
              Plugs into the tools you already live in
            </span>
            <span className="h-px w-8 bg-line" />
          </div>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
            <div className="marquee gap-3">
              {[...marqueeApps, ...marqueeApps].map((app, i) => (
                <div
                  key={i}
                  className="flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5"
                >
                  <span className="text-ink">{app.icon}</span>
                  <span className="text-xs font-bold text-ink">{app.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
