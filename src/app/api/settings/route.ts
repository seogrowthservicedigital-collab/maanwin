import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSettings, updateSettings } from "@/lib/store";

export async function GET() {
  const s = getSettings();
  return NextResponse.json({
    referLink: s.referLink,
    whatsappLink: s.whatsappLink,
    telegramLink: s.telegramLink,
  });
}

export async function POST(req: Request) {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get("maanwin_admin")?.value === "authenticated";
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const updated = updateSettings({
      ...(body.referLink !== undefined ? { referLink: body.referLink } : {}),
      ...(body.whatsappLink !== undefined ? { whatsappLink: body.whatsappLink } : {}),
      ...(body.telegramLink !== undefined ? { telegramLink: body.telegramLink } : {}),
    });
    return NextResponse.json({
      referLink: updated.referLink,
      whatsappLink: updated.whatsappLink,
      telegramLink: updated.telegramLink,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
