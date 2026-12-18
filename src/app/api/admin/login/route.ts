import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSettings } from "@/lib/store";

export async function GET() {
  const cookieStore = await cookies();
  const authenticated = cookieStore.get("maanwin_admin")?.value === "authenticated";
  return NextResponse.json({ authenticated });
}

export async function POST(req: Request) {
  try {
    const { adminId, password } = await req.json();
    const settings = getSettings();

    if (adminId === settings.adminId && password === settings.adminPassword) {
      const res = NextResponse.json({ success: true });
      res.cookies.set("maanwin_admin", "authenticated", {
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    return NextResponse.json({ error: "Invalid Admin ID or Password" }, { status: 401 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete("maanwin_admin");
  return res;
}
