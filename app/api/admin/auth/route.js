import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_OPTIONS,
  createAdminToken,
  getAdminCredentials,
  getAdminSession,
} from "@/lib/adminAuth";

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
  return NextResponse.json(
    { authenticated: true, username: session.sub },
    { status: 200 }
  );
}

export async function POST(request) {
  try {
    const body = await request.json();
    const email = String(body.email || body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const expected = getAdminCredentials();

    if (!safeEqual(email, expected.email) || !safeEqual(password, expected.password)) {
      return NextResponse.json(
        { ok: false, error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    const token = createAdminToken(expected.email);
    const response = NextResponse.json(
      { ok: true, username: expected.email },
      { status: 200 }
    );
    response.cookies.set(ADMIN_COOKIE_NAME, token, ADMIN_COOKIE_OPTIONS);
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process sign-in request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    ...ADMIN_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return response;
}
