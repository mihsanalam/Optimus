"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, LogOut, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "@/components/layout/ThemeToggle";
import UnifiedSearchBar from "@/components/layout/UnifiedSearchBar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-canvas border-b border-ink/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[64px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 px-1">
            <img
              src="/logo.png"
              alt="Optimus Logo"
              className="h-8 w-8 rounded-md object-cover"
            />
            <span className="nav-link font-bold tracking-tight">
              Optimus
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="nav-link hover:text-primary data-interactive"
            >
              Features
            </a>
            <Link
              href="/integrations"
              className="nav-link hover:text-primary data-interactive"
            >
              Integrations
            </Link>
            <a
              href="#demo"
              className="nav-link hover:text-primary data-interactive"
            >
              Interactive Demo
            </a>
            <a
              href="https://github.com/mihsanalam/Optimus"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link hover:text-primary data-interactive"
            >
              GitHub
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="hidden xl:block">
              <UnifiedSearchBar />
            </div>
            <ThemeToggle />
            {loading ? (
              <div className="h-9 w-20 rounded-md bg-canvas" />
            ) : user ? (
              <Link
                href="/dashboard"
                className="btn-secondary data-interactive"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/sign-up"
                className="btn-primary data-interactive"
              >
                Get Started
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle className="p-2" />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-sm p-2 text-ink hover:bg-[#f5f4e2] data-interactive"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="bg-canvas px-5 py-5 md:hidden">
          <nav className="flex flex-col gap-3">
            <a
              href="#features"
              onClick={() => setIsOpen(false)}
              className="rounded-sm px-2 py-2.5 text-base font-bold text-ink hover:bg-[#f5f4e2] data-interactive"
            >
              Features
            </a>
            <Link
              href="/integrations"
              onClick={() => setIsOpen(false)}
              className="rounded-sm px-2 py-2.5 text-base font-bold text-ink hover:bg-[#f5f4e2] data-interactive"
            >
              Integrations
            </Link>
            <a
              href="#demo"
              onClick={() => setIsOpen(false)}
              className="rounded-sm px-2 py-2.5 text-base font-bold text-ink hover:bg-[#f5f4e2] data-interactive"
            >
              Interactive Demo
            </a>
            <a
              href="https://github.com/mihsanalam/Optimus"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="rounded-sm px-2 py-2.5 text-base font-bold text-ink hover:bg-[#f5f4e2] data-interactive"
            >
              GitHub
            </a>
          </nav>
          <div className="my-4" />
          <div className="px-1 pb-2">
            <UnifiedSearchBar />
          </div>
          <div className="flex flex-col gap-3 pt-2">
            {loading ? (
              <div className="h-11 w-full rounded-md bg-canvas" />
            ) : user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-md border border-ink bg-canvas p-3 text-ink"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-[#f5f4e2] text-ink">
                    <UserIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-left text-sm font-semibold text-ink">
                      {user.profile?.name || user.email.split("@")[0]}
                    </span>
                    <span className="block text-left text-[10px] text-ink-muted">{user.email}</span>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className="w-full rounded-md border border-ink bg-canvas py-2.5 text-sm font-semibold text-ink"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setIsOpen(false)}
                  className="block w-full rounded-md border border-ink bg-canvas py-2.5 text-center text-sm font-semibold text-ink"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setIsOpen(false)}
                  className="block w-full btn-primary data-interactive"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
