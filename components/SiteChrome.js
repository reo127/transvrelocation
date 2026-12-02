"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "@/components/Header";
import SiteFooter from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return (
      <main id="main-content" tabIndex={-1} className="min-h-dvh flex-1 bg-[#f1f5f9] outline-none">
        {children}
      </main>
    );
  }

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
