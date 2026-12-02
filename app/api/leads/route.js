import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getLeadsCollection, parseNumericAmount } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/adminAuth";

const ALLOWED_PAGE_SIZES = new Set([10, 25, 50, 100]);

function classifyAdChannel({ gclid, fbclid, utmSource, formLocation }) {
  const src = String(utmSource || "").toLowerCase();
  if (formLocation === "Manual Admin Entry") return "Phone / Manual";
  if (gclid || src.includes("google") || src.includes("adwords")) return "Google Ads";
  if (
    fbclid ||
    src.includes("meta") ||
    src.includes("facebook") ||
    src.includes("instagram") ||
    src === "fb" ||
    src === "ig"
  ) {
    return "Meta Ads";
  }
  if (src) return "Other Campaign";
  return "Direct / Organic";
}

function generateReferenceId() {
  const suffix = crypto.randomInt(100000, 999999);
  return `TVR-${suffix}`;
}

function serializeLead(doc) {
  const numericAmount =
    typeof doc.closedAmount === "number"
      ? doc.closedAmount
      : parseNumericAmount(doc.quotedAmount);

  return {
    id: doc._id.toString(),
    referenceId: doc.referenceId,
    name: doc.name,
    phone: doc.phone,
    email: doc.email || "",
    serviceType: doc.serviceType,
    origin: doc.origin || "",
    destination: doc.destination || "",
    moveDate: doc.moveDate || "",
    notes: doc.notes || "",
    formLocation: doc.formLocation || "Website Form",
    adChannel: doc.adChannel || "Direct / Organic",
    attribution: doc.attribution || {},
    status: doc.status || "new",
    priority: doc.priority || "normal",
    closedAmount: numericAmount,
    quotedAmount: doc.quotedAmount || (numericAmount > 0 ? String(numericAmount) : ""),
    assignedTo: doc.assignedTo || "",
    adminNotes: doc.adminNotes || "",
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
    updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : doc.updatedAt,
  };
}

function csvEscape(value) {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n") || s.includes("\r")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function buildDateFilter(dateFrom, dateTo) {
  if (!dateFrom && !dateTo) return null;
  const range = {};
  if (dateFrom) {
    const fromDate = new Date(`${dateFrom}T00:00:00.000+05:30`);
    if (!Number.isNaN(fromDate.getTime())) {
      range.$gte = fromDate;
    }
  }
  if (dateTo) {
    const toDate = new Date(`${dateTo}T23:59:59.999+05:30`);
    if (!Number.isNaN(toDate.getTime())) {
      range.$lte = toDate;
    }
  }
  return Object.keys(range).length > 0 ? range : null;
}

function buildFilterAndSort(searchParams) {
  const status = searchParams.get("status") || "all";
  const serviceType = searchParams.get("serviceType") || "all";
  const adChannel = searchParams.get("adChannel") || "all";
  const priority = searchParams.get("priority") || "all";
  const revenueView = searchParams.get("revenueView") || "all"; // all | money_made | active
  const dateFrom = (searchParams.get("dateFrom") || "").trim();
  const dateTo = (searchParams.get("dateTo") || "").trim();
  const q = (searchParams.get("q") || "").trim();
  const sortParam = searchParams.get("sort") || "newest";

  const filter = {};
  const andConditions = [];
  if (status === "won") {
    andConditions.push({
      $or: [
        { status: "won" },
        { status: { $in: ["new", "contacted"] }, closedAmount: { $gt: 0 } },
      ],
    });
  } else if (status !== "all") {
    filter.status = status;
  }
  if (serviceType !== "all") filter.serviceType = serviceType;
  if (adChannel !== "all") filter.adChannel = adChannel;
  if (priority !== "all") filter.priority = priority;

  const dateRange = buildDateFilter(dateFrom, dateTo);
  if (dateRange) {
    filter.createdAt = dateRange;
  }

  if (revenueView === "money_made") {
    andConditions.push({
      $or: [
        { status: "won", closedAmount: { $gt: 0 } },
        { status: { $in: ["new", "contacted"] }, closedAmount: { $gt: 0 } },
      ],
    });
  } else if (revenueView === "active") {
    filter.status = { $in: ["new", "contacted", "survey_scheduled", "quoted"] };
  }

  if (q) {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");
    andConditions.push({
      $or: [
        { name: regex },
        { phone: regex },
        { email: regex },
        { referenceId: regex },
        { origin: regex },
        { destination: regex },
        { serviceType: regex },
        { notes: regex },
        { adminNotes: regex },
        { assignedTo: regex },
        { "attribution.utmCampaign": regex },
        { "attribution.utmSource": regex },
      ],
    });
  }

  if (andConditions.length === 1) {
    Object.assign(filter, andConditions[0]);
  } else if (andConditions.length > 1) {
    filter.$and = andConditions;
  }

  let sortSpec = { createdAt: -1 };
  if (sortParam === "oldest") sortSpec = { createdAt: 1 };
  else if (sortParam === "updated") sortSpec = { updatedAt: -1, createdAt: -1 };
  else if (sortParam === "amount_desc") sortSpec = { closedAmount: -1, createdAt: -1 };

  return { filter, dateRange, sortSpec };
}

export async function GET(request) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const collection = await getLeadsCollection();
    const { searchParams } = new URL(request.url);
    const { filter, dateRange, sortSpec } = buildFilterAndSort(searchParams);

    // Full filtered CSV export across all pages (up to 10,000 rows)
    if (searchParams.get("export") === "csv") {
      const exportDocs = await collection
        .find(filter)
        .sort(sortSpec)
        .limit(10000)
        .toArray();

      const headers = [
        "Reference ID",
        "Created At",
        "Name",
        "Phone",
        "Email",
        "Service",
        "Origin",
        "Destination",
        "Move Date",
        "Status",
        "Priority",
        "Closed Amount (INR)",
        "Assigned To",
        "Ad Channel",
        "Form Location",
        "UTM Source",
        "UTM Medium",
        "UTM Campaign",
        "GCLID",
        "FBCLID",
        "Customer Notes",
        "Admin Notes",
      ];

      const rows = exportDocs.map((doc) => {
        const l = serializeLead(doc);
        return [
          l.referenceId,
          l.createdAt,
          l.name,
          l.phone,
          l.email,
          l.serviceType,
          l.origin,
          l.destination,
          l.moveDate,
          l.status,
          l.priority,
          l.closedAmount || "",
          l.assignedTo,
          l.adChannel,
          l.formLocation,
          l.attribution?.utmSource || "",
          l.attribution?.utmMedium || "",
          l.attribution?.utmCampaign || "",
          l.attribution?.gclid || "",
          l.attribution?.fbclid || "",
          l.notes,
          l.adminNotes,
        ]
          .map(csvEscape)
          .join(",");
      });

      const csvBody = [headers.join(","), ...rows].join("\n");
      const fileDate = new Date().toISOString().slice(0, 10);
      return new NextResponse(csvBody, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="transv-leads-${fileDate}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const rawPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const rawPageSize = Number.parseInt(searchParams.get("pageSize") || "25", 10);
    const pageSize = ALLOWED_PAGE_SIZES.has(rawPageSize) ? rawPageSize : 25;

    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const periodMatch = dateRange ? { createdAt: dateRange } : {};

    const [
      totalFiltered,
      totalCount,
      newCount,
      todayCount,
      googleAdsCount,
      metaAdsCount,
      wonCount,
      quotedCount,
      periodAgg,
    ] = await Promise.all([
      collection.countDocuments(filter),
      collection.countDocuments({}),
      collection.countDocuments({ status: "new" }),
      collection.countDocuments({ createdAt: { $gte: startOfToday } }),
      collection.countDocuments({ adChannel: "Google Ads" }),
      collection.countDocuments({ adChannel: "Meta Ads" }),
      collection.countDocuments({ status: "won" }),
      collection.countDocuments({ status: { $in: ["quoted", "won"] } }),
      collection
        .aggregate([
          { $match: periodMatch },
          {
            $project: {
              status: 1,
              adChannel: 1,
              amount: { $ifNull: ["$closedAmount", 0] },
              isClosedPaid: {
                $or: [
                  { $eq: ["$status", "won"] },
                  {
                    $and: [
                      { $in: ["$status", ["new", "contacted"]] },
                      { $gt: [{ $ifNull: ["$closedAmount", 0] }, 0] },
                    ],
                  },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              leadsCame: { $sum: 1 },
              closedWonCount: {
                $sum: { $cond: ["$isClosedPaid", 1, 0] },
              },
              lostCount: {
                $sum: { $cond: [{ $eq: ["$status", "lost"] }, 1, 0] },
              },
              quotedCount: {
                $sum: { $cond: [{ $eq: ["$status", "quoted"] }, 1, 0] },
              },
              activeCount: {
                $sum: {
                  $cond: [
                    {
                      $and: [
                        { $not: ["$isClosedPaid"] },
                        { $in: ["$status", ["new", "contacted", "survey_scheduled", "quoted"]] },
                      ],
                    },
                    1,
                    0,
                  ],
                },
              },
              moneyMade: {
                $sum: {
                  $cond: ["$isClosedPaid", "$amount", 0],
                },
              },
              moneyMadeDealsCount: {
                $sum: {
                  $cond: [
                    { $and: ["$isClosedPaid", { $gt: ["$amount", 0] }] },
                    1,
                    0,
                  ],
                },
              },
              pipelineAmount: {
                $sum: {
                  $cond: [
                    { $in: ["$status", ["survey_scheduled", "quoted"]] },
                    "$amount",
                    0,
                  ],
                },
              },
              lostAmount: {
                $sum: {
                  $cond: [{ $eq: ["$status", "lost"] }, "$amount", 0],
                },
              },
              googleAdsInRange: {
                $sum: { $cond: [{ $eq: ["$adChannel", "Google Ads"] }, 1, 0] },
              },
              metaAdsInRange: {
                $sum: { $cond: [{ $eq: ["$adChannel", "Meta Ads"] }, 1, 0] },
              },
            },
          },
        ])
        .toArray(),
    ]);

    const periodRow = periodAgg[0] || {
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
    };

    const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize));
    const requestedPage = Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage;
    const page = Math.min(requestedPage, totalPages);
    const skip = (page - 1) * pageSize;

    const docs = await collection
      .find(filter)
      .sort(sortSpec)
      .skip(skip)
      .limit(pageSize)
      .toArray();

    return NextResponse.json(
      {
        ok: true,
        leads: docs.map(serializeLead),
        pagination: {
          page,
          pageSize,
          totalFiltered,
          totalPages,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
        },
        periodStats: {
          leadsCame: periodRow.leadsCame,
          closedWonCount: periodRow.closedWonCount,
          lostCount: periodRow.lostCount,
          quotedCount: periodRow.quotedCount,
          activeCount: periodRow.activeCount,
          moneyMade: periodRow.moneyMade,
          moneyMadeDealsCount: periodRow.moneyMadeDealsCount,
          pipelineAmount: periodRow.pipelineAmount,
          lostAmount: periodRow.lostAmount,
          googleAdsInRange: periodRow.googleAdsInRange,
          metaAdsInRange: periodRow.metaAdsInRange,
          winRate:
            periodRow.leadsCame > 0
              ? Math.round((periodRow.closedWonCount / periodRow.leadsCame) * 1000) / 10
              : 0,
        },
        stats: {
          totalCount,
          newCount,
          todayCount,
          googleAdsCount,
          metaAdsCount,
          wonCount,
          quotedCount,
          conversionRate:
            totalCount > 0 ? Math.round((wonCount / totalCount) * 1000) / 10 : 0,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/leads error]", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load leads from database." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot spam check: silently accept without writing junk to MongoDB
    if (body.companyWebsite && String(body.companyWebsite).trim().length > 0) {
      return NextResponse.json(
        { ok: true, referenceId: "TVR-VERIFIED", estimatedResponse: "15 minutes" },
        { status: 200 }
      );
    }

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const serviceType = String(body.serviceType || "Home Relocation").trim();
    const origin = String(body.origin || "").trim();
    const destination = String(body.destination || "").trim();
    const moveDate = String(body.moveDate || "").trim();
    const notes = String(body.notes || "").trim();
    const formLocation = String(body.formLocation || "Website Form").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid contact phone number." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const attribution = {
      utmSource: body.utmSource ? String(body.utmSource).trim() : "",
      utmMedium: body.utmMedium ? String(body.utmMedium).trim() : "",
      utmCampaign: body.utmCampaign ? String(body.utmCampaign).trim() : "",
      utmTerm: body.utmTerm ? String(body.utmTerm).trim() : "",
      gclid: body.gclid ? String(body.gclid).trim() : "",
      fbclid: body.fbclid ? String(body.fbclid).trim() : "",
      landingPage: body.landingPage ? String(body.landingPage).trim() : "/",
      referrer: body.referrer ? String(body.referrer).trim() : "",
    };

    const adChannel = classifyAdChannel({
      gclid: attribution.gclid,
      fbclid: attribution.fbclid,
      utmSource: attribution.utmSource,
      formLocation,
    });

    const numericAmount = parseNumericAmount(body.closedAmount ?? body.quotedAmount);
    const now = new Date();
    const collection = await getLeadsCollection();

    let referenceId = generateReferenceId();
    const docToInsert = {
      referenceId,
      name,
      phone,
      email,
      serviceType,
      origin,
      destination,
      moveDate,
      notes,
      formLocation,
      adChannel,
      attribution,
      status:
        body.status &&
        ["new", "contacted", "survey_scheduled", "quoted", "won", "lost"].includes(body.status)
          ? body.status
          : "new",
      priority:
        body.priority && ["normal", "high", "urgent"].includes(body.priority)
          ? body.priority
          : "normal",
      closedAmount: numericAmount,
      quotedAmount: body.quotedAmount
        ? String(body.quotedAmount).trim()
        : numericAmount > 0
          ? String(numericAmount)
          : "",
      assignedTo: body.assignedTo ? String(body.assignedTo).trim() : "",
      adminNotes: body.adminNotes ? String(body.adminNotes).trim() : "",
      createdAt: now,
      updatedAt: now,
    };

    try {
      await collection.insertOne(docToInsert);
    } catch (insertErr) {
      if (insertErr?.code === 11000) {
        referenceId = generateReferenceId();
        docToInsert.referenceId = referenceId;
        await collection.insertOne(docToInsert);
      } else {
        throw insertErr;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        estimatedResponse: "15 minutes",
        serviceType,
        lead: serializeLead(docToInsert),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/leads error]", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to submit your request right now. Please try again or call us directly.",
      },
      { status: 500 }
    );
  }
}
