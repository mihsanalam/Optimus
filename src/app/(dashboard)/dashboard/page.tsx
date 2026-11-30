"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useDashboardContext } from "@/context/DashboardContext";
import {
  RefreshCw,
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileText,
  Check,
  Link2,
  Star,
  Loader2,
  Sparkles,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    briefingData,
    briefingLoading,
    refreshBriefing,
    connectedApps,
    getAppLabel,
    getAppIcon,
  } = useDashboardContext();
  const router = useRouter();
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  const stats = [
    {
      label: "Important",
      value: briefingData?.stats?.importantCount ?? 2,
      note: "1 high priority",
      icon: <AlertCircle className="w-5 h-5" />,
      color: "var(--pink)",
      href: "/briefing",
      loading: briefingLoading,
    },
    {
      label: "Schedule",
      value: 3,
      note: "1 event today",
      icon: <Calendar className="w-5 h-5" />,
      color: "var(--primary)",
      href: "/workspace",
      loading: false,
    },
    {
      label: "Follow-ups",
      value: briefingData?.stats?.followUpsCount ?? 1,
      note: "1 due today",
      icon: <CheckCircle2 className="w-5 h-5" />,
      color: "var(--arcblue)",
      href: "/briefing",
      loading: briefingLoading,
    },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface">
        <div className="absolute inset-0 gradient-orbs opacity-80 pointer-events-none" />
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-line/60 pointer-events-none" />
        <div className="absolute right-10 top-10 h-24 w-24 rounded-full bg-lime/40 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="chip chip-canvas">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-blink" />
                {today || "Today"}
              </span>
              <span className="eyebrow text-ink-muted">Operator Console</span>
            </div>
            <h1 className="display-xl">
              Welcome back,{" "}
              <span className="serif-accent text-primary">
                {user?.profile?.name || user?.email?.split("@")[0] || "Operator"}
              </span>
            </h1>
            <p className="body-lg mt-4 max-w-xl">
              Your automated intelligence briefing and priority agenda, compiled
              across every connected channel.
            </p>
          </div>
          <div className="flex flex-nowrap items-center gap-2.5">
            <button
              onClick={() => refreshBriefing()}
              disabled={briefingLoading}
              className="btn-secondary btn-sm disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${briefingLoading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              onClick={() => router.push("/briefing")}
              className="btn-primary btn-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              Full Briefing
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <button
            key={stat.label}
            onClick={() => router.push(stat.href)}
            className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-5 text-left transition-all hover:-translate-y-1 hover:border-ink"
          >
            <span
              className="absolute left-0 top-0 h-full w-1 opacity-80"
              style={{ background: stat.color }}
            />
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                  {stat.label}
                </span>
                <h3 className="mt-2 text-4xl font-extrabold tracking-tight leading-none">
                  {stat.loading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-ink-muted" />
                  ) : (
                    stat.value
                  )}
                </h3>
                <p
                  className="mt-2 text-[10px] font-bold"
                  style={{ color: stat.color }}
                >
                  {stat.note}
                </p>
              </div>
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border"
                style={{
                  color: stat.color,
                  borderColor: "var(--line)",
                  background: "color-mix(in srgb, " + stat.color + " 10%, transparent)",
                }}
              >
                {stat.icon}
              </div>
            </div>
            <span className="mt-4 flex items-center gap-1 text-[10px] font-semibold text-ink-muted opacity-0 transition-opacity group-hover:opacity-100">
              View details <ArrowUpRight className="w-3 h-3" />
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Today's Brief */}
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="text-primary">
                <FileText className="h-4 w-4" />
              </span>
              Today&apos;s Brief
            </h3>
            <button
              onClick={() => router.push("/briefing")}
              className="text-[10px] font-bold text-ink-muted hover:text-ink"
            >
              View all
            </button>
          </div>
          {briefingLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : !briefingData || briefingData.todayBrief.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Sparkles className="mb-2 h-5 w-5 text-ink-muted" />
              <p className="body-sm">No briefs generated.</p>
              <button
                onClick={() => router.push("/integrations")}
                className="mt-1 text-[10px] font-bold text-primary hover:text-primary-dark"
              >
                Connect apps to begin
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {briefingData.todayBrief.map((item: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-xl border border-transparent p-2 -mx-2 transition-colors hover:border-line hover:bg-canvas"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                    <div className="min-w-0">
                      <h4 className="truncate text-xs font-bold">
                        {getAppLabel(item.app)}:{" "}
                        {item.title || item.summary.split(".")[0]}
                      </h4>
                      <p className="mt-0.5 font-mono text-[9px] text-ink-muted">
                        {item.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted">
                    <Check className="h-3 w-3" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Connected Apps */}
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="text-arcblue">
                <Link2 className="h-4 w-4" />
              </span>
              Connected Apps
            </h3>
            <button
              onClick={() => router.push("/integrations")}
              className="text-[10px] font-bold text-ink-muted hover:text-ink"
            >
              Manage
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { id: "gmail", name: "Gmail" },
              { id: "whatsapp", name: "WhatsApp" },
              { id: "slack", name: "Slack" },
              { id: "outlook", name: "Outlook" },
            ].map((app) => {
              const isConnected = connectedApps[app.id];
              return (
                <button
                  key={app.id}
                  onClick={() => router.push("/integrations")}
                  className="group relative flex flex-col items-center justify-center rounded-xl border border-line bg-canvas p-4 text-center transition-all hover:border-ink hover:-translate-y-0.5"
                >
                  {isConnected && (
                    <div className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-lime">
                      <Check className="h-2.5 w-2.5 text-ink" />
                    </div>
                  )}
                  <div className="mb-2">
                    {app.id === "gmail" && (
                      <div className="rounded-lg bg-white p-2 shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="" className="h-5 w-5" />
                      </div>
                    )}
                    {app.id === "whatsapp" && (
                      <div className="rounded-lg bg-white p-2 shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" className="h-5 w-5" />
                      </div>
                    )}
                    {app.id === "slack" && (
                      <div className="rounded-lg bg-white p-2 shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" alt="" className="h-5 w-5" />
                      </div>
                    )}
                    {app.id === "outlook" && (
                      <div className="rounded-lg bg-white p-2 shadow-sm">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" alt="" className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  <span className="block w-full truncate text-[10px] font-bold text-ink">
                    {app.name}
                  </span>
                  <span
                    className={`mt-1 text-[8px] font-bold uppercase tracking-wider ${
                      isConnected ? "text-arcblue" : "text-ink-muted"
                    }`}
                  >
                    {isConnected ? "Connected" : "Offline"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority Items */}
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
              <span className="text-pink">
                <Star className="h-4 w-4" />
              </span>
              Priority Items
            </h3>
            <button
              onClick={() => router.push("/briefing")}
              className="text-[10px] font-bold text-ink-muted hover:text-ink"
            >
              View all
            </button>
          </div>

          {briefingLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
            </div>
          ) : !briefingData || briefingData.priorityItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Zap className="mb-2 h-5 w-5 text-ink-muted" />
              <p className="body-sm">No priority items detected.</p>
              <button
                onClick={() => router.push("/integrations")}
                className="mt-1 text-[10px] font-bold text-primary hover:text-primary-dark"
              >
                Connect apps to begin
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {briefingData.priorityItems.map((item: any, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas">
                    {item.app === "gmail" ? (
                      <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" alt="" className="h-4 w-4" />
                    ) : (
                      getAppIcon(item.app)
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1 pr-2">
                        <h4 className="truncate text-[11px] font-bold">
                          {item.title}
                        </h4>
                        <p className="mt-0.5 line-clamp-2 text-[9px] text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <div className="flex items-center gap-1.5">
                          <div
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.priority === "High" ||
                              item.priority === "Critical"
                                ? "bg-pink"
                                : "bg-primary"
                            }`}
                          />
                          <span className="whitespace-nowrap font-mono text-[8px] text-ink-muted">
                            {item.time}
                          </span>
                        </div>
                        <span className="text-[8px] font-bold text-ink-muted">
                          {getAppLabel(item.app)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick action strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { title: "Ask the AI Agent", desc: "Summarize, draft, and act.", href: "/ai-agent", color: "var(--primary)" },
          { title: "Open Workspace", desc: "Tasks, notes, and calendar.", href: "/workspace", color: "var(--pink)" },
          { title: "Tune Integrations", desc: "Connect another channel.", href: "/integrations", color: "var(--arcblue)" },
        ].map((action) => (
          <button
            key={action.title}
            onClick={() => router.push(action.href)}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-canvas p-4 text-left transition-all hover:border-ink hover:bg-surface"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-8 w-8 rounded-full"
                style={{ background: action.color }}
              />
              <div>
                <span className="block text-xs font-bold">{action.title}</span>
                <span className="block text-[10px] text-ink-muted">
                  {action.desc}
                </span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
          </button>
        ))}
      </div>
    </div>
  );
}
