import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SignalLogo } from "@/src/components/shared/SignalLogo";

export default function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/analyze", label: "Analyze" },
    { href: "/#pricing", label: "Pricing" },
  ];

  return (
    <div className="min-h-screen bg-warm-bg text-ink font-sans selection:bg-lilac/50">
      {/* Ambient background glow */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-lilac/30 blur-[120px] rounded-full mix-blend-multiply" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-lilac/20 blur-[120px] rounded-full mix-blend-multiply" />
      </div>

      <div className="sticky top-0 z-50 pt-4 pb-4 px-4 sm:px-6 w-full max-w-7xl mx-auto">
        <header className="h-16 px-4 sm:px-6 flex items-center justify-between bg-warm-bg/90 backdrop-blur-xl border border-ink/10 rounded-2xl shadow-sm">
          <Link to="/" className="flex items-center gap-2 group">
            <SignalLogo size="md" />
            <span className="font-heading font-bold text-xl tracking-tight uppercase">Signal</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-ink-light hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to!}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.to ? "text-ink" : "text-ink-light hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              to="/auth"
              className="text-sm font-semibold text-white px-5 py-2 rounded-full transition-all hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg, #A855F7, #6366F1)" }}
            >
              Start Free
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-ink hover:bg-ink/5 transition-colors cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 bg-card/95 backdrop-blur-xl border border-ink/10 rounded-2xl shadow-lg p-4 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.href ? (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-ink-light hover:bg-ink/5 hover:text-ink transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to!}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? "bg-lilac/10 text-lilac-dark"
                      : "text-ink-light hover:bg-ink/5 hover:text-ink"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              to="/auth"
              className="mt-2 text-center text-sm font-semibold text-white px-5 py-3 rounded-full transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #A855F7, #6366F1)" }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Free
            </Link>
          </div>
        )}
      </div>

      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  );
}
