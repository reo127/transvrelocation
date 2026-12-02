import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  CLIENTS,
  COMPANY,
  FEATURES,
  HOME_FAQS,
  PORTFOLIO_CASES,
  PROCESS_STEPS,
  SERVICES,
} from "@/data/siteData";
import ServiceIcon from "@/components/ServiceIcon";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import ClientMarquee from "@/components/ClientMarquee";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqAccordion from "@/components/FaqAccordion";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO + ABOVE-THE-FOLD LEAD CAPTURE  */}
      <section className="relative overflow-hidden bg-[#0d1117] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-relocation.jpg"
            alt="TransV Relocation uniformed crew loading wrapped residential furniture into a modern moving truck"
            fill
            preload={true}
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0d1117] via-[#0d1117]/92 to-[#111827]/75"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <Award className="h-4 w-4 shrink-0 text-[#ff4d5a]" aria-hidden="true" />
              <span>Verified Full-Time Crews &bull; Live GPS Tracking &bull; 100% Insured Transit</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-[1.1]">
              We are a{" "}
              <span className="text-[#ff4d5a]">Movers and Packers</span>{" "}
              company
            </h1>

            <div className="mt-5 max-w-2xl space-y-3.5 text-base leading-relaxed text-slate-200">
              <p>
                Trans-v Relocations in India is the pioneer home relocation company to deliver
                quick, affordable and reliable home relocation services. Our experts are
                responsible for relocation challenges and dedicated for complete customer
                satisfaction.
              </p>
              <p>
                Specialization is need for handling the complexity of relocation to save your
                time, energy and money. We support you in shifting your location by moving your
                valuable household items in sufficient operations.
              </p>
            </div>

            {/* 10+ Years Experience Callout */}
            <div className="mt-6 max-w-2xl rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur sm:p-5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#ff4d5a]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  More than 10 Years of Experience
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Flexibility and integrity are symptoms of our quality services with team of well
                experience professionals to deliver your emotions in sufficient and managed
                operations.
              </p>
            </div>

            {/* Primary conversion actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#quote"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#d90416] px-6 py-3 text-sm font-bold text-white no-underline shadow-lg transition-all hover:bg-[#b00312]"
              >
                <span>Calculate My Move Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white no-underline backdrop-blur transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-[#ff4d5a]" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>

            {/* Verified Rating Social Proof Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/15 pt-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-white">4.9 / 5</span>
                <span>from 2,480+ verified reviews</span>
              </div>
              <span className="hidden text-slate-500 sm:inline">|</span>
              <span>99.4% Claim-Free Delivery Record</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadCaptureForm
              variant="hero"
              formLocation="Home Hero Quick Quote"
              headingId="hero-quote-heading"
              title="Get Your Free Fixed Quote"
              subtitle="Instant video or on-site survey. Response within 15 minutes."
            />
          </div>
        </div>
      </section>

      {/* 2. VERIFIED REVIEWS & TESTIMONIALS (Second Section for Immediate Social Proof) */}
      <TestimonialsSection />

      {/* 3. METRICS BAR */}
      <section aria-label="Company trust metrics" className="border-b border-slate-200 bg-[#fafafa]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-2xs"
            >
              <p className="font-mono text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-800">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WORKED FOR / ENTERPRISE CLIENTS MARQUEE */}
      <section className="bg-[#fafafa] py-12">
        <div className="mx-auto max-w-7xl px-5">
          <ClientMarquee />
        </div>
      </section>

      {/* 4. OUR SERVICES (ALL 8 SERVICES) */}
      <section id="services" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
                  Complete End-to-End Capabilities
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                  Specialized Relocation Services for Every Move
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Dedicated crews, engineered packaging, and specialized fleet equipment tailored to
                  each move category—click any service for detailed specifications.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#111827] no-underline transition-colors hover:bg-slate-100"
              >
                <span>Compare All 8 Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <RevealOnScroll key={service.slug} delay={(idx % 4) * 60}>
                <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="img-zoom object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0d1117]/85 px-2.5 py-1 text-[11px] font-bold text-[#ff4d5a] backdrop-blur">
                      {service.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#d90416] transition-colors group-hover:bg-[#d90416] group-hover:text-white">
                          <ServiceIcon name={service.iconName} className="h-5 w-5" />
                        </span>
                        <h3 className="text-lg font-extrabold text-[#111827]">
                          <Link
                            href={`/services/${service.slug}`}
                            className="no-underline hover:text-[#d90416]"
                          >
                            {service.title}
                          </Link>
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {service.tagline}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-100 pt-3.5">
                      <p className="text-xs font-medium text-slate-500">{service.turnaround}</p>
                      <Link
                        href={`/services/${service.slug}`}
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#111827] no-underline transition-colors group-hover:text-[#d90416]"
                      >
                        <span>Explore {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE FEATURES & TRUST GUARANTEES */}
      <section id="features" className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <RevealOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
                Why Customers Trust TransV
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                Engineered Safeguards Against Every Moving Risk
              </h2>
              <p className="mt-3 text-base text-slate-600">
                We eliminate the common pain points of unorganized movers—late arrivals, hidden
                stair charges, and lost cartons—with verified systems.
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, idx) => (
              <RevealOnScroll key={feature.title} delay={(idx % 3) * 70}>
                <div className="card-lift h-full rounded-2xl border border-slate-200 bg-[#fafafa] p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                      <ServiceIcon name={feature.iconName} className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#111827] ring-1 ring-slate-200">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-[#111827]">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 5-STEP RELOCATION PROCESS */}
      <section id="process" className="bg-[#0d1117] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <RevealOnScroll>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ff4d5a]">
                Transparent Execution
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Our 5-Step Precision Moving Process
              </h2>
              <p className="mt-3 text-base text-slate-300">
                Predictable milestones from your 20-minute survey to the moment the final empty
                carton leaves your new space.
              </p>
            </div>
          </RevealOnScroll>

          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <RevealOnScroll key={item.step} delay={idx * 65}>
                <li className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition-colors hover:border-[#d90416]/60 hover:bg-white/10">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-2xl font-extrabold text-[#ff4d5a]">
                        {item.step}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                        {item.duration}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </li>
              </RevealOnScroll>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. COMPANY PORTFOLIO / CASE STUDIES */}
      <section id="portfolio" className="bg-[#fafafa] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
                  Company Portfolio &amp; Proven Track Record
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                  Recent High-Stakes Relocations Delivered
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Inspect how our teams handle tight weekend cutovers, long-distance villa moves,
                  gallery exhibitions, and enclosed supercar transfers.
                </p>
              </div>
              <Link
                href="/clients"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white no-underline transition-colors hover:bg-[#1f2937]"
              >
                <span>See Client Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CASES.map((project, idx) => (
              <RevealOnScroll key={project.id} delay={(idx % 3) * 70}>
                <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="img-zoom object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d1117]/85 to-transparent p-4">
                      <span className="inline-block rounded-md bg-[#d90416] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-extrabold text-[#111827]">{project.title}</h3>
                      <p className="mt-1 text-xs font-semibold text-[#d90416]">
                        {project.route} &bull; {project.timeline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {project.summary}
                      </p>
                    </div>
                    <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-[#111827] ring-1 ring-slate-200/80">
                      {project.metrics}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WORKED FOR / FEATURED CLIENTS GRID */}
      <section id="clients" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
                  Who We Have Worked For
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                  Empaneled Logistics Partner for Growing Enterprises
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  From venture-backed tech offices to heritage art galleries and automotive OEMs,
                  organizations trust TransV with mission-critical assets and employee moves.
                </p>
              </div>
              <Link
                href="/clients"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-[#111827] no-underline transition-colors hover:bg-slate-100"
              >
                <span>View All Clients</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLIENTS.map((client) => (
              <div
                key={client.name}
                className="card-lift rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] font-mono text-sm font-extrabold text-[#ff4d5a]">
                    {client.monogram}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">
                    {client.sector}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-[#111827]">{client.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {client.engagement}
                </p>
                <p className="mt-3 font-mono text-xs font-bold text-[#d90416]">
                  {client.movesCount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#fafafa] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
              Clarity Before You Book
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Clear answers on binding quotes, transit insurance, packing specifications, and
              flexible warehousing. Need specifics for your route?
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-sm font-bold text-white no-underline transition-colors hover:bg-[#1f2937]"
            >
              <span>Talk to a Move Specialist</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 11. ENQUIRY & LEAD CAPTURE SECTION */}
      <section id="quote" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
              Enquiry &amp; Free Pre-Move Survey
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Ready to Move Without the Stress?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Submit your route details and get a customized moving plan with transparent,
              all-inclusive pricing in 15 minutes.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    24/7 Instant Helpline
                  </p>
                  <a
                    href={COMPANY.phoneHref}
                    className="mt-0.5 block text-lg font-extrabold text-[#111827] no-underline hover:text-[#d90416]"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Email Quote Desk
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-0.5 block text-base font-bold text-[#111827] no-underline hover:text-[#d90416]"
                  >
                    {COMPANY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Central Operations Hub
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">
                    {COMPANY.headquarters}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>
                  <Clock className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                  Average response time: 11 minutes &bull; Free video survey available today
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              variant="full"
              formLocation="Home Enquiry Section"
              headingId="bottom-quote-heading"
              title="Request Your Custom Moving Estimate"
              subtitle="Tell us where you're moving and our Move Captain will prepare a fixed itemized quote."
            />
          </div>
        </div>
      </section>
    </>
  );
}
