import { NextResponse } from "next/server";
import {
  adminCookie,
  adminSessionTtl,
  createAdminSession,
  isAdminPasswordValid,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const password = await request.json().then((body) => body?.password).catch(() => null);

  if (typeof password !== "string" || !isAdminPasswordValid(password)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  try {
    const response = NextResponse.json({ success: true });
    response.cookies.set(adminCookie, createAdminSession(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: adminSessionTtl,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Admin session is not configured correctly." },
      { status: 503 }
    );
  }
}
