import { NextResponse } from "next/server";
import { addUser, getUsers } from "@/lib/store";

export async function POST(req: Request) {
  try {
    const { phone, password, inviteCode } = await req.json();
    if (!phone || !password) {
      return NextResponse.json(
        { error: "Mobile number and password are required" },
        { status: 400 }
      );
    }

    const existing = getUsers().find((u) => u.phone === phone);
    if (existing) {
      return NextResponse.json(
        { error: "Mobile number already registered. Please login." },
        { status: 409 }
      );
    }

    addUser({
      phone,
      password,
      inviteCode: inviteCode || "",
      createdAt: new Date().toISOString(),
    });

    const res = NextResponse.json({ success: true, phone });
    res.cookies.set("maanwin_user", phone, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
