import { redirect } from "next/navigation";
import { getAuthTokenFromCookieStore, isValidToken } from "@/lib/auth";

export default async function HomePage() {
  const token = await getAuthTokenFromCookieStore();

  if (isValidToken(token)) {
    redirect("/dashboard");
  }

  redirect("/login");
}
