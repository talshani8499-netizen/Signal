import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Activity } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import InteractiveShowcase from "@/src/components/auth/InteractiveShowcase";
import ReviewCard from "@/src/components/auth/ReviewCard";

const reviews = [
  {
    name: "Alex",
    username: "@alexcreators",
    body: "I hit 3 viral Reels this week alone just by fixing my hooks in Signal.",
    metric: "2K \u2192 47K followers in 3 months",
  },
  {
    name: "Sarah V.",
    username: "@sarah.vibe",
    body: "Signal showed me my lighting was why people swiped. My views tripled in 48 hours.",
    metric: "Views: 200 avg \u2192 85K avg",
  },
  {
    name: "Jordan",
    username: "@jordan.tech",
    body: "The \u2018Winning Neighbor\u2019 feature is a literal cheat code.",
    metric: "Follower growth: +40% this month",
  },
  {
    name: "Mila",
    username: "@milas_edit",
    body: "I used to wait months for a viral hit. Now it\u2019s a weekly occurrence.",
    metric: "3 viral reels/month (was 1 every 4 months)",
  },
  {
    name: "David R.",
    username: "@david.ecom",
    body: "Signal\u2019s trend feed told me before/after reveals were hot. I tried it \u2014 1.2M views on my first attempt.",
    metric: "First reel over 1M views",
  },
  {
    name: "Nina",
    username: "@ninafit",
    body: "I finally stopped wasting time on content that doesn\u2019t work. Every reel I post now is data-informed.",
    metric: "Like rate: 1.8% \u2192 7.4%",
  },
];

const firstRow = reviews.slice(0, 3);
const secondRow = reviews.slice(3);

type AuthContext = "post-analysis" | "paywall" | "referral" | "default";

interface HeadlineCopy {
  readonly headline: string;
  readonly sub: string;
}

function getHeadlines(
  isLogin: boolean,
  context: AuthContext
): HeadlineCopy {
  if (isLogin) {
    return {
      headline: "Welcome back. Your trends are waiting.",
      sub: "Sign in to continue where you left off.",
    };
  }

  const contextCopy: Record<AuthContext, HeadlineCopy> = {
    "post-analysis": {
      headline: "Save your analysis and keep going.",
      sub: "Create an account to keep your results and unlock deeper insights.",
    },
    paywall: {
      headline: "Go Pro and never post blind again.",
      sub: "Create an account to unlock unlimited analyses and trend tracking.",
    },
    referral: {
      headline: "A friend invited you to Signal.",
      sub: "Join 1,200+ creators who post with confidence.",
    },
    default: {
      headline: "You\u2019re one step away from your next viral reel.",
      sub: "Create your free account to save your analyses, track trends, and build winning ideas.",
    },
  };

  return contextCopy[context];
}

function parseContext(value: string | null): AuthContext {
  if (value === "post-analysis" || value === "paywall" || value === "referral") {
    return value;
  }
  return "default";
}

const GoogleIcon: React.FC = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const AppleIcon: React.FC = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.73 3.83-.66 2.16.1 3.47 1.07 4.28 2.22-1.83 1.06-2.26 3.12-1.02 4.62.9 1.08 2.38 1.46 3.3 1.42-.59 1.76-1.53 3.39-2.98 4.86l-2.49-.29zm-5.01-13.66c-.1-2.11 1.61-3.96 3.66-4.12.21 2.25-1.74 4.12-3.66 4.12z" />
  </svg>
);

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const OAuthButtons: React.FC = () => (
  <div className="space-y-3">
    <button className="w-full h-12 bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-700 rounded-xl font-medium flex items-center justify-center gap-3 transition-colors">
      <GoogleIcon />
      Continue with Google
    </button>
    <button className="w-full h-12 bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-700 rounded-xl font-medium flex items-center justify-center gap-3 transition-colors">
      <AppleIcon />
      Continue with Apple
    </button>
  </div>
);

const Divider: React.FC<{ readonly label: string }> = ({ label }) => (
  <div className="flex items-center gap-4">
    <div className="h-px flex-1 bg-zinc-200" />
    <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
      {label}
    </span>
    <div className="h-px flex-1 bg-zinc-200" />
  </div>
);

const TrustIndicators: React.FC = () => (
  <div className="flex flex-col items-center gap-1.5 text-xs text-ink-light">
    <span>{"\u{1F512}"} Free forever &middot; No credit card required</span>
    <span>{"\u{1F4CA}"} 14,000+ reels analyzed &middot; 5 niches</span>
  </div>
);

export default function Auth() {
  const [isLogin, setIsLogin] = useState(false);
  const [searchParams] = useSearchParams();
  const context = useMemo(
    () => parseContext(searchParams.get("context")),
    [searchParams]
  );
  const { headline, sub } = useMemo(
    () => getHeadlines(isLogin, context),
    [isLogin, context]
  );

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white font-sans">
      {/* ===== Left Panel (Desktop only): Showcase + Reviews ===== */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden bg-gradient-to-br from-purple-50 to-white border-r border-gray-100">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-purple-200/40 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 flex justify-between items-start">
          <Link to="/" className="flex items-center gap-2 group w-max">
            <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900">
              SIGNAL
            </span>
          </Link>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center flex-1 my-12">
          <InteractiveShowcase />
        </div>

        <div className="relative z-10 w-full">
          <div className="relative flex flex-col items-center justify-center overflow-hidden w-full">
            <Marquee pauseOnHover className="[--duration:30s]">
              {firstRow.map((review) => (
                <ReviewCard key={review.username} {...review} />
              ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:30s]">
              {secondRow.map((review) => (
                <ReviewCard key={review.username} {...review} />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-purple-50/80 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-white to-transparent" />
          </div>
        </div>
      </div>

      {/* ===== Right Panel / Mobile: Auth Form ===== */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 bg-white relative">
        <div className="w-full max-w-md">
          {/* Mobile-only logo */}
          <motion.div {...fadeUp(0)} className="lg:hidden flex justify-center mb-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-bold text-xl tracking-tight text-zinc-900">
                SIGNAL
              </span>
            </Link>
          </motion.div>

          {/* Headline */}
          <motion.div {...fadeUp(0.2)} className="mb-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 mb-2">
              {headline}
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">{sub}</p>
          </motion.div>

          {/* Mobile-only showcase */}
          <motion.div {...fadeUp(0.4)} className="lg:hidden mb-6">
            <InteractiveShowcase compact />
          </motion.div>

          {/* Mobile-only testimonial strip */}
          <motion.div
            {...fadeUp(0.8)}
            className="lg:hidden mb-6 -mx-6 sm:-mx-8"
          >
            <div className="relative overflow-hidden">
              <Marquee pauseOnHover className="[--duration:25s]">
                {reviews.map((review) => (
                  <ReviewCard key={review.username} {...review} compact />
                ))}
              </Marquee>
            </div>
          </motion.div>

          {/* OAuth buttons (primary path) */}
          <motion.div {...fadeUp(0.6)}>
            <OAuthButtons />
          </motion.div>

          {/* Divider */}
          <motion.div {...fadeUp(0.7)} className="my-6">
            <Divider
              label={
                isLogin
                  ? "or sign in with email"
                  : "or sign up with email"
              }
            />
          </motion.div>

          {/* Email form */}
          <motion.form
            {...fadeUp(0.8)}
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">
                Email Address
              </label>
              <input
                type="email"
                placeholder="alex@example.com"
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 bg-white text-zinc-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-zinc-400"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-zinc-700">
                  Password
                </label>
                {isLogin && (
                  <a
                    href="#"
                    className="text-xs font-medium text-purple-600 hover:text-purple-700"
                  >
                    Forgot password?
                  </a>
                )}
              </div>
              <input
                type="password"
                placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"
                className="w-full h-12 px-4 rounded-xl border border-zinc-200 bg-white text-zinc-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-zinc-400"
              />
            </div>

            <button className="w-full h-12 mt-2 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-colors shadow-lg shadow-purple-500/20">
              {isLogin ? "Sign In" : "Create Account"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.form>

          {/* Toggle login/signup */}
          <motion.p
            {...fadeUp(0.9)}
            className="mt-6 text-center text-sm text-zinc-500"
          >
            {isLogin ? "Don\u2019t have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin((prev) => !prev)}
              className="font-medium text-purple-600 hover:text-purple-700 transition-colors"
            >
              {isLogin ? "Create one" : "Sign in"}
            </button>
          </motion.p>

          {/* Trust indicators */}
          <motion.div {...fadeUp(1.0)} className="mt-6">
            <TrustIndicators />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
