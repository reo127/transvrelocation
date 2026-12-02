import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getReviewsCollection } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/adminAuth";

export async function PATCH(request, { params }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: "Invalid review ID" }, { status: 400 });
    }

    const body = await request.json();
    const updates = { updatedAt: new Date() };

    if (typeof body.name === "string" && body.name.trim().length >= 2) {
      updates.name = body.name.trim().slice(0, 80);
    }
    if (typeof body.role === "string") {
      updates.role = body.role.trim().slice(0, 80);
    }
    if (typeof body.service === "string" && body.service.trim()) {
      updates.service = body.service.trim().slice(0, 80);
    }
    if (typeof body.route === "string") {
      updates.route = body.route.trim().slice(0, 100);
    }
    if (typeof body.quote === "string" && body.quote.trim().length >= 5) {
      updates.quote = body.quote.trim().slice(0, 1000);
    }
    if (body.rating !== undefined) {
      const r = Number.parseInt(String(body.rating), 10);
      if (!Number.isNaN(r)) {
        updates.rating = Math.min(5, Math.max(1, r));
      }
    }
    if (typeof body.verifiedVia === "string" && body.verifiedVia.trim()) {
      updates.verifiedVia = body.verifiedVia.trim().slice(0, 50);
    }
    if (typeof body.date === "string") {
      updates.date = body.date.trim().slice(0, 30);
    }
    if (typeof body.isPublished === "boolean") {
      updates.isPublished = body.isPublished;
    }

    const collection = await getReviewsCollection();
    const updated = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: "after" }
    );

    if (!updated) {
      return NextResponse.json({ ok: false, error: "Review not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        ok: true,
        review: {
          id: updated._id.toString(),
          name: updated.name,
          role: updated.role || "Verified Customer",
          service: updated.service || "Home Relocation",
          route: updated.route || "",
          rating: Number(updated.rating) || 5,
          verifiedVia: updated.verifiedVia || "Customer Review",
          date: updated.date || "",
          quote: updated.quote,
          isPublished: updated.isPublished !== false,
          isSeeded: Boolean(updated.isSeeded),
          createdAt: updated.createdAt?.toISOString?.() || updated.createdAt,
          updatedAt: updated.updatedAt?.toISOString?.() || updated.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[PATCH /api/reviews/[id] error]", error);
    return NextResponse.json({ ok: false, error: "Failed to update review." }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: "Invalid review ID" }, { status: 400 });
    }

    const collection = await getReviewsCollection();
    const res = await collection.deleteOne({ _id: new ObjectId(id) });
    if (res.deletedCount === 0) {
      return NextResponse.json({ ok: false, error: "Review not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[DELETE /api/reviews/[id] error]", error);
    return NextResponse.json({ ok: false, error: "Failed to delete review." }, { status: 500 });
  }
}
