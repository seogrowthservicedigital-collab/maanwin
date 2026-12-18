import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getUsers } from "@/lib/store";

export async function GET() {
  const cookieStore = await cookies();
  const phone = cookieStore.get("maanwin_user")?.value || null;
  return NextResponse.json({ user: phone ? { phone } : null });
}

export async function POST(req: Request) {
  try {
    const { phone, password } = await req.json();
    const user = getUsers().find((u) => u.phone === phone && u.password === password);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid mobile number or password" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ success: true, phone: user.phone });
    res.cookies.set("maanwin_user", user.phone, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete("maanwin_user");
  return res;
}
