import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/siteData";
import ServiceIcon from "@/components/ServiceIcon";
import LeadCaptureForm from "@/components/LeadCaptureForm";

export const metadata = {
  title: "Our Relocation & Storage Services",
  description:
    "Explore TransV Relocation's 8 specialized moving services: Home, Office, Corporate, Domestic, International, Enclosed Car Transport, Fine Art Crating & Climate Storage.",
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-[#0d1117] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff4d5a]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>8 Specialized Verticals &bull; Insured End-to-End</span>
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Tailored Relocation Services Built Around What You&apos;re Moving
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Every asset—from fragile glassware and server racks to supercars and museum
              canvases—demands its own crating physics, fleet suspension, and insurance protocol.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-5">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="card-lift grid overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12"
            >
              <div className="relative min-h-[240px] bg-slate-100 lg:col-span-4">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#0d1117]/85 px-3 py-1 text-xs font-bold text-[#ff4d5a] backdrop-blur">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#d90416]">
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </span>
                      <h2 className="text-2xl font-extrabold text-[#111827]">
                        {service.title}
                      </h2>
                    </div>
                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-700">
                      {service.turnaround}
                    </span>
                  </div>

                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <p className="text-xs font-semibold text-slate-500">
                    Coverage: <span className="text-[#111827]">{service.coverage}</span> &bull;{" "}
                    {service.startingNote}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#111827] px-4 py-2 text-sm font-bold text-white no-underline transition-colors hover:bg-[#1f2937]"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/services/${service.slug}#service-quote`}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#d90416] px-4 py-2 text-sm font-bold text-[#d90416] no-underline transition-colors hover:bg-red-50"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-5">
          <LeadCaptureForm
            variant="full"
            formLocation="Services Overview Page"
            title="Need a Multi-Service Custom Move Plan?"
            subtitle="Combine home packing, car carrier transport, and temporary climate storage under one Move Captain."
          />
        </div>
      </section>
    </>
  );
}
