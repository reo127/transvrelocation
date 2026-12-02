import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import { CLIENTS, PORTFOLIO_CASES, TESTIMONIALS } from "@/data/siteData";
import LeadCaptureForm from "@/components/LeadCaptureForm";

export const metadata = {
  title: "Our Clients & Case Studies",
  description:
    "See who TransV Relocation works for: leading FinTech, SaaS, BioLabs, automotive OEMs, and galleries trusting us with corporate, office, fine art, and residential moves.",
};

export default function ClientsPage() {
  return (
    <>
      <section className="bg-[#0d1117] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff4d5a]">
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enterprise &amp; Institutional Partners</span>
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Organizations &amp; Families Who Trust TransV With Every Mile
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Over 140 corporate accounts, museum curators, and thousands of households rely on
              our SLA-backed packing crews, GST-compliant billing, and 99.4% claim-free delivery
              record.
            </p>
          </div>
        </div>
      </section>

      {/* Empaneled Client Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
                Clients We&apos;ve Worked For
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-[#111827]">
                Featured Corporate &amp; Specialty Accounts
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#d90416] px-4 py-2 text-sm font-bold text-white no-underline transition-colors hover:bg-[#b00312]"
            >
              <span>Request Corporate Empanelment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="card-lift flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111827] font-mono text-sm font-extrabold text-[#ff4d5a]">
                      {client.monogram}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700">
                      {client.sector}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#111827]">{client.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {client.engagement}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="font-mono text-xs font-bold text-[#d90416]">
                    {client.movesCount}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
            Execution Proof
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#111827]">
            Selected Relocation Case Studies
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CASES.map((project) => (
              <article
                key={project.id}
                className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#fafafa]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-md bg-[#111827] px-2.5 py-0.5 text-[11px] font-bold text-[#ff4d5a]">
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-lg font-extrabold text-[#111827]">{project.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-[#d90416]">
                      {project.route} &bull; {project.timeline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>
                  <p className="mt-4 rounded-xl bg-white px-3 py-2 font-mono text-xs font-semibold text-[#111827] ring-1 ring-slate-200">
                    {project.metrics}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Testimonials + Empanelment Form */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
              What Decision-Makers Say
            </p>
            <h2 className="text-3xl font-extrabold text-[#111827]">
              Why HR &amp; Workplace Heads Stay With TransV
            </h2>
            <div className="space-y-4">
              {TESTIMONIALS.slice(0, 3).map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <p className="text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="mt-3 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#111827]">
                      {t.name} &mdash; <span className="font-medium text-slate-500">{t.role}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.verifiedVia}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <LeadCaptureForm
              variant="full"
              defaultService="Corporate Relocation"
              formLocation="Clients Empanelment Form"
              title="Empanel TransV for Your Organization"
              subtitle="Request our corporate rate card, COI sample, and dedicated account onboarding."
            />
          </div>
        </div>
      </section>
    </>
  );
}
