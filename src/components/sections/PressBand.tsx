"use client";

import React from "react";
import Link from "next/link";

export default function PressBand() {
  return (
    <section className="bg-primary text-canvas pt-[72px] pb-[72px] px-4 sm:px-6 lg:px-8 animate-reveal">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="display-lg mb-8">
          One inbox for every app you already use.
        </h2>
        <Link href="#demo" className="inline-flex items-center justify-center gap-2 bg-canvas text-primary font-sans font-bold text-base rounded-md px-6 py-3 data-interactive">
          Connect Your Apps
        </Link>
      </div>
    </section>
  );
}
