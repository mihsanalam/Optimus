"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

export default function PressBand() {
  return (
    <section className="blue-voltage relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#fffcec_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border border-white/20" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full border border-white/20" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Quote className="mb-6 h-8 w-8 text-white/50" />
            <blockquote className="display-xl" style={{ color: "#fffcec" }}>
              “One inbox for every app you already use —{" "}
              <span className="serif-accent text-lime">and one brain</span> that
              knows what matters next.”
            </blockquote>
            <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
              The Optimus promise
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { k: "6+", v: "channels unified" },
                { k: "24/7", v: "background sync" },
                { k: "3s", v: "to a digest" },
                { k: "0", v: "tabs to babysit" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur"
                >
                  <p className="text-2xl font-extrabold text-white">{s.k}</p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-white/60">
                    {s.v}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/sign-up"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-canvas px-6 py-4 text-sm font-bold text-primary transition-transform hover:-translate-y-0.5"
            >
              Connect your apps
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
