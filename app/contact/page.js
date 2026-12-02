import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRANCH_HUBS, COMPANY } from "@/data/siteData";
import LeadCaptureForm from "@/components/LeadCaptureForm";

export const metadata = {
  title: "Contact Us & Free Moving Quote",
  description:
    "Book a free pre-move video or on-site survey with TransV Relocation. 15-minute response guarantee for home, office, car, fine art, international, and storage enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#0d1117] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#ff4d5a]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>15-Minute Callback Guarantee &bull; 7 Days a Week</span>
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Contact Our Relocation Desk
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Ready for a fixed, transparent moving quote? Submit your move details below or
              speak directly with our operations team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#111827]">Direct Contact Channels</h2>
              <div className="mt-5 space-y-4">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 no-underline transition-colors hover:border-[#d90416] hover:bg-red-50/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Toll-Free / Direct Helpline
                    </p>
                    <p className="text-base font-extrabold text-[#111827]">
                      {COMPANY.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 no-underline transition-colors hover:border-emerald-600 hover:bg-emerald-50/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp Video Survey
                    </p>
                    <p className="text-sm font-bold text-[#111827]">
                      Chat &amp; Send Room Walkthrough
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 no-underline transition-colors hover:border-[#111827]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-[#ff4d5a]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Quotes &amp; Corporate RFP Desk
                    </p>
                    <p className="text-sm font-bold text-[#111827]">{COMPANY.email}</p>
                    <p className="text-xs text-slate-500">{COMPANY.corporateEmail}</p>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>
                  {COMPANY.hours}. Emergency after-hours support active for all shipments currently
                  in transit.
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-[#111827]">Regional Fleet &amp; Warehouse Hubs</h2>
              <ul className="mt-4 space-y-4">
                {BRANCH_HUBS.map((hub) => (
                  <li key={hub.city} className="border-b border-slate-100 pb-3.5 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#111827]">
                        <MapPin className="h-4 w-4 text-[#d90416]" aria-hidden="true" />
                        <span>{hub.city}</span>
                      </p>
                      <span className="text-[11px] font-bold text-slate-500">{hub.phone}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{hub.address}</p>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-[#d90416]">
                      {hub.services}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadCaptureForm
              variant="full"
              formLocation="Contact Us Page"
              headingId="contact-page-quote-heading"
              title="Book Your Free Pre-Move Survey & Quote"
              subtitle="Fill out your route and tentative date. Our specialist responds in under 15 minutes with a locked written estimate."
            />
          </div>
        </div>
      </section>
    </>
  );
}
