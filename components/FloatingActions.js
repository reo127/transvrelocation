"use client";

import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";
import { COMPANY } from "@/data/siteData";

export default function FloatingActions() {
  return (
    <div
      aria-label="Quick enquiry actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-2.5 shadow-2xl backdrop-blur md:inset-x-auto md:bottom-5 md:right-5 md:flex md:items-center md:gap-2.5 md:rounded-2xl md:border md:border-slate-200/90 md:p-2"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2 md:flex md:max-w-none">
        <a
          href={COMPANY.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#111827] no-underline transition-colors hover:bg-slate-100 sm:text-sm"
        >
          <Phone className="h-4 w-4 text-[#d90416]" aria-hidden="true" />
          <span>Call Expert</span>
        </a>
        <Link
          href="/#quote"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#d90416] px-4 py-2 text-xs font-bold text-white no-underline shadow-sm transition-colors hover:bg-[#b00312] sm:text-sm"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Free Quote</span>
        </Link>
      </div>
    </div>
  );
}
