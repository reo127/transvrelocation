import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY, SERVICES } from "@/data/siteData";
import BrandLogo from "@/components/BrandLogo";

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-[#0d1117] text-slate-300">
      {/* Conversion Banner inside top of footer */}
      <div className="border-b border-slate-800/90 bg-[#161b22]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#ff4d5a]">
              Zero-Obligation Estimate &bull; 15-Min Response
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Planning a move? Lock your guaranteed price today.
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Free video survey, barcoded inventory, and 100% transit insurance cover.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-3 text-sm font-bold text-white no-underline shadow-lg transition-colors hover:bg-[#b00312]"
            >
              <span>Request Free Survey</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-white no-underline transition-colors hover:border-slate-400 hover:bg-slate-800"
            >
              <Phone className="h-4 w-4 text-[#ff4d5a]" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center no-underline">
            <BrandLogo
              size="lg"
              theme="dark"
              subtitle="YOUR GOODS, OUR RESPONSIBILITY."
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            {COMPANY.legalName} delivers precision household, commercial, corporate, international,
            vehicle, fine-art, and climate-controlled storage relocations with zero hidden fees.
          </p>
          <ul className="mt-5 grid gap-2 text-xs text-slate-300">
            {COMPANY.credentials.map((cred) => (
              <li key={cred} className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{cred}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Our Services
          </h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]"
                >
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <Link href="/" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                All Services
              </Link>
            </li>
            <li>
              <Link href="/clients" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                Our Clients
              </Link>
            </li>
            <li>
              <Link href="/#portfolio" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                Project Portfolio
              </Link>
            </li>
            <li>
              <Link href="/#reviews" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                Verified Reviews
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-300 no-underline transition-colors hover:text-[#ff4d5a]">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">
            Headquarters
          </h3>
          <ul className="mt-4 grid gap-3 text-sm text-slate-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d5a]" aria-hidden="true" />
              <span className="text-xs leading-relaxed text-slate-400">{COMPANY.headquarters}</span>
            </li>
            <li>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 text-slate-300 no-underline hover:text-[#ff4d5a]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#ff4d5a]" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 break-all text-slate-300 no-underline hover:text-[#ff4d5a]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#ff4d5a]" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 bg-[#080b10] px-5 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 {COMPANY.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Insured Moving &bull; GPS-Tracked Fleet &bull; Dedicated Move Captains</span>
            <Link href="/admin" className="text-slate-400 no-underline hover:text-[#ff4d5a]">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
