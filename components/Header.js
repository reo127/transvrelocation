"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  ChevronDown,
  ChevronRight,
  Home,
  Layers,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { COMPANY, SERVICES } from "@/data/siteData";
import ServiceIcon from "@/components/ServiceIcon";
import BrandLogo from "@/components/BrandLogo";

export default function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const servicesLiRef = useRef(null);
  const servicesTriggerRef = useRef(null);
  const servicesMenuRef = useRef(null);

  const [isWide, setIsWide] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const wideRef = useRef(false);
  const hoverPreviewRef = useRef(false);
  const lastHeaderWidthRef = useRef(0);

  // Conditionally load popover polyfill only when native support is missing
  useEffect(() => {
    if (typeof HTMLElement !== "undefined" && !Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill");
    }
  }, []);

  // Scroll shadow state (uses data-scrolled attribute so React never clobbers is-wide)
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close open popovers on route change (native toggle event syncs React state)
  useEffect(() => {
    const menu = menuRef.current;
    const submenu = servicesMenuRef.current;
    try {
      if (menu?.matches?.(":popover-open")) menu.hidePopover?.();
      if (submenu?.matches?.(":popover-open")) submenu.hidePopover?.();
    } catch {
      // Ignore if polyfill/native state already closed
    }
    hoverPreviewRef.current = false;
    if (!wideRef.current && submenu) {
      submenu.hidden = true;
    }
  }, [pathname]);

  // Responsive row-fit measurement & popover synchronization (modern-web-guidance navbar pattern)
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    const submenu = servicesMenuRef.current;
    if (!header || !inner || !menu || !submenu) return;

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.clientWidth;
      if (!forceMeasure && !wideRef.current && currentWidth <= lastHeaderWidthRef.current) {
        return;
      }
      lastHeaderWidthRef.current = currentWidth;

      let wasMenuOpen = false;
      try {
        wasMenuOpen = menu.matches(":popover-open") || menu.classList.contains(":popover-open");
      } catch {
        wasMenuOpen = false;
      }

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      submenu.hidden = false;

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      wideRef.current = fits;
      setIsWide(fits);

      if (fits) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        submenu.removeAttribute("popover");
        submenu.hidden = true;
        setServicesOpen(false);
        if (wasMenuOpen) {
          try {
            menu.showPopover?.();
          } catch {
            // noop
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout(true);

    const observer = new ResizeObserver(() => {
      syncLayout(false);
    });
    observer.observe(header);
    observer.observe(menu);

    return () => observer.disconnect();
  }, []);

  // Sync aria-expanded & fallback positioning for wide services popover
  useEffect(() => {
    const menu = menuRef.current;
    const submenu = servicesMenuRef.current;
    const trigger = servicesTriggerRef.current;
    if (!menu || !submenu || !trigger) return;

    const handleMenuToggle = (e) => {
      setMobileMenuOpen(e.newState === "open");
    };

    const handleSubmenuToggle = (e) => {
      const isOpen = e.newState === "open";
      setServicesOpen(isOpen);
      if (!isOpen) {
        hoverPreviewRef.current = false;
        return;
      }

      if (wideRef.current && typeof CSS !== "undefined" && !CSS.supports("position-area", "block-end")) {
        const triggerRect = trigger.getBoundingClientRect();
        const subRect = submenu.getBoundingClientRect();
        let top = triggerRect.bottom + 8;
        if (top + subRect.height > window.innerHeight - 12) {
          top = Math.max(12, triggerRect.top - subRect.height - 8);
        }
        const left = Math.min(
          Math.max(12, triggerRect.left),
          Math.max(12, window.innerWidth - subRect.width - 12)
        );
        submenu.style.top = `${top}px`;
        submenu.style.left = `${left}px`;
      } else {
        submenu.style.top = "";
        submenu.style.left = "";
      }
    };

    menu.addEventListener("toggle", handleMenuToggle);
    submenu.addEventListener("toggle", handleSubmenuToggle);
    return () => {
      menu.removeEventListener("toggle", handleMenuToggle);
      submenu.removeEventListener("toggle", handleSubmenuToggle);
    };
  }, []);

  const handleServicesPointerEnter = (e) => {
    if (!wideRef.current) return;
    if (e.pointerType === "touch") return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const submenu = servicesMenuRef.current;
    const trigger = servicesTriggerRef.current;
    if (!submenu || !trigger) return;
    try {
      if (!submenu.matches(":popover-open")) {
        hoverPreviewRef.current = true;
        submenu.showPopover?.({ source: trigger });
      }
    } catch {
      try {
        submenu.showPopover?.();
      } catch {
        // noop
      }
    }
  };

  const handleServicesPointerLeave = (e) => {
    if (!wideRef.current || e.pointerType === "touch") return;
    const submenu = servicesMenuRef.current;
    if (!submenu || !hoverPreviewRef.current) return;
    try {
      if (submenu.matches(":popover-open")) {
        submenu.hidePopover?.();
      }
    } catch {
      // noop
    }
    hoverPreviewRef.current = false;
  };

  const handleServicesTriggerClick = (e) => {
    const submenu = servicesMenuRef.current;
    if (!submenu) return;

    if (wideRef.current) {
      if (hoverPreviewRef.current) {
        hoverPreviewRef.current = false;
        e.preventDefault();
        return;
      }
      return;
    }

    // Narrow layout inline disclosure
    e.preventDefault();
    const nextOpen = submenu.hidden;
    submenu.hidden = !nextOpen;
    setServicesOpen(nextOpen);
  };

  const handleServicesFocusOut = (e) => {
    if (!wideRef.current) return;
    const container = servicesLiRef.current;
    const submenu = servicesMenuRef.current;
    if (!container || !submenu) return;
    if (e.relatedTarget && !container.contains(e.relatedTarget)) {
      try {
        if (submenu.matches(":popover-open")) {
          submenu.hidePopover?.();
        }
      } catch {
        // noop
      }
      hoverPreviewRef.current = false;
      setServicesOpen(false);
    }
  };

  const closeMenus = () => {
    try {
      if (servicesMenuRef.current?.matches?.(":popover-open")) {
        servicesMenuRef.current.hidePopover?.();
      }
      if (menuRef.current?.matches?.(":popover-open")) {
        menuRef.current.hidePopover?.();
      }
    } catch {
      // noop
    }
    hoverPreviewRef.current = false;
    setServicesOpen(false);
    setMobileMenuOpen(false);
  };

  const isServicesActive = pathname?.startsWith("/services");

  return (
    <header
      ref={headerRef}
      className="site-header"
      data-scrolled={isScrolled ? "true" : "false"}
    >
      {/* Subtle top verification bar on wide viewports */}
      <div className="hidden border-b border-slate-800 bg-[#0d1117] text-xs text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-1.5">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verified Full-Time Crews &bull; 100% Transit Insured
            </span>
            <span className="text-slate-500">|</span>
            <span>4.9/5 Rated across 2,480+ Verified Relocations</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-300">{COMPANY.hours}</span>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#ff6b78] transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div ref={innerRef} className="header-inner">
        <Link
          href="/"
          className="group inline-flex items-center text-left no-underline transition-opacity hover:opacity-95"
          aria-label="Trans V Relocation home"
        >
          <BrandLogo
            size="md"
            theme="light"
            subtitle="YOUR GOODS, OUR RESPONSIBILITY."
          />
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 text-[#d90416]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-[#111827]" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu">
            {/* Mobile-only header strip inside popover */}
            <li className="mobile-only-menu-item mb-1 flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>100% Insured &bull; 4.9&#9733;</span>
                </span>
              </div>
              <button
                type="button"
                popoverTarget="site-menu"
                popoverTargetAction="hide"
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>

            <li>
              <Link
                href="/"
                className="nav-link w-full justify-between"
                aria-current={pathname === "/" ? "page" : undefined}
                onClick={closeMenus}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`mobile-only-menu-item flex h-8 w-8 items-center justify-center rounded-lg ${
                      pathname === "/"
                        ? "bg-[#d90416] text-white"
                        : "bg-slate-100 text-[#111827]"
                    }`}
                  >
                    <Home className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Home</span>
                </span>
                <ChevronRight
                  className="mobile-only-menu-item h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
              </Link>
            </li>

            <li
              ref={servicesLiRef}
              className="nav-dropdown"
              onPointerEnter={handleServicesPointerEnter}
              onPointerLeave={handleServicesPointerLeave}
              onBlur={handleServicesFocusOut}
            >
              <button
                ref={servicesTriggerRef}
                type="button"
                className="dropdown-trigger w-full justify-between"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                aria-current={isServicesActive ? "page" : undefined}
                popoverTarget={isWide ? "services-menu" : undefined}
                onClick={handleServicesTriggerClick}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`mobile-only-menu-item flex h-8 w-8 items-center justify-center rounded-lg ${
                      isServicesActive || servicesOpen
                        ? "bg-[#d90416] text-white"
                        : "bg-slate-100 text-[#111827]"
                    }`}
                  >
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Our Services</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    servicesOpen ? "rotate-180 text-[#d90416]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <ul
                id="services-menu"
                ref={servicesMenuRef}
                className="dropdown-list"
              >
                {SERVICES.map((service) => {
                  const href = `/services/${service.slug}`;
                  const active = pathname === href;
                  return (
                    <li key={service.slug}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={closeMenus}
                        className={`group flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm no-underline transition-colors ${
                          active
                            ? "bg-red-50 text-[#111827] ring-1 ring-red-200"
                            : "text-slate-700 hover:bg-white hover:text-[#111827]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            active
                              ? "bg-[#d90416] text-white"
                              : "bg-white text-[#111827] ring-1 ring-slate-200 group-hover:bg-[#d90416] group-hover:text-white group-hover:ring-[#d90416]"
                          }`}
                        >
                          <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        </span>
                        <span className="flex min-w-0 flex-col whitespace-normal">
                          <span className="font-semibold text-[#111827]">
                            {service.shortTitle}
                          </span>
                          <span className="text-xs text-slate-500">
                            {service.category} &bull; {service.turnaround}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li className="col-span-full mt-1 border-t border-slate-200/80 pt-2">
                  <Link
                    href="/services"
                    onClick={closeMenus}
                    className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#111827] no-underline ring-1 ring-slate-200 transition-colors hover:bg-slate-100"
                  >
                    <span>Explore all 8 relocation &amp; storage services</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link
                href="/clients"
                className="nav-link w-full justify-between"
                aria-current={pathname === "/clients" ? "page" : undefined}
                onClick={closeMenus}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`mobile-only-menu-item flex h-8 w-8 items-center justify-center rounded-lg ${
                      pathname === "/clients"
                        ? "bg-[#d90416] text-white"
                        : "bg-slate-100 text-[#111827]"
                    }`}
                  >
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Our Clients</span>
                </span>
                <ChevronRight
                  className="mobile-only-menu-item h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="nav-link w-full justify-between"
                aria-current={pathname === "/contact" ? "page" : undefined}
                onClick={closeMenus}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`mobile-only-menu-item flex h-8 w-8 items-center justify-center rounded-lg ${
                      pathname === "/contact"
                        ? "bg-[#d90416] text-white"
                        : "bg-slate-100 text-[#111827]"
                    }`}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>Contact Us</span>
                </span>
                <ChevronRight
                  className="mobile-only-menu-item h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
              </Link>
            </li>

            <li className="nav-cta-row mt-2 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-[#111827] no-underline transition-colors hover:bg-slate-100 lg:hidden xl:inline-flex"
              >
                <Phone className="h-4 w-4 text-[#d90416]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <Link
                href="/#quote"
                onClick={closeMenus}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#d90416] px-4 py-2 text-sm font-bold text-white no-underline shadow-sm transition-all hover:bg-[#b00312]"
              >
                Get Free Quote
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
