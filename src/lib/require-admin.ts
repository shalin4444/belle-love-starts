import { NextResponse } from "next/server";
import { auth } from "@/auth";

/**
 * Checks that the current request is from a signed-in admin.
 * Returns the session on success, or a NextResponse to return early on failure.
 */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    return { error: NextResponse.json({ error: "Not signed in" }, { status: 401 }) };
  }
  if (session.user.role !== "admin") {
    return { error: NextResponse.json({ error: "Admin access required" }, { status: 403 }) };
  }
  return { session };
}
