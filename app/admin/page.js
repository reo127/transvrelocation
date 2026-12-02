import { Suspense } from "react";
import { getAdminSession } from "@/lib/adminAuth";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata = {
  title: "Admin — Enquiries & Leads",
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminSessionGate() {
  const session = await getAdminSession();
  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      initialUsername={session?.sub || ""}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-5 py-16 text-center text-sm font-semibold text-slate-600">
          Loading TransV Admin Command Center...
        </div>
      }
    >
      <AdminSessionGate />
    </Suspense>
  );
}
