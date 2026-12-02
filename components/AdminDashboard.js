"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  IndianRupee,
  Loader2,
  LogOut,
  MessageCircle,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import { SERVICES } from "@/data/siteData";
import BrandLogo from "@/components/BrandLogo";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

function formatInr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function getMonthRange(monthsAgo = 0) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() - monthsAgo;
  const start = new Date(year, month, 1);
  const end = monthsAgo === 0 ? now : new Date(year, month + 1, 0);
  const toYmd = (dt) => {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const d = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };
  return { from: toYmd(start), to: toYmd(end) };
}

function getSelectedDaysInfo(dateFrom, dateTo) {
  if (!dateFrom && !dateTo) {
    return { label: "All Time", daysText: "All dates included" };
  }
  if (dateFrom && dateTo) {
    const start = new Date(`${dateFrom}T00:00:00`);
    const end = new Date(`${dateTo}T00:00:00`);
    const diff = Math.round((end - start) / 86400000) + 1;
    const days = Math.max(1, diff);
    return {
      label: `${days} ${days === 1 ? "day" : "days"} selected`,
      daysText: `${dateFrom} → ${dateTo}`,
    };
  }
  return {
    label: dateFrom ? `From ${dateFrom}` : `Until ${dateTo}`,
    daysText: "Custom open range",
  };
}

function InlineAmountEditor({ leadId, initialAmount, onSave }) {
  const [val, setVal] = useState(initialAmount > 0 ? String(initialAmount) : "");
  const [saving, setSaving] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);

  const normalizedInitial = initialAmount > 0 ? String(initialAmount) : "";
  const isDirty = val.replace(/[^0-9]/g, "") !== normalizedInitial;

  const commitSave = async () => {
    if (saving) return;
    setSaving(true);
    setSavedFlag(false);
    const ok = await onSave(leadId, val);
    setSaving(false);
    if (ok) {
      setSavedFlag(true);
      setTimeout(() => setSavedFlag(false), 1800);
    }
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative flex-1">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500"
        >
          &#8377;
        </span>
        <input
          type="text"
          inputMode="numeric"
          aria-label="Closed or quoted amount in rupees"
          value={val}
          onChange={(e) => setVal(e.target.value.replace(/[^0-9]/g, ""))}
          onBlur={() => {
            if (isDirty) commitSave();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitSave();
            }
          }}
          placeholder="Amount"
          className="min-h-[38px] w-28 rounded-lg border border-slate-300 bg-white pl-6 pr-2 font-mono text-xs font-bold text-[#111827] focus:border-[#111827] focus:outline-none lg:min-h-[34px]"
        />
      </div>
      <button
        type="button"
        onClick={commitSave}
        disabled={saving || (!isDirty && !val)}
        aria-label="Save lead amount"
        className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg px-2 text-xs font-bold transition-colors lg:min-h-[34px] lg:min-w-[34px] ${
          savedFlag
            ? "bg-emerald-600 text-white"
            : isDirty
              ? "bg-[#d90416] text-white hover:bg-[#b00312]"
              : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
        }`}
      >
        {saving ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

function getPaginationRange(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) pages.push("ellipsis-left");
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < totalPages - 1) pages.push("ellipsis-right");
  pages.push(totalPages);
  return pages;
}

function getIsoDateOffset(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const STATUS_OPTIONS = [
  { value: "new", label: "New Lead", badge: "bg-red-100 text-[#b00312] ring-red-200" },
  { value: "contacted", label: "Contacted", badge: "bg-sky-100 text-sky-800 ring-sky-200" },
  { value: "survey_scheduled", label: "Survey Scheduled", badge: "bg-indigo-100 text-indigo-800 ring-indigo-200" },
  { value: "quoted", label: "Quoted", badge: "bg-amber-100 text-amber-800 ring-amber-200" },
  { value: "won", label: "Won / Booked", badge: "bg-emerald-100 text-emerald-800 ring-emerald-200" },
  { value: "lost", label: "Lost", badge: "bg-slate-200 text-slate-700 ring-slate-300" },
];

const PRIORITY_OPTIONS = [
  { value: "normal", label: "Normal", badge: "bg-slate-100 text-slate-700" },
  { value: "high", label: "High", badge: "bg-amber-100 text-amber-800" },
  { value: "urgent", label: "Urgent", badge: "bg-red-100 text-red-800" },
];

function getStatusMeta(status) {
  return STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
}

function getPriorityMeta(priority) {
  return PRIORITY_OPTIONS.find((p) => p.value === priority) || PRIORITY_OPTIONS[0];
}

function getChannelBadge(channel) {
  switch (channel) {
    case "Google Ads":
      return "bg-blue-50 text-blue-800 ring-1 ring-blue-200";
    case "Meta Ads":
      return "bg-fuchsia-50 text-fuchsia-800 ring-1 ring-fuchsia-200";
    case "Phone / Manual":
      return "bg-teal-50 text-teal-800 ring-1 ring-teal-200";
    case "Other Campaign":
      return "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
    default:
      return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
  }
}

function formatDateTime(iso) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function buildWhatsAppLink(lead) {
  const digits = String(lead.phone || "").replace(/\D/g, "");
  const route =
    lead.origin && lead.destination
      ? ` from ${lead.origin} to ${lead.destination}`
      : "";
  const text = `Hi ${lead.name}, thank you for contacting TransV Relocation (Ref: ${lead.referenceId}) regarding your ${lead.serviceType}${route}. Our Move Captain is ready to share your estimate.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function AdminDashboard({ initialAuthenticated, initialUsername }) {
  const uid = useId();
  const detailDialogRef = useRef(null);
  const manualDialogRef = useRef(null);
  const deleteDialogRef = useRef(null);
  const reviewDialogRef = useRef(null);
  const deleteReviewDialogRef = useRef(null);

  const [activeTab, setActiveTab] = useState("leads"); // "leads" | "reviews"
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState(initialUsername || "");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Reviews CRM State
  const [reviewsList, setReviewsList] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [reviewSearch, setReviewSearch] = useState("");
  const [editingReview, setEditingReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    name: "",
    role: "",
    service: "Home Relocation",
    route: "",
    rating: 5,
    verifiedVia: "Verified Client",
    date: "",
    quote: "",
    isPublished: true,
  });
  const [savingReview, setSavingReview] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [deletingReview, setDeletingReview] = useState(false);

  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({
    totalCount: 0,
    newCount: 0,
    todayCount: 0,
    googleAdsCount: 0,
    metaAdsCount: 0,
    wonCount: 0,
    quotedCount: 0,
    conversionRate: 0,
  });
  const [periodStats, setPeriodStats] = useState({
    leadsCame: 0,
    closedWonCount: 0,
    lostCount: 0,
    quotedCount: 0,
    activeCount: 0,
    moneyMade: 0,
    moneyMadeDealsCount: 0,
    pipelineAmount: 0,
    lostAmount: 0,
    googleAdsInRange: 0,
    metaAdsInRange: 0,
    winRate: 0,
  });
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [fetchError, setFetchError] = useState("");

  // Filters & Pagination (default calendar range to This Month for instant month-end revenue view? Let's default to All Time or This Month — actually All Time with one-click This Month / Last Month / 7d / Custom Calendar ensures newly submitted leads are ALWAYS visible immediately while Month-End totals are 1 click away!)
  const [statusFilter, setStatusFilter] = useState("all");
  const [revenueView, setRevenueView] = useState("all"); // all | money_made | active
  const [channelFilter, setChannelFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [jumpPageInput, setJumpPageInput] = useState("");
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 25,
    totalFiltered: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  });

  // Active modals
  const [selectedLead, setSelectedLead] = useState(null);
  const [editForm, setEditForm] = useState({
    status: "new",
    priority: "normal",
    quotedAmount: "",
    assignedTo: "",
    adminNotes: "",
  });
  const [savingLead, setSavingLead] = useState(false);
  const [saveNotice, setSaveNotice] = useState("");

  const [leadToDelete, setLeadToDelete] = useState(null);
  const [deletingLead, setDeletingLead] = useState(false);

  const [manualSaving, setManualSaving] = useState(false);
  const [manualError, setManualError] = useState("");

  // Debounce search input (300ms) and reset to page 1 on change
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const buildFilterQueryParams = useCallback(
    (includePagination = true) => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (revenueView !== "all") params.set("revenueView", revenueView);
      if (channelFilter !== "all") params.set("adChannel", channelFilter);
      if (serviceFilter !== "all") params.set("serviceType", serviceFilter);
      if (priorityFilter !== "all") params.set("priority", priorityFilter);
      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);
      if (sortOrder !== "newest") params.set("sort", sortOrder);
      if (debouncedQuery) params.set("q", debouncedQuery);
      if (includePagination) {
        params.set("page", String(page));
        params.set("pageSize", String(pageSize));
      }
      return params;
    },
    [
      statusFilter,
      revenueView,
      channelFilter,
      serviceFilter,
      priorityFilter,
      dateFrom,
      dateTo,
      sortOrder,
      debouncedQuery,
      page,
      pageSize,
    ]
  );

  const loadLeadsFromApi = useCallback(async () => {
    const params = buildFilterQueryParams(true);

    const res = await fetch(`/api/leads?${params.toString()}`, {
      cache: "no-store",
    });

    if (res.status === 401) {
      return { unauthorized: true };
    }

    const data = await res.json();
    if (!res.ok || !data.ok) {
      return { error: data.error || "Failed to load enquiries." };
    }

    return {
      leads: data.leads || [],
      stats: data.stats,
      periodStats: data.periodStats,
      pagination: data.pagination,
    };
  }, [buildFilterQueryParams]);

  const fetchLeads = useCallback(async () => {
    if (!authenticated) return;
    setLoadingLeads(true);
    setFetchError("");
    try {
      const result = await loadLeadsFromApi();
      if (result.unauthorized) {
        setAuthenticated(false);
        return;
      }
      if (result.error) {
        setFetchError(result.error);
        return;
      }
      setLeads(result.leads);
      if (result.stats) setStats(result.stats);
      if (result.periodStats) setPeriodStats(result.periodStats);
      if (result.pagination) setPagination(result.pagination);
    } catch {
      setFetchError("Network error while connecting to leads API.");
    } finally {
      setLoadingLeads(false);
    }
  }, [authenticated, loadLeadsFromApi]);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;

    loadLeadsFromApi()
      .then((result) => {
        if (cancelled) return;
        if (result.unauthorized) {
          setAuthenticated(false);
          return;
        }
        if (result.error) {
          setFetchError(result.error);
          return;
        }
        setFetchError("");
        setLeads(result.leads);
        if (result.stats) setStats(result.stats);
        if (result.periodStats) setPeriodStats(result.periodStats);
        if (result.pagination) setPagination(result.pagination);
      })
      .catch(() => {
        if (!cancelled) {
          setFetchError("Network error while connecting to leads API.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [authenticated, loadLeadsFromApi]);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;

    fetch("/api/reviews?admin=1", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.ok && Array.isArray(data.reviews)) {
          setReviewsList(data.reviews);
        }
      })
      .catch(() => {
        // Non-fatal
      });

    return () => {
      cancelled = true;
    };
  }, [authenticated]);

  const fetchReviews = useCallback(async () => {
    if (!authenticated) return;
    setLoadingReviews(true);
    try {
      const res = await fetch("/api/reviews?admin=1", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        setReviewsList(data.reviews || []);
      }
    } finally {
      setLoadingReviews(false);
    }
  }, [authenticated]);

  const openNewReviewModal = () => {
    setEditingReview(null);
    setReviewError("");
    setReviewForm({
      name: "",
      role: "",
      service: "Home Relocation",
      route: "",
      rating: 5,
      verifiedVia: "Verified Client",
      date: "",
      quote: "",
      isPublished: true,
    });
    reviewDialogRef.current?.showModal();
  };

  const openEditReviewModal = (review) => {
    setEditingReview(review);
    setReviewError("");
    setReviewForm({
      name: review.name || "",
      role: review.role || "",
      service: review.service || "Home Relocation",
      route: review.route || "",
      rating: Number(review.rating) || 5,
      verifiedVia: review.verifiedVia || "Verified Client",
      date: review.date || "",
      quote: review.quote || "",
      isPublished: review.isPublished !== false,
    });
    reviewDialogRef.current?.showModal();
  };

  const handleSaveReview = async (e) => {
    e.preventDefault();
    setReviewError("");
    setSavingReview(true);
    try {
      const isEditing = Boolean(editingReview?.id);
      const url = isEditing ? `/api/reviews/${editingReview.id}` : "/api/reviews";
      const method = isEditing ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewForm),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setReviewError(data.error || "Unable to save review.");
        return;
      }
      reviewDialogRef.current?.close();
      fetchReviews();
    } catch {
      setReviewError("Network error while saving review.");
    } finally {
      setSavingReview(false);
    }
  };

  const toggleReviewVisibility = async (review) => {
    const nextPublished = !review.isPublished;
    const res = await fetch(`/api/reviews/${review.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: nextPublished }),
    });
    if (res.ok) {
      setReviewsList((prev) =>
        prev.map((r) => (r.id === review.id ? { ...r, isPublished: nextPublished } : r))
      );
    }
  };

  const confirmDeleteReview = async () => {
    if (!reviewToDelete) return;
    setDeletingReview(true);
    try {
      const res = await fetch(`/api/reviews/${reviewToDelete.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setReviewsList((prev) => prev.filter((r) => r.id !== reviewToDelete.id));
        deleteReviewDialogRef.current?.close();
        setReviewToDelete(null);
      }
    } finally {
      setDeletingReview(false);
    }
  };

  const filteredReviews = useMemo(() => {
    const q = reviewSearch.trim().toLowerCase();
    if (!q) return reviewsList;
    return reviewsList.filter(
      (r) =>
        r.name?.toLowerCase().includes(q) ||
        r.service?.toLowerCase().includes(q) ||
        r.route?.toLowerCase().includes(q) ||
        r.quote?.toLowerCase().includes(q)
    );
  }, [reviewsList, reviewSearch]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Invalid credentials.");
        return;
      }
      setUsername(data.username);
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to sign in right now. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
  };

  const openLeadDetail = (lead) => {
    setSelectedLead(lead);
    setEditForm({
      status: lead.status || "new",
      priority: lead.priority || "normal",
      quotedAmount: lead.quotedAmount || "",
      assignedTo: lead.assignedTo || "",
      adminNotes: lead.adminNotes || "",
    });
    setSaveNotice("");
    detailDialogRef.current?.showModal();
  };

  const handleSaveLead = async (e) => {
    e.preventDefault();
    if (!selectedLead) return;
    setSavingLead(true);
    setSaveNotice("");
    try {
      const res = await fetch(`/api/leads/${selectedLead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSaveNotice(data.error || "Could not update lead.");
        return;
      }
      setSelectedLead(data.lead);
      setLeads((prev) => prev.map((l) => (l.id === data.lead.id ? data.lead : l)));
      setSaveNotice("Saved to MongoDB Atlas.");
      fetchLeads();
    } catch {
      setSaveNotice("Network error while saving.");
    } finally {
      setSavingLead(false);
    }
  };

  const quickStatusChange = async (leadId, newStatus) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setLeads((prev) => prev.map((l) => (l.id === leadId ? data.lead : l)));
        fetchLeads();
      }
    } catch {
      // ignore quick toggle transient error
    }
  };

  const quickAmountSave = async (leadId, rawAmount) => {
    try {
      const targetLead = leads.find((l) => l.id === leadId);
      const numeric = Number.parseInt(String(rawAmount || "").replace(/[^0-9]/g, ""), 10) || 0;
      const payload = { closedAmount: rawAmount };
      if (
        numeric > 0 &&
        targetLead &&
        (targetLead.status === "new" || targetLead.status === "contacted")
      ) {
        payload.status = "won";
      }

      const res = await fetch(`/api/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setLeads((prev) => prev.map((l) => (l.id === leadId ? data.lead : l)));
        fetchLeads();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const requestDeleteLead = (lead) => {
    setLeadToDelete(lead);
    deleteDialogRef.current?.showModal();
  };

  const confirmDeleteLead = async () => {
    if (!leadToDelete) return;
    setDeletingLead(true);
    try {
      const res = await fetch(`/api/leads/${leadToDelete.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== leadToDelete.id));
        if (selectedLead?.id === leadToDelete.id) {
          detailDialogRef.current?.close();
          setSelectedLead(null);
        }
        deleteDialogRef.current?.close();
        setLeadToDelete(null);
        fetchLeads();
      }
    } finally {
      setDeletingLead(false);
    }
  };

  const handleManualCreate = async (e) => {
    e.preventDefault();
    setManualError("");
    setManualSaving(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          phone: fd.get("phone"),
          email: fd.get("email"),
          serviceType: fd.get("serviceType"),
          origin: fd.get("origin"),
          destination: fd.get("destination"),
          moveDate: fd.get("moveDate"),
          notes: fd.get("notes"),
          quotedAmount: fd.get("quotedAmount"),
          assignedTo: fd.get("assignedTo"),
          priority: fd.get("priority"),
          formLocation: "Manual Admin Entry",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setManualError(data.error || "Unable to save lead.");
        return;
      }
      e.currentTarget.reset();
      manualDialogRef.current?.close();
      fetchLeads();
    } catch {
      setManualError("Network error while creating lead.");
    } finally {
      setManualSaving(false);
    }
  };

  const exportCsv = () => {
    const params = buildFilterQueryParams(false);
    params.set("export", "csv");
    const link = document.createElement("a");
    link.href = `/api/leads?${params.toString()}`;
    link.download = `transv-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
  };

  const hasActiveFilters =
    statusFilter !== "all" ||
    revenueView !== "all" ||
    channelFilter !== "all" ||
    serviceFilter !== "all" ||
    priorityFilter !== "all" ||
    Boolean(dateFrom) ||
    Boolean(dateTo) ||
    sortOrder !== "newest" ||
    Boolean(searchInput);

  const resetAllFilters = () => {
    setStatusFilter("all");
    setRevenueView("all");
    setChannelFilter("all");
    setServiceFilter("all");
    setPriorityFilter("all");
    setDateFrom("");
    setDateTo("");
    setSortOrder("newest");
    setSearchInput("");
    setDebouncedQuery("");
    setPage(1);
  };

  const selectedDaysInfo = useMemo(
    () => getSelectedDaysInfo(dateFrom, dateTo),
    [dateFrom, dateTo]
  );

  const visibleCountLabel = useMemo(() => {
    if (pagination.totalFiltered === 0) return "0 matching enquiries";
    const start = (pagination.page - 1) * pagination.pageSize + 1;
    const end = Math.min(pagination.page * pagination.pageSize, pagination.totalFiltered);
    return `Showing ${start}–${end} of ${pagination.totalFiltered.toLocaleString("en-IN")} matching enquiries`;
  }, [pagination]);

  const pageNumbers = useMemo(
    () => getPaginationRange(pagination.page, pagination.totalPages),
    [pagination.page, pagination.totalPages]
  );

  // --------------------------------------------------------------------------
  // Sign-In Screen (standalone Admin chrome, no customer footer/banners)
  // --------------------------------------------------------------------------
  if (!authenticated) {
    return (
      <div className="min-h-dvh bg-[#f1f5f9]">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
            <BrandLogo size="sm" theme="light" subtitle="ADMIN PORTAL" />
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#111827] no-underline transition-colors hover:bg-slate-100"
            >
              <span>&larr; View Website</span>
            </Link>
          </div>
        </header>

        <section className="mx-auto flex min-h-[calc(100dvh-4.5rem)] max-w-md items-center px-4 py-10 sm:px-5">
          <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#b00312]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>TransV Admin Portal</span>
            </div>
            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111827]">
              Sign in to Leads Command Center
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              View Google &amp; Meta Ads enquiries, manage quotes, and track conversions.
            </p>

            {authError ? (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {authError}
              </div>
            ) : null}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor={`${uid}-admin-email`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Admin Email
                </label>
                <input
                  id={`${uid}-admin-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="akash@transvrelocation.com"
                  className="lead-control"
                />
              </div>

              <div>
                <label
                  htmlFor={`${uid}-admin-pass`}
                  className="mb-1.5 block text-sm font-semibold text-slate-800"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id={`${uid}-admin-pass`}
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    className="lead-control pr-12"
                  />
                  <button
                    type="button"
                    aria-pressed={showPassword}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-1 flex min-w-[44px] items-center justify-center rounded-lg text-slate-500 hover:text-[#111827]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1f2937] disabled:opacity-70"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Access Admin Dashboard</span>
                )}
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // Authenticated Admin Dashboard (Responsive Mobile Cards + Desktop Table)
  // --------------------------------------------------------------------------
  return (
    <div className="min-h-dvh bg-[#f1f5f9] pb-12">
      {/* Minimal Admin Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <BrandLogo
            size="sm"
            theme="light"
            subtitle={`CRM • ${username || "akash@transvrelocation.com"}`}
          />

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-[#111827] no-underline transition-colors hover:bg-slate-100"
            >
              <span className="hidden sm:inline">&larr; View Website</span>
              <span className="sm:hidden">Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-[#b00312] transition-colors hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-7">
        {/* Section Tab Switcher: Leads vs Reviews */}
        <div
          role="tablist"
          aria-label="Admin workspace sections"
          className="mb-5 inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "leads"}
            onClick={() => setActiveTab("leads")}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
              activeTab === "leads"
                ? "bg-[#111827] text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#111827]"
            }`}
          >
            <span>Enquiries &amp; Leads</span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                activeTab === "leads"
                  ? "bg-[#d90416] text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {stats.totalCount}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reviews"}
            onClick={() => setActiveTab("reviews")}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
              activeTab === "reviews"
                ? "bg-[#111827] text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-[#111827]"
            }`}
          >
            <span>Customer Reviews</span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                activeTab === "reviews"
                  ? "bg-[#d90416] text-white"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {reviewsList.length}
            </span>
          </button>
        </div>

        {activeTab === "reviews" ? (
          <div>
            {/* Reviews Command Banner */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0d1117] p-5 text-white shadow-lg sm:p-6 lg:flex-row lg:items-center">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                  <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">MongoDB Atlas Live &bull; transvrelocation.reviews</span>
                </span>
                <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
                  Customer Reviews &amp; Testimonials Manager
                </h1>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Edit, hide, add, or remove any website review—including new customer-uploaded reviews.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={openNewReviewModal}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#d90416] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#b00312]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Review</span>
                </button>
                <button
                  type="button"
                  onClick={fetchReviews}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loadingReviews ? "animate-spin" : ""}`}
                    aria-hidden="true"
                  />
                  <span>Refresh</span>
                </button>
              </div>
            </div>

            {/* Review Search */}
            <search className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
              <label htmlFor={`${uid}-review-search`} className="mb-1 block text-xs font-bold text-slate-600">
                Search Reviews
              </label>
              <div className="relative max-w-md">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id={`${uid}-review-search`}
                  type="search"
                  value={reviewSearch}
                  onChange={(e) => setReviewSearch(e.target.value)}
                  placeholder="Search by customer name, service, route, or text..."
                  className="lead-control pl-9"
                />
              </div>
            </search>

            {/* Reviews Grid */}
            <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs ${
                    review.isPublished ? "border-slate-200" : "border-amber-300 bg-amber-50/40"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${review.rating} stars`}>
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          review.isPublished
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {review.isPublished ? "Published" : "Hidden"}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-[#111827]">{review.name}</p>
                        <p className="text-xs text-slate-500">{review.role}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                        <BadgeCheck className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                        {review.verifiedVia}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-semibold text-slate-600">
                      {review.service}
                      {review.route ? ` • ${review.route}` : ""}
                      {review.date ? ` • ${review.date}` : ""}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openEditReviewModal(review)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#111827] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1f2937]"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleReviewVisibility(review)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        {review.isPublished ? "Hide" : "Publish"}
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete review by ${review.name}`}
                        onClick={() => {
                          setReviewToDelete(review);
                          deleteReviewDialogRef.current?.showModal();
                        }}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-[#b00312] hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Command Banner */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#0d1117] p-5 text-white shadow-lg sm:p-6 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-400/30">
              <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">MongoDB Atlas Live &bull; transvrelocation.leads</span>
            </span>
            <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
              Enquiries &amp; Ad Leads Command Center
            </h1>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              All quote &amp; contact form leads across every page sync here in real time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => {
                setManualError("");
                manualDialogRef.current?.showModal();
              }}
              className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#d90416] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#b00312] sm:col-span-1"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Phone Lead</span>
            </button>

            <button
              type="button"
              onClick={exportCsv}
              disabled={pagination.totalFiltered === 0}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15 disabled:opacity-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              onClick={fetchLeads}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <RefreshCw
                className={`h-4 w-4 ${loadingLeads ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Calendar Date Range Bar for Month-End & Multi-Day Reporting */}
        <section
          aria-label="Calendar date range and month-end revenue filter"
          className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-5"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                  <Calendar className="h-4 w-4 text-[#d90416]" aria-hidden="true" />
                  <span>Select Calendar Days</span>
                </span>
                <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#b00312] ring-1 ring-red-200">
                  {selectedDaysInfo.label}
                </span>
                <span className="text-xs text-slate-500">{selectedDaysInfo.daysText}</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const today = getIsoDateOffset(0);
                    setDateFrom(today);
                    setDateTo(today);
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDateFrom(getIsoDateOffset(-6));
                    setDateTo(getIsoDateOffset(0));
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Last 7 Days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const range = getMonthRange(0);
                    setDateFrom(range.from);
                    setDateTo(range.to);
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-bold text-[#b00312] hover:bg-red-100"
                >
                  This Month
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const range = getMonthRange(1);
                    setDateFrom(range.from);
                    setDateTo(range.to);
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Last Month
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDateFrom(getIsoDateOffset(-29));
                    setDateTo(getIsoDateOffset(0));
                    setPage(1);
                  }}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Last 30 Days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDateFrom("");
                    setDateTo("");
                    setPage(1);
                  }}
                  className={`min-h-[36px] rounded-lg border px-3 text-xs font-bold ${
                    !dateFrom && !dateTo
                      ? "border-[#111827] bg-[#111827] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  All Time
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:w-auto">
              <div>
                <label htmlFor={`${uid}-cal-from`} className="mb-1 block text-xs font-bold text-slate-600">
                  From Date
                </label>
                <input
                  id={`${uid}-cal-from`}
                  type="date"
                  value={dateFrom}
                  onChange={(e) => {
                    setDateFrom(e.target.value);
                    setPage(1);
                  }}
                  className="lead-control min-h-[42px]"
                />
              </div>
              <div>
                <label htmlFor={`${uid}-cal-to`} className="mb-1 block text-xs font-bold text-slate-600">
                  To Date
                </label>
                <input
                  id={`${uid}-cal-to`}
                  type="date"
                  value={dateTo}
                  onChange={(e) => {
                    setDateTo(e.target.value);
                    setPage(1);
                  }}
                  className="lead-control min-h-[42px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Period / Month-End Performance & Revenue Summary */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          <div className="rounded-2xl border border-emerald-300 bg-emerald-50/80 p-4 shadow-2xs">
            <p className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
              <span>Money Made</span>
              <IndianRupee className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            </p>
            <p className="mt-1 font-mono text-xl font-extrabold text-emerald-950 sm:text-2xl">
              {formatInr(periodStats.moneyMade)}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-emerald-800">
              {periodStats.moneyMadeDealsCount} paid closed deals
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <span>Closed / Won</span>
              <TrendingUp className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#111827]">
              {periodStats.closedWonCount}{" "}
              <span className="text-xs font-bold text-emerald-700">({periodStats.winRate}%)</span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Total all-time won: {stats.wonCount}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Leads Came
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#111827]">
              {periodStats.leadsCame}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Google: {periodStats.googleAdsInRange} &bull; Meta: {periodStats.metaAdsInRange}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
              Active / Quoted
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-amber-950">
              {periodStats.activeCount}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-amber-800">
              Pipeline: {formatInr(periodStats.pipelineAmount)}
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-red-200 bg-red-50/60 p-4 sm:col-span-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#b00312]">
              Lost Leads
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#b00312]">
              {periodStats.lostCount}
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-[#b00312]/80">
              Lost value: {formatInr(periodStats.lostAmount)}
            </p>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <search className="mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          {/* Quick Outcome Pills: Closed, Money Made, Lost, Lead Came */}
          <div
            role="group"
            aria-label="Quick outcome filters"
            className="mb-4 flex flex-wrap gap-2 border-b border-slate-100 pb-3.5"
          >
            {[
              { id: "all", label: "All Leads", status: "all", rev: "all" },
              { id: "new", label: "New Leads", status: "new", rev: "all" },
              { id: "active", label: "Active Pipeline", status: "all", rev: "active" },
              { id: "quoted", label: "Quoted", status: "quoted", rev: "all" },
              { id: "won", label: "Closed / Won", status: "won", rev: "all" },
              { id: "money_made", label: "Money Made (₹ > 0)", status: "all", rev: "money_made" },
              { id: "lost", label: "Lost", status: "lost", rev: "all" },
            ].map((pill) => {
              const isSelected = statusFilter === pill.status && revenueView === pill.rev;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setStatusFilter(pill.status);
                    setRevenueView(pill.rev);
                    setPage(1);
                  }}
                  className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                    isSelected
                      ? "bg-[#111827] text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor={`${uid}-search`} className="mb-1 block text-xs font-bold text-slate-600">
                Search Enquiries
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id={`${uid}-search`}
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Name, phone, email, TVR ID, city, campaign..."
                  className="lead-control pl-9"
                />
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor={`${uid}-status`} className="mb-1 block text-xs font-bold text-slate-600">
                Pipeline Status
              </label>
              <select
                id={`${uid}-status`}
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="lead-control"
              >
                <option value="all">All Statuses</option>
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor={`${uid}-channel`} className="mb-1 block text-xs font-bold text-slate-600">
                Ad Source
              </label>
              <select
                id={`${uid}-channel`}
                value={channelFilter}
                onChange={(e) => {
                  setChannelFilter(e.target.value);
                  setPage(1);
                }}
                className="lead-control"
              >
                <option value="all">All Channels</option>
                <option value="Google Ads">Google Ads</option>
                <option value="Meta Ads">Meta Ads</option>
                <option value="Direct / Organic">Direct / Organic</option>
                <option value="Other Campaign">Other Campaign</option>
                <option value="Phone / Manual">Phone / Manual</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor={`${uid}-service`} className="mb-1 block text-xs font-bold text-slate-600">
                Service Type
              </label>
              <select
                id={`${uid}-service`}
                value={serviceFilter}
                onChange={(e) => {
                  setServiceFilter(e.target.value);
                  setPage(1);
                }}
                className="lead-control"
              >
                <option value="all">All Services</option>
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.shortTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor={`${uid}-sort`} className="mb-1 block text-xs font-bold text-slate-600">
                Sort &amp; More
              </label>
              <div className="flex gap-2">
                <select
                  id={`${uid}-sort`}
                  value={sortOrder}
                  onChange={(e) => {
                    setSortOrder(e.target.value);
                    setPage(1);
                  }}
                  className="lead-control min-w-0 flex-1"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="updated">Recently Updated</option>
                  <option value="amount_desc">Highest Amount</option>
                </select>
                <button
                  type="button"
                  aria-expanded={showAdvancedFilters}
                  aria-controls={`${uid}-advanced-filters`}
                  aria-label="Toggle priority filter"
                  onClick={() => setShowAdvancedFilters((prev) => !prev)}
                  className={`inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    showAdvancedFilters || priorityFilter !== "all"
                      ? "border-[#d90416] bg-red-50 text-[#d90416]"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Expandable Priority Filter */}
          <div
            id={`${uid}-advanced-filters`}
            hidden={!showAdvancedFilters}
            className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <label htmlFor={`${uid}-priority`} className="mb-1 block text-xs font-bold text-slate-600">
                Priority Level
              </label>
              <select
                id={`${uid}-priority`}
                value={priorityFilter}
                onChange={(e) => {
                  setPriorityFilter(e.target.value);
                  setPage(1);
                }}
                className="lead-control"
              >
                <option value="all">All Priorities</option>
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-3">
              <span role="status" aria-live="polite" className="font-semibold text-slate-700">
                {loadingLeads ? "Syncing with MongoDB Atlas..." : visibleCountLabel}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[32px] font-bold text-[#d90416] hover:underline"
                >
                  Reset all filters
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor={`${uid}-page-size`} className="font-semibold text-slate-600">
                Per page:
              </label>
              <select
                id={`${uid}-page-size`}
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="min-h-[34px] rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#111827]"
              >
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </search>

        {fetchError ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {fetchError}
          </div>
        ) : null}

        {/* Responsive Leads Table (Desktop Table + Mobile Stacked Cards via Container Query) */}
        <div className="mt-5">
          {leads.length === 0 && !loadingLeads ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center sm:p-12">
              <Sparkles className="mx-auto h-8 w-8 text-[#d90416]" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-extrabold text-[#111827]">
                No matching enquiries yet
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Any lead submitted from Home, Service pages, Clients, or Contact Us will appear here
                automatically.
              </p>
            </div>
          ) : (
            <div
              tabIndex={0}
              role="region"
              aria-labelledby={`${uid}-table-caption`}
              className="admin-table-wrapper shadow-xs"
            >
              <table className="admin-table">
                <caption id={`${uid}-table-caption`} className="visually-hidden">
                  Customer relocation enquiries captured from website forms and ad campaigns
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Lead / Ref</th>
                    <th scope="col">Contact</th>
                    <th scope="col">Route &amp; Date</th>
                    <th scope="col">Service &amp; Form</th>
                    <th scope="col">Ad Attribution</th>
                    <th scope="col">Status &amp; Closed Amount</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => {
                    const statusMeta = getStatusMeta(lead.status);
                    const priorityMeta = getPriorityMeta(lead.priority);
                    return (
                      <tr key={lead.id}>
                        <th scope="row">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-xs font-extrabold text-[#d90416]">
                                {lead.referenceId}
                              </span>
                              {lead.priority !== "normal" && (
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${priorityMeta.badge}`}
                                >
                                  {priorityMeta.label}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm font-extrabold text-[#111827]">
                              {lead.name}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                              {formatDateTime(lead.createdAt)}
                            </p>
                          </div>
                        </th>

                        <td data-label="Contact">
                          <div className="min-w-0 space-y-1.5">
                            <a
                              href={`tel:${lead.phone}`}
                              className="inline-flex items-center gap-1.5 font-semibold text-[#111827] no-underline hover:text-[#d90416]"
                            >
                              <Phone className="h-3.5 w-3.5 shrink-0 text-[#d90416]" aria-hidden="true" />
                              <span>{lead.phone}</span>
                            </a>
                            {lead.email ? (
                              <p className="break-all text-xs text-slate-600">{lead.email}</p>
                            ) : null}
                            <div>
                              <a
                                href={buildWhatsAppLink(lead)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 no-underline ring-1 ring-emerald-200 hover:bg-emerald-100"
                              >
                                <MessageCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </td>

                        <td data-label="Route">
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-800">
                              {lead.origin || "—"} &rarr; {lead.destination || "—"}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              Date: {lead.moveDate || "Flexible"}
                            </p>
                            {lead.notes ? (
                              <p className="mt-1 line-clamp-2 text-xs text-slate-500">{lead.notes}</p>
                            ) : null}
                          </div>
                        </td>

                        <td data-label="Service">
                          <div className="min-w-0">
                            <span className="inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-[#111827]">
                              {lead.serviceType}
                            </span>
                            <p className="mt-1 text-[11px] font-medium text-slate-500">
                              via {lead.formLocation}
                            </p>
                          </div>
                        </td>

                        <td data-label="Ad Source">
                          <div className="min-w-0 space-y-1">
                            <span
                              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getChannelBadge(
                                lead.adChannel
                              )}`}
                            >
                              {lead.adChannel}
                            </span>
                            {lead.attribution?.utmCampaign ? (
                              <p className="break-all font-mono text-[11px] text-slate-600">
                                {lead.attribution.utmCampaign}
                              </p>
                            ) : null}
                            {lead.attribution?.gclid ? (
                              <p className="font-mono text-[10px] text-blue-700">gclid attached</p>
                            ) : null}
                            {lead.attribution?.fbclid ? (
                              <p className="font-mono text-[10px] text-fuchsia-700">fbclid attached</p>
                            ) : null}
                          </div>
                        </td>

                        <td data-label="Status & Amount">
                          <div className="min-w-0 space-y-2">
                            <div>
                              <label htmlFor={`${uid}-row-status-${lead.id}`} className="visually-hidden">
                                Update status for {lead.name}
                              </label>
                              <select
                                id={`${uid}-row-status-${lead.id}`}
                                value={lead.status}
                                onChange={(e) => quickStatusChange(lead.id, e.target.value)}
                                className={`min-h-[38px] w-full max-w-[175px] rounded-lg px-2.5 py-1.5 text-xs font-bold ring-1 lg:min-h-[34px] ${statusMeta.badge}`}
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <InlineAmountEditor
                              key={`${lead.id}-${lead.closedAmount}`}
                              leadId={lead.id}
                              initialAmount={lead.closedAmount}
                              onSave={quickAmountSave}
                            />
                          </div>
                        </td>

                        <td data-label="Actions">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openLeadDetail(lead)}
                              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#111827] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1f2937] lg:min-h-[34px]"
                            >
                              Manage
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete enquiry ${lead.referenceId}`}
                              onClick={() => requestDeleteLead(lead)}
                              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700 lg:min-h-[34px] lg:min-w-[34px]"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Accessible Pagination Bar */}
          {pagination.totalFiltered > 0 && (
            <nav
              aria-label="Leads pagination"
              className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="text-xs text-slate-600">
                <span className="font-bold text-[#111827]">
                  Page {pagination.page} of {pagination.totalPages}
                </span>{" "}
                &bull; {visibleCountLabel}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage(1)}
                  aria-label="First page"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronsLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!pagination.hasPrevPage}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <div className="hidden items-center gap-1 sm:flex">
                  {pageNumbers.map((item) =>
                    typeof item === "string" ? (
                      <span
                        key={item}
                        aria-hidden="true"
                        className="px-2 text-xs font-bold text-slate-400"
                      >
                        &hellip;
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        aria-current={item === pagination.page ? "page" : undefined}
                        onClick={() => setPage(item)}
                        className={`min-h-[40px] min-w-[40px] rounded-xl px-2.5 font-mono text-xs font-bold transition-colors ${
                          item === pagination.page
                            ? "bg-[#111827] text-white shadow-xs"
                            : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  aria-label="Next page"
                  className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!pagination.hasNextPage}
                  onClick={() => setPage(pagination.totalPages)}
                  aria-label="Last page"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronsRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {pagination.totalPages > 3 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const target = Number.parseInt(jumpPageInput, 10);
                      if (!Number.isNaN(target)) {
                        setPage(Math.min(Math.max(1, target), pagination.totalPages));
                        setJumpPageInput("");
                      }
                    }}
                    className="ms-1 flex items-center gap-1.5"
                  >
                    <label htmlFor={`${uid}-jump-page`} className="visually-hidden">
                      Jump to page number
                    </label>
                    <input
                      id={`${uid}-jump-page`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={jumpPageInput}
                      onChange={(e) => setJumpPageInput(e.target.value)}
                      placeholder="Go to #"
                      className="min-h-[40px] w-20 rounded-xl border border-slate-300 bg-white px-2.5 text-xs font-semibold text-slate-900"
                    />
                    <button
                      type="submit"
                      className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-[#111827] hover:bg-slate-100"
                    >
                      Go
                    </button>
                  </form>
                )}
              </div>
            </nav>
          )}
        </div>
          </>
        )}
      </section>

      {/* Lead Detail & CRM Edit Native Modal <dialog> */}
      <dialog
        ref={detailDialogRef}
        aria-labelledby={`${uid}-detail-title`}
        className="m-auto w-[min(46rem,calc(100dvw-1.25rem))] rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        {selectedLead ? (
          <div className="max-h-[90dvh] overflow-y-auto p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs font-extrabold text-[#d90416]">
                  {selectedLead.referenceId} &bull; {selectedLead.adChannel}
                </p>
                <h1
                  id={`${uid}-detail-title`}
                  className="mt-1 text-xl font-extrabold text-[#111827] sm:text-2xl"
                >
                  {selectedLead.name}
                </h1>
                <p className="mt-0.5 text-xs text-slate-500">
                  Captured {formatDateTime(selectedLead.createdAt)} via{" "}
                  <strong className="text-slate-700">{selectedLead.formLocation}</strong>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close lead details"
                onClick={() => detailDialogRef.current?.close()}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Quick action links */}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`tel:${selectedLead.phone}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#111827] px-4 py-2 text-xs font-bold text-white no-underline hover:bg-[#1f2937]"
              >
                <Phone className="h-3.5 w-3.5 text-[#ff4d5a]" aria-hidden="true" />
                <span>Call {selectedLead.phone}</span>
              </a>
              <a
                href={buildWhatsAppLink(selectedLead)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white no-underline hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send WhatsApp Quote Intro</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {/* Enquiry Snapshot */}
            <div className="mt-5 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Service</p>
                <p className="font-bold text-[#111827]">{selectedLead.serviceType}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Email</p>
                <p className="font-medium text-slate-800">{selectedLead.email || "Not provided"}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Route</p>
                <p className="font-bold text-[#111827]">
                  {selectedLead.origin || "—"} &rarr; {selectedLead.destination || "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Tentative Date</p>
                <p className="font-medium text-slate-800">
                  {selectedLead.moveDate || "Flexible / Not specified"}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-bold uppercase text-slate-500">Customer Notes</p>
                <p className="mt-0.5 text-slate-700">{selectedLead.notes || "No additional notes"}</p>
              </div>
            </div>

            {/* Ad Attribution Metadata */}
            <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Google / Meta Ads Attribution
              </p>
              <div className="mt-2 grid gap-2 font-mono text-xs text-slate-700 sm:grid-cols-2">
                <p>Landing: {selectedLead.attribution?.landingPage || "/"}</p>
                <p>UTM Source: {selectedLead.attribution?.utmSource || "—"}</p>
                <p>UTM Medium: {selectedLead.attribution?.utmMedium || "—"}</p>
                <p>UTM Campaign: {selectedLead.attribution?.utmCampaign || "—"}</p>
                <p className="truncate">GCLID: {selectedLead.attribution?.gclid || "—"}</p>
                <p className="truncate">FBCLID: {selectedLead.attribution?.fbclid || "—"}</p>
              </div>
            </div>

            {/* CRM Update Form */}
            <form onSubmit={handleSaveLead} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${uid}-edit-status`}
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Pipeline Status
                  </label>
                  <select
                    id={`${uid}-edit-status`}
                    value={editForm.status}
                    onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value }))}
                    className="lead-control"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`${uid}-edit-priority`}
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Priority
                  </label>
                  <select
                    id={`${uid}-edit-priority`}
                    value={editForm.priority}
                    onChange={(e) => setEditForm((f) => ({ ...f, priority: e.target.value }))}
                    className="lead-control"
                  >
                    {PRIORITY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`${uid}-edit-quote`}
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Closed / Quoted Amount (&#8377;)
                  </label>
                  <input
                    id={`${uid}-edit-quote`}
                    type="text"
                    inputMode="numeric"
                    value={editForm.quotedAmount}
                    onChange={(e) =>
                      setEditForm((f) => ({
                        ...f,
                        quotedAmount: e.target.value.replace(/[^0-9]/g, ""),
                      }))
                    }
                    placeholder="e.g. 28500"
                    className="lead-control font-mono"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`${uid}-edit-owner`}
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Assigned Move Captain
                  </label>
                  <input
                    id={`${uid}-edit-owner`}
                    type="text"
                    value={editForm.assignedTo}
                    onChange={(e) => setEditForm((f) => ({ ...f, assignedTo: e.target.value }))}
                    placeholder="e.g. Arjun Verma"
                    className="lead-control"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${uid}-edit-notes`}
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Internal Follow-Up Notes
                </label>
                <textarea
                  id={`${uid}-edit-notes`}
                  rows={3}
                  value={editForm.adminNotes}
                  onChange={(e) => setEditForm((f) => ({ ...f, adminNotes: e.target.value }))}
                  placeholder="Survey notes, floor/lift access, truck size, follow-up schedule..."
                  className="lead-control"
                />
              </div>

              {saveNotice ? (
                <p
                  role="status"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{saveNotice}</span>
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => detailDialogRef.current?.close()}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingLead}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-2 text-sm font-bold text-white hover:bg-[#b00312] disabled:opacity-70"
                >
                  {savingLead ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>Save Lead Updates</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : null}
      </dialog>

      {/* Add Manual / Phone Lead Native Modal <dialog> */}
      <dialog
        ref={manualDialogRef}
        aria-labelledby={`${uid}-manual-title`}
        className="m-auto max-h-[90dvh] w-[min(38rem,calc(100dvw-1.25rem))] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 id={`${uid}-manual-title`} className="text-xl font-extrabold text-[#111827]">
              Log Phone or Walk-In Lead
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Record direct ad call enquiries into MongoDB Atlas.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close add lead dialog"
            onClick={() => manualDialogRef.current?.close()}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {manualError ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {manualError}
          </div>
        ) : null}

        <form onSubmit={handleManualCreate} className="mt-4 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-m-name`} className="mb-1 block text-xs font-bold text-slate-700">
                Customer Name *
              </label>
              <input id={`${uid}-m-name`} name="name" required minLength={2} className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-phone`} className="mb-1 block text-xs font-bold text-slate-700">
                Phone *
              </label>
              <input id={`${uid}-m-phone`} name="phone" type="tel" required minLength={7} className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-service`} className="mb-1 block text-xs font-bold text-slate-700">
                Service *
              </label>
              <select id={`${uid}-m-service`} name="serviceType" className="lead-control">
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-m-email`} className="mb-1 block text-xs font-bold text-slate-700">
                Email (Optional)
              </label>
              <input id={`${uid}-m-email`} name="email" type="email" className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-origin`} className="mb-1 block text-xs font-bold text-slate-700">
                Origin
              </label>
              <input id={`${uid}-m-origin`} name="origin" className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-dest`} className="mb-1 block text-xs font-bold text-slate-700">
                Destination
              </label>
              <input id={`${uid}-m-dest`} name="destination" className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-date`} className="mb-1 block text-xs font-bold text-slate-700">
                Move Date
              </label>
              <input id={`${uid}-m-date`} name="moveDate" type="date" className="lead-control" />
            </div>
            <div>
              <label htmlFor={`${uid}-m-prio`} className="mb-1 block text-xs font-bold text-slate-700">
                Priority
              </label>
              <select id={`${uid}-m-prio`} name="priority" defaultValue="normal" className="lead-control">
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${uid}-m-amount`} className="mb-1 block text-xs font-bold text-slate-700">
                Closed / Quoted Amount (&#8377;)
              </label>
              <input
                id={`${uid}-m-amount`}
                name="quotedAmount"
                type="text"
                inputMode="numeric"
                placeholder="e.g. 25000"
                className="lead-control font-mono"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-m-notes`} className="mb-1 block text-xs font-bold text-slate-700">
              Notes
            </label>
            <textarea id={`${uid}-m-notes`} name="notes" rows={2} className="lead-control" />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => manualDialogRef.current?.close()}
              className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={manualSaving}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-2 text-sm font-bold text-white hover:bg-[#b00312]"
            >
              {manualSaving ? "Saving..." : "Save Phone Lead"}
            </button>
          </div>
        </form>
      </dialog>

      {/* Delete Confirmation Native Modal <dialog> */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby={`${uid}-delete-title`}
        className="m-auto w-[min(28rem,calc(100dvw-1.25rem))] rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
      >
        <h1 id={`${uid}-delete-title`} className="text-lg font-extrabold text-[#111827]">
          Delete enquiry {leadToDelete?.referenceId}?
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          This permanently removes{" "}
          <strong className="text-slate-900">{leadToDelete?.name}</strong> from MongoDB Atlas.
          Use this only for test entries or spam.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={() => deleteDialogRef.current?.close()}
            className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deletingLead}
            onClick={confirmDeleteLead}
            className="min-h-[44px] rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-70"
          >
            {deletingLead ? "Deleting..." : "Delete Permanently"}
          </button>
        </div>
      </dialog>

      {/* Add / Edit Review Native Modal <dialog> */}
      <dialog
        ref={reviewDialogRef}
        aria-labelledby={`${uid}-review-edit-title`}
        className="m-auto max-h-[90dvh] w-[min(38rem,calc(100dvw-1.25rem))] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 id={`${uid}-review-edit-title`} className="text-xl font-extrabold text-[#111827]">
              {editingReview ? `Edit Review — ${editingReview.name}` : "Add Customer Review"}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Changes sync live with MongoDB Atlas and appear immediately on the website.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close review editor"
            onClick={() => reviewDialogRef.current?.close()}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {reviewError ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {reviewError}
          </div>
        ) : null}

        <form onSubmit={handleSaveReview} className="mt-4 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${uid}-re-name`} className="mb-1 block text-xs font-bold text-slate-700">
                Customer Name *
              </label>
              <input
                id={`${uid}-re-name`}
                required
                minLength={2}
                value={reviewForm.name}
                onChange={(e) => setReviewForm((f) => ({ ...f, name: e.target.value }))}
                className="lead-control"
              />
            </div>

            <div>
              <label htmlFor={`${uid}-re-role`} className="mb-1 block text-xs font-bold text-slate-700">
                Role / Subtitle
              </label>
              <input
                id={`${uid}-re-role`}
                value={reviewForm.role}
                onChange={(e) => setReviewForm((f) => ({ ...f, role: e.target.value }))}
                placeholder="e.g. VP Product, FinTech"
                className="lead-control"
              />
            </div>

            <div>
              <label htmlFor={`${uid}-re-service`} className="mb-1 block text-xs font-bold text-slate-700">
                Service
              </label>
              <select
                id={`${uid}-re-service`}
                value={reviewForm.service}
                onChange={(e) => setReviewForm((f) => ({ ...f, service: e.target.value }))}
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
              <label htmlFor={`${uid}-re-route`} className="mb-1 block text-xs font-bold text-slate-700">
                Move Route
              </label>
              <input
                id={`${uid}-re-route`}
                value={reviewForm.route}
                onChange={(e) => setReviewForm((f) => ({ ...f, route: e.target.value }))}
                placeholder="e.g. Mumbai → Bengaluru"
                className="lead-control"
              />
            </div>

            <div>
              <label htmlFor={`${uid}-re-rating`} className="mb-1 block text-xs font-bold text-slate-700">
                Star Rating
              </label>
              <select
                id={`${uid}-re-rating`}
                value={reviewForm.rating}
                onChange={(e) => setReviewForm((f) => ({ ...f, rating: Number(e.target.value) }))}
                className="lead-control"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} Stars
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${uid}-re-via`} className="mb-1 block text-xs font-bold text-slate-700">
                Verified Badge
              </label>
              <input
                id={`${uid}-re-via`}
                value={reviewForm.verifiedVia}
                onChange={(e) => setReviewForm((f) => ({ ...f, verifiedVia: e.target.value }))}
                placeholder="Google Review / Trustpilot / Verified Client"
                className="lead-control"
              />
            </div>

            <div>
              <label htmlFor={`${uid}-re-date`} className="mb-1 block text-xs font-bold text-slate-700">
                Display Date
              </label>
              <input
                id={`${uid}-re-date`}
                value={reviewForm.date}
                onChange={(e) => setReviewForm((f) => ({ ...f, date: e.target.value }))}
                placeholder="e.g. Nov 2026"
                className="lead-control"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={reviewForm.isPublished}
                  onChange={(e) =>
                    setReviewForm((f) => ({ ...f, isPublished: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#d90416]"
                />
                <span>Published on website</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-re-quote`} className="mb-1 block text-xs font-bold text-slate-700">
              Review Text *
            </label>
            <textarea
              id={`${uid}-re-quote`}
              required
              minLength={5}
              rows={4}
              value={reviewForm.quote}
              onChange={(e) => setReviewForm((f) => ({ ...f, quote: e.target.value }))}
              className="lead-control"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => reviewDialogRef.current?.close()}
              className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingReview}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#d90416] px-5 py-2 text-sm font-bold text-white hover:bg-[#b00312] disabled:opacity-70"
            >
              {savingReview ? "Saving..." : editingReview ? "Save Changes" : "Publish Review"}
            </button>
          </div>
        </form>
      </dialog>

      {/* Delete Review Confirmation Native Modal <dialog> */}
      <dialog
        ref={deleteReviewDialogRef}
        aria-labelledby={`${uid}-delete-review-title`}
        className="m-auto w-[min(28rem,calc(100dvw-1.25rem))] rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl"
      >
        <h1 id={`${uid}-delete-review-title`} className="text-lg font-extrabold text-[#111827]">
          Remove review by {reviewToDelete?.name}?
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          This permanently deletes this review from MongoDB Atlas and removes it from the public
          website.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={() => deleteReviewDialogRef.current?.close()}
            className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deletingReview}
            onClick={confirmDeleteReview}
            className="min-h-[44px] rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-70"
          >
            {deletingReview ? "Removing..." : "Remove Review"}
          </button>
        </div>
      </dialog>
    </div>
  );
}
