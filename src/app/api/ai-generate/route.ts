import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { topic, keyword } = await req.json();
    const mainKeyword = (keyword || topic || "maanwingame").trim();
    const titleTopic = (topic || mainKeyword).trim();

    const slug = `${mainKeyword}-${titleTopic}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 65);

    const title = `${titleTopic} – Complete MaanWinGame Guide`;
    const metaDescription = `Explore ${titleTopic} on MaanWinGame. Learn step-by-step tips, ${mainKeyword} strategies, and how to get started safely.`;
    const excerpt = `A complete SEO-friendly guide covering ${titleTopic} and ${mainKeyword} on the MaanWinGame platform.`;

    const content = `## Introduction to ${titleTopic}
${titleTopic} is one of the most searched topics among MaanWinGame players. Whether you are new to MaanWinGame or an experienced player, understanding ${mainKeyword} helps you play smarter and manage your wallet effectively.

## Why ${mainKeyword} Matters on MaanWinGame
MaanWinGame offers fast rounds across Wingo, K3, 5D, Aviator, and Plinko. Knowing how ${titleTopic} works gives you a clear edge when navigating the dashboard, claiming bonuses, and tracking results.

## Step-by-Step Guide
1. Open the official MaanWinGame website or APK app and complete your MaanWinGame Login.
2. Navigate to the relevant section from your dashboard.
3. Follow the rules carefully and set a clear budget before placing any round.
4. Use UPI or bank transfer for instant deposits and verified withdrawals.

## Final Tips
Always play responsibly on MaanWinGame, keep your account credentials secure, and check our related guides for Wingo tricks, APK downloads, and referral bonuses.`;

    return NextResponse.json({
      generated: {
        title,
        slug,
        metaDescription,
        keywords: [mainKeyword, "maanwingame", "maan win game", titleTopic],
        excerpt,
        content,
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to generate" }, { status: 400 });
  }
}
