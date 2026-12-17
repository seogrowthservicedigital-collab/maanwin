export interface SeoPageData {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  keyword: string;
  category: string;
  intro: string;
  sections: {
    heading: string;
    body: string;
  }[];
  relatedSlugs: string[];
}

const rawPages: Array<{
  slug: string;
  title: string;
  keyword: string;
  category: string;
  intro: string;
}> = [
  {
    slug: "maanwingame-apk-download",
    title: "MaanWinGame APK Download – Latest Version for Android",
    keyword: "maanwingame apk download",
    category: "App & Download",
    intro: "Download the official MaanWinGame APK for Android to enjoy fast gameplay, instant deposits, and 24/7 withdrawals.",
  },
  {
    slug: "maanwingame-login",
    title: "MaanWinGame Login – Official Sign In Guide",
    keyword: "maanwingame login",
    category: "Account",
    intro: "Access your MaanWinGame account securely using your registered mobile number and password.",
  },
  {
    slug: "maanwingame-register",
    title: "MaanWinGame Register – Create New Account & Get Bonus",
    keyword: "maanwingame register",
    category: "Account",
    intro: "Sign up on MaanWinGame in under 60 seconds with your mobile number and claim your welcome reward.",
  },
  {
    slug: "maanwingame-wingo-tricks",
    title: "MaanWinGame Wingo Tricks & Colour Prediction Guide",
    keyword: "maanwingame wingo tricks",
    category: "Wingo",
    intro: "Learn proven Wingo colour prediction patterns, number charts, and bankroll tips on MaanWinGame.",
  },
  {
    slug: "maanwingame-aviator-game",
    title: "MaanWinGame Aviator Game – How to Play & Cash Out",
    keyword: "maanwingame aviator game",
    category: "Crash Games",
    intro: "Play the thrilling Aviator crash game on MaanWinGame and time your cash-out for maximum multipliers.",
  },
  {
    slug: "maanwingame-k3-lottery",
    title: "MaanWinGame K3 Lottery – Dice Prediction Rules",
    keyword: "maanwingame k3 lottery",
    category: "Lottery",
    intro: "Explore K3 dice combinations, Big/Small, Odd/Even, and sum bets on MaanWinGame.",
  },
  {
    slug: "maanwingame-5d-lotre",
    title: "MaanWinGame 5D Lotre – 5-Digit Prediction Guide",
    keyword: "maanwingame 5d lotre",
    category: "Lottery",
    intro: "Master 5D Lotre gameplay on MaanWinGame with position-based number and size predictions.",
  },
  {
    slug: "maanwingame-plinko-game",
    title: "MaanWinGame Plinko Game – High Multiplier Arcade",
    keyword: "maanwingame plinko game",
    category: "Arcade",
    intro: "Drop the ball and aim for top multiplier slots in MaanWinGame Plinko.",
  },
  {
    slug: "maanwingame-refer-and-earn",
    title: "MaanWinGame Refer & Earn – Invite Friends & Earn Commission",
    keyword: "maanwingame refer and earn",
    category: "Rewards",
    intro: "Share your MaanWinGame referral link and earn daily commission on every active friend.",
  },
  {
    slug: "maanwingame-deposit-guide",
    title: "MaanWinGame Deposit Guide – UPI, Paytm & Bank Transfer",
    keyword: "maanwingame deposit",
    category: "Wallet",
    intro: "Add funds to your MaanWinGame wallet instantly using UPI, PhonePe, Paytm, or bank transfer.",
  },
  {
    slug: "maanwingame-withdrawal-proof",
    title: "MaanWinGame Withdrawal – Fast Payouts & Bank Setup",
    keyword: "maanwingame withdrawal",
    category: "Wallet",
    intro: "Withdraw your MaanWinGame winnings directly to your verified bank account in minutes.",
  },
  {
    slug: "maanwingame-bonus-code",
    title: "MaanWinGame Bonus Code & Promo Offers",
    keyword: "maanwingame bonus code",
    category: "Rewards",
    intro: "Unlock exclusive MaanWinGame promo codes, first-deposit bonuses, and daily cashback.",
  },
  {
    slug: "maanwingame-colour-prediction",
    title: "MaanWinGame Colour Prediction – Red, Green & Violet",
    keyword: "maanwingame colour prediction",
    category: "Wingo",
    intro: "Understand Red, Green, and Violet odds on MaanWinGame colour prediction rounds.",
  },
  {
    slug: "maanwingame-customer-care",
    title: "MaanWinGame Customer Care & 24/7 Support",
    keyword: "maanwingame customer care",
    category: "Support",
    intro: "Get instant help with deposits, withdrawals, or account issues via MaanWinGame support.",
  },
  {
    slug: "maanwingame-agent-program",
    title: "MaanWinGame Agent Program – Build Your Team",
    keyword: "maanwingame agent program",
    category: "Rewards",
    intro: "Become a MaanWinGame agent and earn multi-tier commissions from your player network.",
  },
  {
    slug: "maanwingame-vip-rewards",
    title: "MaanWinGame VIP Rewards & Level-Up Bonuses",
    keyword: "maanwingame vip rewards",
    category: "Rewards",
    intro: "Climb VIP levels on MaanWinGame to unlock monthly bonuses and priority withdrawals.",
  },
  {
    slug: "maanwingame-gift-code",
    title: "MaanWinGame Gift Code – Daily Free Claim",
    keyword: "maanwingame gift code",
    category: "Rewards",
    intro: "Redeem daily MaanWinGame gift codes inside your profile for instant wallet credits.",
  },
  {
    slug: "maanwingame-ios-download",
    title: "MaanWinGame iOS Download – Play on iPhone & iPad",
    keyword: "maanwingame ios download",
    category: "App & Download",
    intro: "Access MaanWinGame smoothly on iOS Safari or add it to your iPhone home screen.",
  },
  {
    slug: "maanwingame-pc-version",
    title: "MaanWinGame PC Version – Play on Desktop Browser",
    keyword: "maanwingame pc version",
    category: "App & Download",
    intro: "Enjoy MaanWinGame on Windows or Mac with full-screen charts and fast keyboard navigation.",
  },
  {
    slug: "maanwingame-safe-or-fake",
    title: "Is MaanWinGame Safe or Fake? Honest Platform Review",
    keyword: "maanwingame safe or fake",
    category: "Guides",
    intro: "A transparent look at MaanWinGame security, payment reliability, and fair-play systems.",
  },
  {
    slug: "maanwingame-winning-strategy",
    title: "MaanWinGame Winning Strategy – Smart Bankroll Management",
    keyword: "maanwingame winning strategy",
    category: "Guides",
    intro: "Use disciplined bankroll management and trend tracking to improve your MaanWinGame results.",
  },
  {
    slug: "maanwingame-daily-check-in",
    title: "MaanWinGame Daily Check-In Bonus Guide",
    keyword: "maanwingame daily check in",
    category: "Rewards",
    intro: "Log in daily on MaanWinGame to collect consecutive check-in rewards and streak bonuses.",
  },
  {
    slug: "maanwingame-first-deposit-bonus",
    title: "MaanWinGame First Deposit Bonus – Up to 100% Extra",
    keyword: "maanwingame first deposit bonus",
    category: "Rewards",
    intro: "Maximize your starting balance with the MaanWinGame first-time deposit bonus.",
  },
  {
    slug: "maanwingame-bank-account-add",
    title: "How to Add Bank Account in MaanWinGame",
    keyword: "maanwingame bank account add",
    category: "Wallet",
    intro: "Step-by-step instructions to link your bank account and IFSC code on MaanWinGame.",
  },
  {
    slug: "maanwingame-upi-payment",
    title: "MaanWinGame UPI Payment – Instant Wallet Top-Up",
    keyword: "maanwingame upi payment",
    category: "Wallet",
    intro: "Use GPay, PhonePe, or Paytm UPI for zero-fee instant deposits on MaanWinGame.",
  },
  {
    slug: "maanwingame-usdt-deposit",
    title: "MaanWinGame USDT Deposit – TRC20 Crypto Guide",
    keyword: "maanwingame usdt deposit",
    category: "Wallet",
    intro: "Deposit and withdraw using USDT (TRC20) on MaanWinGame with fast blockchain confirmation.",
  },
  {
    slug: "maanwingame-password-reset",
    title: "MaanWinGame Password Reset – Recover Your Account",
    keyword: "maanwingame password reset",
    category: "Account",
    intro: "Forgot your password? Reset your MaanWinGame login credentials via OTP in seconds.",
  },
  {
    slug: "maanwingame-slots-games",
    title: "MaanWinGame Slots Games – Top Spin & Win Titles",
    keyword: "maanwingame slots games",
    category: "Casino",
    intro: "Spin popular high-RTP slot machines available inside the MaanWinGame casino lobby.",
  },
  {
    slug: "maanwingame-poker-guide",
    title: "MaanWinGame Poker Guide – Rules & Winning Hands",
    keyword: "maanwingame poker guide",
    category: "Card Games",
    intro: "Play skill-based poker and card tables on MaanWinGame with real-time opponents.",
  },
  {
    slug: "maanwingame-limbo-strategy",
    title: "MaanWinGame Limbo Strategy – Target Multiplier Tips",
    keyword: "maanwingame limbo strategy",
    category: "Arcade",
    intro: "Set your target multiplier and manage risk effectively in MaanWinGame Limbo.",
  },
  {
    slug: "maanwingame-teen-patti",
    title: "MaanWinGame Teen Patti – Classic 3-Card Game",
    keyword: "maanwingame teen patti",
    category: "Card Games",
    intro: "Enjoy fast-paced Teen Patti tables on MaanWinGame with smooth mobile controls.",
  },
  {
    slug: "maanwingame-dragon-tiger",
    title: "MaanWinGame Dragon Tiger – Quick Card Prediction",
    keyword: "maanwingame dragon tiger",
    category: "Casino",
    intro: "Bet on Dragon, Tiger, or Tie in this high-speed card game on MaanWinGame.",
  },
  {
    slug: "maanwingame-roulette-online",
    title: "MaanWinGame Roulette Online – Live Wheel & Odds",
    keyword: "maanwingame roulette online",
    category: "Casino",
    intro: "Place inside and outside bets on MaanWinGame Roulette for classic casino thrills.",
  },
  {
    slug: "maanwingame-baccarat-guide",
    title: "MaanWinGame Baccarat Guide – Player vs Banker",
    keyword: "maanwingame baccarat guide",
    category: "Casino",
    intro: "Learn Player, Banker, and Tie odds to play Baccarat like a pro on MaanWinGame.",
  },
  {
    slug: "maanwingame-responsible-gaming",
    title: "MaanWinGame Responsible Gaming & Fair Play Policy",
    keyword: "maanwingame responsible gaming",
    category: "Support",
    intro: "Read MaanWinGame guidelines for safe, balanced, and responsible online gaming.",
  },
];

export const seoPages: SeoPageData[] = rawPages.map((item, idx) => {
  const prev1 = rawPages[(idx - 1 + rawPages.length) % rawPages.length].slug;
  const next1 = rawPages[(idx + 1) % rawPages.length].slug;
  const next2 = rawPages[(idx + 2) % rawPages.length].slug;
  const next3 = rawPages[(idx + 3) % rawPages.length].slug;

  return {
    slug: item.slug,
    title: item.title,
    h1: item.title,
    metaDescription: `${item.intro} Complete ${item.keyword} guide with step-by-step details.`,
    keyword: item.keyword,
    category: item.category,
    intro: item.intro,
    sections: [
      {
        heading: `What is ${item.keyword}?`,
        body: `${item.intro} MaanWinGame provides a secure, mobile-first experience with fast loading times, transparent rules, and instant wallet updates.`,
      },
      {
        heading: `How to Get Started with ${item.keyword}`,
        body: `To use ${item.keyword}, log in to your MaanWinGame account or register with your mobile number. Navigate to the ${item.category} section from the dashboard and follow the on-screen prompts.`,
      },
      {
        heading: `Key Tips for MaanWinGame Players`,
        body: `Always verify you are using the official MaanWinGame platform, keep your login credentials private, and set a clear daily budget before playing.`,
      },
    ],
    relatedSlugs: [prev1, next1, next2, next3],
  };
});

export function getSeoPageBySlug(slug: string): SeoPageData | undefined {
  return seoPages.find((p) => p.slug === slug);
}
