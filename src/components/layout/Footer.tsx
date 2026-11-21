"use client";

import React from "react";
import { Github, Twitter, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-canvas py-[56px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5 lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Optimus Logo"
                className="h-8 w-8 rounded-md object-cover"
              />
              <span className="nav-link font-bold tracking-tight">
                Optimus
              </span>
            </div>
            <p className="body-lg max-w-sm">
              Your personal AI assistant orchestrating background syncs, smart
              summaries, and proactive reminders across Gmail, Slack, WhatsApp,
              and more.
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/mihsanalam/Optimus"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm p-2 text-ink hover:text-primary data-interactive"
              >
                <Github className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-sm p-2 text-ink hover:text-primary data-interactive">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-sm p-2 text-ink hover:text-primary data-interactive">
                <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-muted">
              Product
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#features" className="text-sm text-ink-muted hover:text-ink data-interactive">
                  Core Features
                </a>
              </li>
              <li>
                <Link href="/integrations" className="text-sm text-ink-muted hover:text-ink data-interactive">
                  App Directory
                </Link>
              </li>
              <li>
                <a href="#demo" className="text-sm text-ink-muted hover:text-ink data-interactive">
                  Interactive Demo
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-muted">
              Developers
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://github.com/mihsanalam/Optimus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-muted hover:text-ink data-interactive"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-ink-muted hover:text-ink data-interactive">
                  API Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[56px] flex flex-col items-center justify-between gap-4 text-[12px] text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Optimus.</p>
          <div className="flex gap-5">
            <a href="#" className="text-ink-muted hover:text-ink data-interactive">
              Privacy Policy
            </a>
            <a href="#" className="text-ink-muted hover:text-ink data-interactive">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
