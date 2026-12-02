import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getLeadsCollection, parseNumericAmount } from "@/lib/mongodb";
import { getAdminSession } from "@/lib/adminAuth";

const ALLOWED_STATUSES = new Set([
  "new",
  "contacted",
  "survey_scheduled",
  "quoted",
  "won",
  "lost",
]);
const ALLOWED_PRIORITIES = new Set(["normal", "high", "urgent"]);

export async function PATCH(request, { params }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ ok: false, error: "Invalid lead ID" }, { status: 400 });
    }

    const body = await request.json();
    const updates = { updatedAt: new Date() };

    if (typeof body.status === "string" && ALLOWED_STATUSES.has(body.status)) {
      updates.status = body.status;
    }
    if (typeof body.priority === "string" && ALLOWED_PRIORITIES.has(body.priority)) {
      updates.priority = body.priority;
    }
    if (typeof body.assignedTo === "string") {
      updates.assignedTo = body.assignedTo.trim().slice(0, 100);
    }
    if (body.closedAmount !== undefined) {
      const amt = parseNumericAmount(body.closedAmount);
      updates.closedAmount = amt;
      updates.quotedAmount = amt > 0 ? String(amt) : "";
    } else if (typeof body.quotedAmount === "string") {
      const cleaned = body.quotedAmount.trim().slice(0, 50);
      updates.quotedAmount = cleaned;
      updates.closedAmount = parseNumericAmount(cleaned);
    }
    if (typeof body.adminNotes === "string") {
      updates.adminNotes = body.adminNotes.trim().slice(0, 2000);
    }
    if (typeof body.serviceType === "string" && body.serviceType.trim()) {
      updates.serviceType = body.serviceType.trim().slice(0, 100);
    }
    if (typeof body.moveDate === "string") {
      updates.moveDate = body.moveDate.trim().slice(0, 40);
    }

    const collection = await getLeadsCollection();
    const result = await collection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: "after" }
    );

    if (!result) {
      return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
    }

    const numericAmount =
      typeof result.closedAmount === "number"
        ? result.closedAmount
        : parseNumericAmount(result.quotedAmount);

    return NextResponse.json(
      {
        ok: true,
        lead: {
          id: result._id.toString(),
          referenceId: result.referenceId,
          name: result.name,
          phone: result.phone,
          email: result.email || "",
          serviceType: result.serviceType,
          origin: result.origin || "",
          destination: result.destination || "",
          moveDate: result.moveDate || "",
          notes: result.notes || "",
          formLocation: result.formLocation || "Website Form",
          adChannel: result.adChannel || "Direct / Organic",
          attribution: result.attribution || {},
          status: result.status,
          priority: result.priority,
          closedAmount: numericAmount,
          quotedAmount: result.quotedAmount || (numericAmount > 0 ? String(numericAmount) : ""),
          assignedTo: result.assignedTo || "",
          adminNotes: result.adminNotes || "",
          createdAt: result.createdAt?.toISOString?.() || result.createdAt,
          updatedAt: result.updatedAt?.toISOString?.() || result.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[PATCH /api/leads/[id] error]", error);
    return NextResponse.json({ ok: false, error: "Failed to update lead." }, { status: 500 });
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
      return NextResponse.json({ ok: false, error: "Invalid lead ID" }, { status: 400 });
    }

    const collection = await getLeadsCollection();
    const res = await collection.deleteOne({ _id: new ObjectId(id) });
    if (res.deletedCount === 0) {
      return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[DELETE /api/leads/[id] error]", error);
    return NextResponse.json({ ok: false, error: "Failed to delete lead." }, { status: 500 });
  }
}
