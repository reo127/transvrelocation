import { NextResponse } from "next/server";
import { getReviewsCollection } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/adminAuth";

function serializeReview(doc) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    role: doc.role || "Verified Customer",
    service: doc.service || "Home Relocation",
    route: doc.route || "",
    rating: Number(doc.rating) || 5,
    verifiedVia: doc.verifiedVia || "Customer Review",
    date: doc.date || "",
    quote: doc.quote,
    isPublished: doc.isPublished !== false,
    isSeeded: Boolean(doc.isSeeded),
    createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : doc.createdAt,
    updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : doc.updatedAt,
  };
}

function formatMonthYear(d) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(d);
  } catch {
    return "2026";
  }
}

export async function GET(request) {
  try {
    const collection = await getReviewsCollection();
    const { searchParams } = new URL(request.url);
    const wantsAdmin = searchParams.get("admin") === "1";

    let filter = { isPublished: { $ne: false } };
    if (wantsAdmin) {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
      }
      filter = {};
    }

    const docs = await collection.find(filter).sort({ createdAt: -1 }).toArray();
    const reviews = docs.map(serializeReview);

    return NextResponse.json(
      {
        ok: true,
        reviews,
        totalCount: reviews.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/reviews error]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load reviews." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam check
    if (body.companyWebsite && String(body.companyWebsite).trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = String(body.name || "").trim().slice(0, 80);
    const role = String(body.role || "Verified Customer").trim().slice(0, 80);
    const service = String(body.service || "Home Relocation").trim().slice(0, 80);
    const route = String(body.route || "").trim().slice(0, 100);
    const quote = String(body.quote || "").trim().slice(0, 1000);
    const parsedRating = Number.parseInt(String(body.rating || "5"), 10);
    const rating = Number.isNaN(parsedRating)
      ? 5
      : Math.min(5, Math.max(1, parsedRating));

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (quote.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please write at least 10 characters in your review." },
        { status: 400 }
      );
    }

    const session = await getAdminSession();
    const now = new Date();
    const verifiedVia = session && body.verifiedVia
      ? String(body.verifiedVia).trim().slice(0, 50)
      : "Customer Upload";

    const docToInsert = {
      name,
      role: role || "Verified Customer",
      service: service || "Home Relocation",
      route,
      rating,
      verifiedVia,
      date: body.date ? String(body.date).trim().slice(0, 30) : formatMonthYear(now),
      quote,
      isPublished: body.isPublished === false && session ? false : true,
      isSeeded: false,
      createdAt: now,
      updatedAt: now,
    };

    const collection = await getReviewsCollection();
    const result = await collection.insertOne(docToInsert);
    docToInsert._id = result.insertedId;

    return NextResponse.json(
      {
        ok: true,
        review: serializeReview(docToInsert),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/reviews error]", error);
    return NextResponse.json(
      { ok: false, error: "Unable to save your review right now." },
      { status: 500 }
    );
  }
}
