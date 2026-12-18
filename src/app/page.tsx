import React from "react";
import Link from "next/link";
import { seoPages } from "@/data/seo-pages";

const gameCategories = [
  {
    title: "Wingo & Colour Prediction",
    description:
      "Fast-paced colour and number prediction rounds (1-min, 3-min, 5-min) with instant results and transparent odds.",
    badge: "Most Popular",
    href: "/maanwingame-wingo-tricks",
  },
  {
    title: "K3 & 5D Games",
    description:
      "Classic dice and 5-digit lottery-style games with Big/Small, Odd/Even, and sum betting combinations.",
    badge: "Instant Win",
    href: "/maanwingame-k3-lottery",
  },
  {
    title: "Aviator Game",
    description:
      "Watch the multiplier climb and cash out before the plane flies away for big rewards.",
    badge: "Crash Game",
    href: "/maanwingame-aviator-game",
  },
  {
    title: "Slots & Casino Games",
    description:
      "Spin exciting themed slots, Dragon Tiger, Roulette, and Baccarat tables 24/7.",
    badge: "24/7 Live",
    href: "/maanwingame-slots-games",
  },
  {
    title: "Plinko & Limbo",
    description:
      "Drop the ball or set your target multiplier in these high-thrill arcade classics.",
    badge: "Arcade",
    href: "/maanwingame-plinko-game",
  },
  {
    title: "Poker & Teen Patti",
    description:
      "Test your strategy and skill against players in classic card and table games.",
    badge: "Skill Based",
    href: "/maanwingame-teen-patti",
  },
];

const wingoChart = [
  { number: 0, colour: "Red + Violet", size: "Small", colorClass: "bg-gradient-to-r from-red-500 to-purple-500" },
  { number: 1, colour: "Green", size: "Small", colorClass: "bg-emerald-500" },
  { number: 2, colour: "Red", size: "Small", colorClass: "bg-red-500" },
  { number: 3, colour: "Green", size: "Small", colorClass: "bg-emerald-500" },
  { number: 4, colour: "Red", size: "Small", colorClass: "bg-red-500" },
  { number: 5, colour: "Green + Violet", size: "Big", colorClass: "bg-gradient-to-r from-emerald-500 to-purple-500" },
  { number: 6, colour: "Red", size: "Big", colorClass: "bg-red-500" },
  { number: 7, colour: "Green", size: "Big", colorClass: "bg-emerald-500" },
  { number: 8, colour: "Red", size: "Big", colorClass: "bg-red-500" },
  { number: 9, colour: "Green", size: "Big", colorClass: "bg-emerald-500" },
];

const faqs = [
  {
    q: "What is MaanWinGame?",
    a: "MaanWinGame is a mobile-first online gaming platform offering Wingo colour prediction, K3 dice, 5D Lotre, Aviator, Plinko, Slots, and card games with fast UPI and bank withdrawals.",
  },
  {
    q: "How do I register on MaanWinGame?",
    a: "Click Register Now, enter your active mobile number, create a strong password, add an optional invite code, and verify your account.",
  },
  {
    q: "How fast are MaanWinGame withdrawals?",
    a: "Once your bank account and IFSC code are linked in the Wallet section, withdrawal requests are processed quickly, typically within minutes.",
  },
  {
    q: "Is there a MaanWinGame APK for Android?",
    a: "Yes, you can download the official MaanWinGame APK for Android or play directly on iOS and desktop browsers.",
  },
  {
    q: "How does the MaanWinGame Refer & Earn program work?",
    a: "Share your unique referral link with friends. You earn commission bonuses whenever your invited friends register, deposit, and play.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0f19]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-extrabold text-lg shadow-lg shadow-amber-500/20">
              M
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Maan<span className="text-amber-400">Win</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#games" className="hover:text-amber-400 transition-colors">
              Games
            </a>
            <a href="#how-it-works" className="hover:text-amber-400 transition-colors">
              How It Works
            </a>
            <a href="#download" className="hover:text-amber-400 transition-colors">
              Download APK
            </a>
            <a href="#wingo-chart" className="hover:text-amber-400 transition-colors">
              Wingo Chart
            </a>
            <Link href="/blog" className="hover:text-amber-400 transition-colors">
              Blog
            </Link>
            <Link href="/admin" className="hover:text-amber-400 transition-colors">
              Admin
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-sm font-semibold hover:brightness-110 transition-all shadow-md shadow-amber-500/20"
            >
              Register Now
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-16 sm:py-24 border-b border-slate-800/60">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/15 via-transparent to-transparent pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold mb-6">
              Trusted &amp; Secure Online Gaming Platform • MaanWinGame
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
              Maan Win Game
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 mb-10 leading-relaxed">
              Explore popular skill-based and prediction games including Wingo, K3, 5D,
              Aviator, Plinko, and Slots. Enjoy fast UPI deposits, instant bank
              withdrawals, daily check-in bonuses, and exciting VIP rewards.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <Link
                href="/register"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-base hover:brightness-110 transition-all shadow-lg shadow-amber-500/25"
              >
                Register on MaanWin
              </Link>
              <Link
                href="/maanwingame-apk-download"
                className="px-7 py-3.5 rounded-xl bg-slate-800/90 border border-slate-700 text-white font-semibold text-base hover:bg-slate-800 transition-all"
              >
                Download APK App
              </Link>
            </div>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
                <div className="text-2xl font-extrabold text-amber-400">50+</div>
                <div className="text-xs text-slate-400 mt-1">Popular Games</div>
              </div>
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
                <div className="text-2xl font-extrabold text-emerald-400">24/7</div>
                <div className="text-xs text-slate-400 mt-1">Instant Withdrawals</div>
              </div>
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
                <div className="text-2xl font-extrabold text-sky-400">100%</div>
                <div className="text-xs text-slate-400 mt-1">UPI &amp; Bank Safe</div>
              </div>
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4">
                <div className="text-2xl font-extrabold text-purple-400">VIP</div>
                <div className="text-xs text-slate-400 mt-1">Daily Bonus &amp; Refer</div>
              </div>
            </div>
          </div>
        </section>

        {/* Game Categories */}
        <section id="games" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Game Categories on Maan Win
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Choose from a wide variety of fast-paced, skill-based, and prediction games.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gameCategories.map((game) => (
              <Link
                key={game.title}
                href={game.href}
                className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 hover:border-amber-500/40 transition-all block"
              >
                <span className="inline-block px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-semibold mb-4">
                  {game.badge}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {game.description}
                </p>
                <span className="text-xs font-semibold text-amber-400">
                  Read Guide →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works & Registration / Login */}
        <section
          id="how-it-works"
          className="py-16 bg-slate-900/40 border-y border-slate-800/60"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-3">How MaanWin Works</h2>
              <p className="text-slate-400">
                Get started in minutes with simple registration, login, and instant deposits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-7">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                  How to Register on MaanWin (Easy Steps)
                </h3>
                <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside mb-5">
                  <li>Visit the official Maan Win website or open the Maan Win App.</li>
                  <li>Click on the <strong>Register</strong> button.</li>
                  <li>Enter your active mobile number and create a strong password.</li>
                  <li>Enter an invite/referral code if you have one.</li>
                  <li>Verify with OTP and complete your registration.</li>
                </ol>
                <Link
                  href="/register"
                  className="inline-block text-xs font-semibold text-amber-400 hover:underline"
                >
                  Go to Registration Page →
                </Link>
              </div>

              <div className="rounded-2xl bg-slate-900 border border-slate-800 p-7">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                  MaanWin Login – How to Sign In
                </h3>
                <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside mb-5">
                  <li>Open the MaanWin app or official login page.</li>
                  <li>Enter your registered mobile number.</li>
                  <li>Type your account password.</li>
                  <li>Tap <strong>Login</strong> to access your dashboard and wallet.</li>
                </ol>
                <Link
                  href="/login"
                  className="inline-block text-xs font-semibold text-amber-400 hover:underline"
                >
                  Go to Login Page →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Download App & Deposit */}
        <section id="download" className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-7">
              <h2 className="text-2xl font-bold text-white mb-4">
                How to Download &amp; Install the Maan Win APK
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300 list-disc list-inside mb-6">
                <li>Tap the Download App button on the official MaanWin homepage.</li>
                <li>Allow installation from Unknown Sources in your Android settings.</li>
                <li>Open the downloaded APK file and tap Install.</li>
                <li>Launch the app and log in with your mobile number.</li>
              </ul>
              <Link
                href="/maanwingame-apk-download"
                className="inline-block px-5 py-2.5 rounded-lg bg-amber-400 text-slate-950 font-semibold text-sm hover:brightness-110 transition-all"
              >
                Download MaanWinGame APK
              </Link>
            </div>

            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-7">
              <h2 className="text-2xl font-bold text-white mb-4">
                Deposit Money &amp; Add Bank Account
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300 list-disc list-inside mb-6">
                <li>Go to the <strong>Wallet</strong> section and select <strong>Deposit</strong>.</li>
                <li>Choose UPI, Paytm, PhonePe, or Bank Transfer and enter the amount.</li>
                <li>To withdraw winnings, open <strong>Add Bank Account</strong> in Wallet.</li>
                <li>Enter your Account Holder Name, Account Number, and IFSC Code.</li>
              </ul>
              <Link
                href="/maanwingame-deposit-guide"
                className="inline-block px-5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white font-semibold text-sm hover:bg-slate-700 transition-all"
              >
                View Deposit &amp; Withdrawal Guide
              </Link>
            </div>
          </div>
        </section>

        {/* Wingo Colour & Number Chart */}
        <section
          id="wingo-chart"
          className="py-16 bg-slate-900/40 border-y border-slate-800/60"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-3">
                Wingo Colour &amp; Number Chart
              </h2>
              <p className="text-slate-400 text-sm">
                Quick reference for Wingo numbers (0–9), their associated colours, and Big/Small categories.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/80 text-slate-300">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold">Number</th>
                    <th className="px-6 py-3.5 font-semibold">Colour</th>
                    <th className="px-6 py-3.5 font-semibold">Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {wingoChart.map((row) => (
                    <tr key={row.number} className="hover:bg-slate-800/40">
                      <td className="px-6 py-3 font-bold text-white">{row.number}</td>
                      <td className="px-6 py-3">
                        <span className="inline-flex items-center gap-2 text-slate-200">
                          <span className={`w-3 h-3 rounded-full ${row.colorClass}`} />
                          {row.colour}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-slate-300">{row.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Refer & Earn */}
        <section id="refer" className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-900 border border-amber-500/30 p-8 sm:p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Maan Win Refer &amp; Earn Program
            </h2>
            <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base mb-6">
              Share your unique MaanWin referral link with friends. Earn commission bonuses
              every time your referrals register, deposit, and play games on the platform.
            </p>
            <Link
              href="/maanwingame-refer-and-earn"
              className="inline-block px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:brightness-110 transition-all"
            >
              Start Referring &amp; Earning
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-slate-900/40 border-y border-slate-800/60">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-bold text-white text-center mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl bg-slate-900 border border-slate-800 p-6"
                >
                  <h3 className="text-base font-bold text-amber-400 mb-2">{item.q}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* All 35+ SEO Guides Internal Linking */}
        <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-white mb-6">
            Explore All MaanWinGame Guides ({seoPages.length} Pages)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {seoPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all truncate"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        <div className="max-w-6xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Maan Win Game (MaanWinGame). All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
