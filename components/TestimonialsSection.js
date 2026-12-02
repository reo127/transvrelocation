"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  BadgeCheck,
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Quote,
  Star,
  X,
} from "lucide-react";
import { RATING_PLATFORMS, SERVICES, TESTIMONIALS } from "@/data/siteData";

const FILTER_OPTIONS = [
  "All",
  ...SERVICES.map((s) => s.title),
];

export default function TestimonialsSection() {
  const uid = useId();
  const dialogRef = useRef(null);

  const [reviews, setReviews] = useState(TESTIMONIALS);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedRating, setSelectedRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedReview, setSubmittedReview] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.ok && Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep seeded TESTIMONIALS fallback on transient offline errors
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const availableServices = new Set(reviews.map((r) => r.service));
  const visibleFilters = FILTER_OPTIONS.filter(
    (opt) => opt === "All" || availableServices.has(opt)
  );

  const filtered =
    activeFilter === "All"
      ? reviews
      : reviews.filter((t) => t.service === activeFilter);

  const openModal = () => {
    setSubmitError("");
    setSubmittedReview(null);
    setSelectedRating(5);
    dialogRef.current?.showModal();
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      return;
    }

    setSubmitting(true);
    const fd = new FormData(form);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          role: fd.get("role"),
          service: fd.get("service"),
          route: fd.get("route"),
          rating: selectedRating,
          quote: fd.get("quote"),
          companyWebsite: fd.get("companyWebsite"),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "Unable to upload your review. Please try again.");
        return;
      }
      if (data.review) {
        setReviews((prev) => [data.review, ...prev]);
        setActiveFilter("All");
        setSubmittedReview(data.review);
      }
      form.reset();
    } catch {
      setSubmitError("Network error while uploading review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#d90416]">
              Verified Customer Reviews &amp; Testimonials
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Rated 4.9/5 Across 2,480+ Completed Relocations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Real feedback from families, corporate workplace teams, and collectors who trusted
              Trans V Relocation with their move. Moved with us? Share your experience below.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b00312]"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>Upload Your Review</span>
              </button>
              <span className="text-xs font-semibold text-slate-500">
                Showing {reviews.length} featured client reviews
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            {RATING_PLATFORMS.map((item) => (
              <div
                key={item.platform}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600">{item.platform}</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    {item.badge}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-[#111827]">{item.score}</span>
                  <span className="text-xs font-semibold text-slate-500">/ 5.0</span>
                </div>
                <div className="mt-1 flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-slate-500">{item.count}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service filter pills */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter testimonials by relocation service"
        >
          {visibleFilters.map((option) => {
            const selected = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveFilter(option)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  selected
                    ? "bg-[#d90416] text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((review) => (
            <article
              key={review.id}
              className="card-lift flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#fafafa] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {review.verifiedVia}
                  </span>
                </div>

                <Quote className="mt-4 h-6 w-6 text-slate-300" aria-hidden="true" />
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#111827]">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.role}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{review.date}</span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                  <span className="rounded-md bg-white px-2 py-1 text-[#111827] ring-1 ring-slate-200">
                    {review.service}
                  </span>
                  {review.route ? (
                    <span className="text-slate-500">{review.route}</span>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Upload / Submit Customer Review Native Modal <dialog> */}
      <dialog
        ref={dialogRef}
        aria-labelledby={`${uid}-review-dialog-title`}
        className="m-auto max-h-[90dvh] w-[min(36rem,calc(100dvw-1.25rem))] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#d90416]">
              Customer Feedback
            </p>
            <h1
              id={`${uid}-review-dialog-title`}
              className="mt-1 text-xl font-extrabold text-[#111827]"
            >
              Upload Your Moving Review
            </h1>
          </div>
          <button
            type="button"
            aria-label="Close review modal"
            onClick={() => dialogRef.current?.close()}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submittedReview ? (
          <div role="status" className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-extrabold text-[#111827]">
              Thank you, {submittedReview.name}!
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Your {submittedReview.rating}-star review for{" "}
              <strong>{submittedReview.service}</strong> is now live on our website.
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#111827] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1f2937]"
            >
              View Published Review
            </button>
          </div>
        ) : (
          <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
            {/* Honeypot anti-spam field */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor={`${uid}-rev-honeypot`}>Company Website</label>
              <input
                id={`${uid}-rev-honeypot`}
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {submitError}
              </div>
            ) : null}

            <fieldset>
              <legend className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-700">
                Your Star Rating <span className="text-red-600" aria-hidden="true">*</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {[5, 4, 3, 2, 1].map((starVal) => {
                  const active = selectedRating === starVal;
                  return (
                    <label
                      key={starVal}
                      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                        active
                          ? "border-[#d90416] bg-red-50 text-[#b00312]"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={starVal}
                        checked={active}
                        onChange={() => setSelectedRating(starVal)}
                        className="sr-only"
                      />
                      <span>{starVal}</span>
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-rev-name`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Your Name <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <input
                  id={`${uid}-rev-name`}
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="e.g. Meera Krishnan"
                  className="lead-control"
                />
              </div>

              <div>
                <label
                  htmlFor={`${uid}-rev-role`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Role / City
                </label>
                <input
                  id={`${uid}-rev-role`}
                  name="role"
                  type="text"
                  placeholder="e.g. Homeowner, Pune"
                  className="lead-control"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-rev-service`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Service Used <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <select
                  id={`${uid}-rev-service`}
                  name="service"
                  required
                  defaultValue="Home Relocation"
                  className="lead-control"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`${uid}-rev-route`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Move Route (Optional)
                </label>
                <input
                  id={`${uid}-rev-route`}
                  name="route"
                  type="text"
                  placeholder="e.g. Delhi → Bengaluru"
                  className="lead-control"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${uid}-rev-quote`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Your Experience <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <textarea
                id={`${uid}-rev-quote`}
                name="quote"
                rows={4}
                required
                minLength={10}
                maxLength={1000}
                placeholder="Share how our packing crew, Move Captain, and delivery timeline performed..."
                className="lead-control"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-2 text-sm font-bold text-white hover:bg-[#b00312] disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Publishing...</span>
                  </>
                ) : (
                  <span>Submit Review</span>
                )}
              </button>
            </div>
          </form>
        )}
      </dialog>
    </section>
  );
}
