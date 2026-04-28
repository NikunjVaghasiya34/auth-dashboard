import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, MOCK_AUTH_TOKEN, isValidCredentials } from "@/lib/auth";
import type { LoginRequestBody } from "@/types/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LoginRequestBody>;
    const email = body.email?.trim() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    if (!isValidCredentials(email, password)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const response = NextResponse.json({
      token: MOCK_AUTH_TOKEN,
      message: "Login successful.",
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: MOCK_AUTH_TOKEN,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
