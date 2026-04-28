import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, isValidToken } from "@/lib/auth";
import { getUsersWithQuery } from "@/lib/users";
import type { User, SortOrder } from "@/types/user";

const ALLOWED_SORT_FIELDS: Array<keyof User> = ["id", "name", "email"];

const parsePositiveNumber = (value: string | null, fallback: number) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.floor(parsed);
};

export async function GET(request: Request) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const tokenMatch = cookieHeader
    .split(";")
    .map((segment) => segment.trim())
    .find((segment) => segment.startsWith(`${AUTH_COOKIE_NAME}=`));

  const token = tokenMatch?.split("=")[1];

  if (!isValidToken(token)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);

  const page = parsePositiveNumber(searchParams.get("page"), 1);
  const limit = parsePositiveNumber(searchParams.get("limit"), 10);
  const sortByParam = searchParams.get("sortBy");
  const orderParam = searchParams.get("order");
  const search = searchParams.get("search") ?? "";

  const sortBy: keyof User =
    sortByParam && ALLOWED_SORT_FIELDS.includes(sortByParam as keyof User)
      ? (sortByParam as keyof User)
      : "id";

  const order: SortOrder = orderParam === "desc" ? "desc" : "asc";

  const result = getUsersWithQuery({
    page,
    limit,
    sortBy,
    order,
    search,
  });

  return NextResponse.json(result);
}
