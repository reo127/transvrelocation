import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { COMPANY, PROCESS_STEPS, SERVICES } from "@/data/siteData";
import ServiceIcon from "@/components/ServiceIcon";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import FaqAccordion from "@/components/FaqAccordion";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.title} Services`,
    description: `${service.summary} Get a guaranteed fixed quote in 15 minutes from TransV Relocation.`,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0d1117] py-16 text-white sm:py-20">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            preload={true}
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0d1117] via-[#0d1117]/92 to-[#111827]/80"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ff4d5a] no-underline hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Relocation Services</span>
            </Link>

            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d90416] text-white shadow-lg">
                <ServiceIcon name={service.iconName} className="h-6 w-6" />
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-slate-200">
                {service.category} &bull; {service.coverage}
              </span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#ff4d5a]">{service.tagline}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
              {service.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#service-quote"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-3 text-sm font-bold text-white no-underline shadow-lg transition-colors hover:bg-[#b00312]"
              >
                <span>Book Free {service.shortTitle} Survey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white no-underline backdrop-blur transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-[#ff4d5a]" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5" id="service-quote">
            <LeadCaptureForm
              variant="hero"
              defaultService={service.title}
              formLocation={`Service Page: ${service.title}`}
              headingId="service-hero-quote-heading"
              title={`Get a ${service.shortTitle} Quote`}
              subtitle={`Dedicated specialist response in 15 mins • ${service.startingNote}.`}
            />
          </div>
        </div>
      </section>

      {/* Specs Grid */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {spec.label}
              </p>
              <p className="mt-1.5 text-sm font-extrabold text-[#111827]">{spec.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights & Deliverables */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
              Engineering &amp; Safety Standards
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              What&apos;s Included in {service.title}
            </h2>
            <ul className="mt-6 space-y-4">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-base text-slate-700">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#111827] p-6 text-white sm:p-8 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#ff4d5a]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Written Deliverables Checklist</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold">End-to-End Execution</h2>
            <ol className="mt-6 space-y-4">
              {service.deliverables.map((deliv, i) => (
                <li key={deliv} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d90416] font-mono text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{deliv}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Process Summary */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-2xl font-extrabold text-[#111827] sm:text-3xl">
            How Your {service.shortTitle} Progresses
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-slate-200 bg-[#fafafa] p-4"
              >
                <p className="font-mono text-lg font-extrabold text-[#d90416]">{step.step}</p>
                <h3 className="mt-2 text-sm font-bold text-[#111827]">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="mb-6 text-2xl font-extrabold text-[#111827] sm:text-3xl">
            {service.title} — Common Questions
          </h2>
          <FaqAccordion items={service.faqs} />
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold text-[#111827]">
              Other Specialized Services
            </h2>
            <Link
              href="/services"
              className="text-sm font-bold text-[#d90416] no-underline hover:underline"
            >
              View All 8 &rarr;
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="card-lift flex items-start gap-3 rounded-2xl border border-slate-200 bg-[#fafafa] p-4 no-underline"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                  <ServiceIcon name={other.iconName} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-[#111827]">{other.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{other.turnaround}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
