"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { CLIENTS } from "@/data/siteData";

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);

  const items = [...CLIENTS, ...CLIENTS];

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Trusted By Leading Enterprises, Galleries &amp; Families
        </p>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#d90416]" aria-hidden="true" />
              <span>Play client ticker</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-[#111827]" aria-hidden="true" />
              <span>Pause client ticker</span>
            </>
          )}
        </button>
      </div>

      <div className="marquee-viewport overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-5 shadow-xs">
        <div
          className="marquee-track"
          data-paused={paused ? "true" : "false"}
        >
          {items.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              aria-hidden={idx >= CLIENTS.length ? "true" : undefined}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111827] font-mono text-xs font-bold text-[#ff4d5a]">
                {client.monogram}
              </span>
              <div>
                <p className="text-sm font-bold text-[#111827]">{client.name}</p>
                <p className="text-[11px] font-medium text-slate-500">{client.sector}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
