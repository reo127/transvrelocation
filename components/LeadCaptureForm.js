"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, Lock, ShieldCheck, ArrowRight, Loader2 } from "lucide-react";
import { SERVICES } from "@/data/siteData";

export default function LeadCaptureForm({
  variant = "full",
  defaultService = "Home Relocation",
  formLocation = "Website Form",
  headingId,
  title = "Get Your Free Guaranteed Moving Quote",
  subtitle = "Fixed written estimate within 15 minutes. Zero hidden fees.",
}) {
  const uid = useId();
  const formRef = useRef(null);
  const announcerRef = useRef(null);
  const announceTimerRef = useRef(null);
  const announcedSetRef = useRef(new WeakSet());

  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const utmRef = useRef({
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    gclid: "",
    fbclid: "",
    landingPage: "/",
    referrer: "",
  });

  // Capture & persist first-touch Google Ads (gclid), Meta Ads (fbclid), and UTM params across navigation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const storageKey = "transv_ad_attribution";
    let stored = {};
    try {
      stored = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    } catch {
      stored = {};
    }

    const currentUtm = {
      utmSource: params.get("utm_source") || stored.utmSource || "",
      utmMedium: params.get("utm_medium") || stored.utmMedium || "",
      utmCampaign: params.get("utm_campaign") || stored.utmCampaign || "",
      utmTerm: params.get("utm_term") || stored.utmTerm || "",
      gclid: params.get("gclid") || stored.gclid || "",
      fbclid: params.get("fbclid") || stored.fbclid || "",
      landingPage: window.location.pathname || "/",
      referrer: stored.referrer || document.referrer || "",
    };

    try {
      sessionStorage.setItem(storageKey, JSON.stringify(currentUtm));
    } catch {
      // Ignore private browsing storage errors
    }

    utmRef.current = currentUtm;
  }, []);

  // Post-interaction ARIA validation sync (modern-web-guidance validate-input-after-interaction)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const dirtyMap = new WeakMap();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const linkError = (el, shown) => {
      const errorId = el.dataset?.error;
      if (!errorId) return;
      const baseIds = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) baseIds.push(errorId);
      if (baseIds.length) el.setAttribute("aria-describedby", baseIds.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceFieldError = (el) => {
      const errorEl = document.getElementById(el.dataset?.error || "");
      const announcer = announcerRef.current;
      if (!errorEl || !announcer) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\*/g, "").trim() || "";
      clearTimeout(announceTimerRef.current);
      announcer.textContent = "";
      announceTimerRef.current = setTimeout(() => {
        announcer.textContent = `${labelText ? `${labelText}: ` : ""}${errorEl.textContent?.trim() || ""}`;
      }, 450);
    };

    const syncField = (el, shouldAnnounce = false, forceCheck = false) => {
      if (!el?.matches?.("input, select, textarea")) return;
      if (el.tabIndex === -1) return; // skip honeypot

      let isInvalid = false;
      if (supportsUserInvalid) {
        isInvalid = forceCheck ? !el.validity.valid : el.matches(":user-invalid");
      } else {
        const state = dirtyMap.get(el);
        isInvalid = (forceCheck || (state?.hasInteracted && state?.hasBlurred)) && !el.validity.valid;
        el.classList.toggle("user-invalid-fallback", isInvalid);
        el.classList.toggle("user-valid-fallback", !isInvalid && Boolean(state?.hasBlurred));
      }

      if (isInvalid) {
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        if (shouldAnnounce && !announcedSetRef.current.has(el)) {
          announcedSetRef.current.add(el);
          announceFieldError(el);
        }
      } else {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        announcedSetRef.current.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if (el.tabIndex !== -1 && !el.hasAttribute("aria-invalid")) {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const onBlur = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, select, textarea") || el.tabIndex === -1) return;
      const state = dirtyMap.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyMap.set(el, state);
      syncField(el, true, false);
    };

    const onInput = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, select, textarea") || el.tabIndex === -1) return;
      const state = dirtyMap.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyMap.set(el, state);
      if (el.getAttribute("aria-invalid") === "true" || !supportsUserInvalid) {
        syncField(el, false, false);
      }
    };

    const onChange = (e) => {
      const el = e.target;
      if (!el?.matches?.("select") || el.tabIndex === -1) return;
      const state = dirtyMap.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyMap.set(el, state);
      syncField(el, true, false);
    };

    const onInvalid = (e) => {
      const el = e.target;
      announcedSetRef.current.add(el);
      const state = dirtyMap.get(el) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      state.hasBlurred = true;
      dirtyMap.set(el, state);
      syncField(el, false, true);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(announceTimerRef.current);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setServerError("");

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      serviceType: formData.get("serviceType"),
      origin: formData.get("origin"),
      destination: formData.get("destination"),
      moveDate: formData.get("moveDate"),
      notes: formData.get("notes"),
      companyWebsite: formData.get("companyWebsite"),
      formLocation,
      ...utmRef.current,
      landingPage: window.location.pathname || utmRef.current.landingPage || "/",
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerError(data.error || "Please double-check your details and try again.");
        return;
      }
      setConfirmation(data);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setServerError("Network error while sending request. Please try again or call us directly.");
    }
  };

  if (status === "success" && confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-xl sm:p-8"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-extrabold text-[#111827]">
          Quote Request Received!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you. Our senior relocation coordinator for{" "}
          <strong className="text-[#111827]">{confirmation.serviceType}</strong> will reach out
          within <strong className="text-[#111827]">{confirmation.estimatedResponse}</strong> with
          your survey slot and binding estimate.
        </p>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Enquiry Reference ID
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-[#111827]">
            {confirmation.referenceId}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setConfirmation(null);
          }}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-slate-50"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const isHero = variant === "hero";
  const formHeadingId = headingId || `${uid}-form-heading`;

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl sm:p-7">
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#b00312] ring-1 ring-red-200">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>15-Min Callback &bull; No Spam</span>
        </div>
        <h2
          id={formHeadingId}
          className="mt-3 text-xl font-extrabold tracking-tight text-[#111827] sm:text-2xl"
        >
          {title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      </div>

      {/* Live region for post-blur validation errors */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {serverError ? (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {serverError}
        </div>
      ) : null}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        method="POST"
        action="/api/leads"
        aria-labelledby={formHeadingId}
        noValidate={false}
        className="space-y-4"
      >
        {/* Honeypot anti-spam field hidden from users and assistive tech */}
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${uid}-companyWebsite`}>Company Website</label>
          <input
            id={`${uid}-companyWebsite`}
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className={`grid gap-4 ${isHero ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
          <div>
            <label
              htmlFor={`${uid}-name`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Full Name <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${uid}-name`}
              name="name"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              enterKeyHint="next"
              placeholder="e.g. Rohan Sharma"
              data-error={`${uid}-name-err`}
              className="lead-control"
            />
            <div id={`${uid}-name-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Please enter your full name.
            </div>
          </div>

          <div>
            <label
              htmlFor={`${uid}-phone`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Phone / WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              required
              minLength={7}
              pattern="[0-9+\-\s()]{7,20}"
              autoComplete="tel"
              enterKeyHint="next"
              placeholder="+91 98XXX XXXXX"
              data-error={`${uid}-phone-err`}
              className="lead-control"
            />
            <div id={`${uid}-phone-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter a valid phone number (at least 7 digits).
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${uid}-service`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Relocation Service <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id={`${uid}-service`}
              name="serviceType"
              defaultValue={defaultService}
              required
              data-error={`${uid}-service-err`}
              className="lead-control"
            >
              {SERVICES.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            <div id={`${uid}-service-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Please select a service type.
            </div>
          </div>

          <div>
            <label
              htmlFor={`${uid}-email`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Email Address {!isHero && <span className="text-red-600" aria-hidden="true">*</span>}
            </label>
            <span id={`${uid}-email-hint`} className="mb-1 block text-xs text-slate-500">
              For itemized PDF quote &amp; insurance copy
            </span>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              required={!isHero}
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              aria-describedby={`${uid}-email-hint`}
              placeholder="you@example.com"
              data-error={`${uid}-email-err`}
              className="lead-control"
            />
            <div id={`${uid}-email-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter an email like you@example.com.
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${uid}-origin`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Moving From (City / Locality) <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${uid}-origin`}
              name="origin"
              type="text"
              required
              autoComplete="address-level2"
              enterKeyHint="next"
              placeholder="e.g. Gurugram, DLF Phase 4"
              data-error={`${uid}-origin-err`}
              className="lead-control"
            />
            <div id={`${uid}-origin-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter pickup city or locality.
            </div>
          </div>

          <div>
            <label
              htmlFor={`${uid}-dest`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Moving To (City / Country) <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id={`${uid}-dest`}
              name="destination"
              type="text"
              required
              enterKeyHint="next"
              placeholder="e.g. Indiranagar, Bengaluru"
              data-error={`${uid}-dest-err`}
              className="lead-control"
            />
            <div id={`${uid}-dest-err`} className="error-msg">
              <span role="img" aria-label="Error">!</span> Enter destination city or country.
            </div>
          </div>
        </div>

        {!isHero ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${uid}-date`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Tentative Move Date
              </label>
              <input
                id={`${uid}-date`}
                name="moveDate"
                type="date"
                className="lead-control"
              />
            </div>

            <div>
              <label
                htmlFor={`${uid}-notes`}
                className="mb-1.5 block text-sm font-semibold text-slate-800"
              >
                Move Size / Special Items
              </label>
              <input
                id={`${uid}-notes`}
                name="notes"
                type="text"
                enterKeyHint="done"
                placeholder="e.g. 3 BHK + 1 Car, Piano, 40 Office Desks"
                className="lead-control"
              />
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor={`${uid}-date-hero`}
              className="mb-1.5 block text-sm font-semibold text-slate-800"
            >
              Preferred Move Date &amp; Size (Optional)
            </label>
            <input
              id={`${uid}-date-hero`}
              name="notes"
              type="text"
              enterKeyHint="done"
              placeholder="e.g. Next weekend • 3 BHK / 20 Workstations"
              className="lead-control"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#d90416] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:bg-[#b00312] disabled:cursor-not-allowed disabled:opacity-75"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Sending Request...</span>
            </>
          ) : (
            <>
              <span>Get Instant Free Quote</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <Lock className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span>100% private. Your details are never sold to third-party aggregators.</span>
        </p>
      </form>
    </div>
  );
}
