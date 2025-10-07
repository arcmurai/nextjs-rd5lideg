"use client"
import React from "react";
import { motion } from "framer-motion";
import { Globe2, ShieldCheck, ChevronRight, CreditCard, Bitcoin, Flag, X } from "lucide-react";

const colors = {
  primary: "#17A4FF",
  dark: "#0A0F1B",
  card: "#0F1526",
};

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`w-full max-w-6xl mx-auto px-4 md:px-8 ${className}`}>{children}</section>
);

const CTA = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="group inline-flex items-center gap-2 rounded-2xl bg-[var(--xornite)] px-5 py-3 text-sm font-semibold text-black shadow-[0_8px_30px_rgba(23,164,255,0.4)] hover:shadow-[0_10px_38px_rgba(23,164,255,0.55)] transition-shadow"
  >
    {children}
    <ChevronRight className="size-4 translate-x-0 transition-transform group-hover:translate-x-0.5" />
  </button>
);

const REGIONS = [
  { key: "asia", name: "Neo-Asia", desc: "Founders’ capital of trade routes & megacities" },
  { key: "americas", name: "Neo-Americas", desc: "Frontier coasts, stratified skylines, data ranches" },
  { key: "europe", name: "Neo-Europe", desc: "Old stone, new circuits — culture districts" },
  { key: "africa", name: "Neo-Africa", desc: "Solar belts, green corridors, creator hubs" },
  { key: "oceania", name: "Neo-Oceania", desc: "Archipelagos, reef cities, festival harbors" },
  { key: "me", name: "Neo-Middle East", desc: "Desert spires, maritime freeports, oasis towns" },
];

const TIERS = [
  { key: "bronze", name: "Bronze Land", price: 99, perks: ["Founders’ badge", "Parcel certificate"] },
  { key: "silver", name: "Silver Land", price: 249, perks: ["Near trade hubs", "Name your district"] },
  { key: "gold", name: "Gold Land", price: 499, perks: ["Capital adjacency", "Royal Crest badge", "Early event invites"] },
];

export default function XorneoMetaverse() {
  const [region, setRegion] = React.useState(null);
  const [tier, setTier] = React.useState(null);
  const [showCheckout, setShowCheckout] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [pay, setPay] = React.useState("card");

  React.useEffect(() => {
    document.documentElement.style.setProperty("--xornite", colors.primary);
  }, []);

  const startBuy = (r) => {
    setRegion(r);
    setTier(TIERS[0]);
    setShowCheckout(true);
  };

  const total = tier ? tier.price : 0;

  return (
    <div className="min-h-screen w-full text-white" style={{ background: `${colors.dark}` }}>
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-white/10 backdrop-blur bg-[#0A0F1B]/70">
        <Section className="flex items-center justify-between py-3">
          <a href="#" className="flex items-center gap-3">
            <div className="aspect-square size-9 rounded-xl bg-[var(--xornite)]/15 grid place-items-center border border-white/10">
              <Globe2 className="size-5 text-[var(--xornite)]" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-widest text-white/90">Xorneo</div>
              <div className="-mt-1 text-[10px] tracking-[0.25em] text-white/60">METAVERSE</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#regions" className="hover:text-white">Regions</a>
            <a href="#how" className="hover:text-white">How it works</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <CTA onClick={() => startBuy(REGIONS[0])}>Get Land</CTA>
          </div>
        </Section>
      </header>

      {/* HERO */}
      <Section className="pt-16 md:pt-24 pb-10">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-semibold leading-tight"
          >
            The world is opening again.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-3 text-xl md:text-2xl text-white/90"
          >
            Six continents. Endless potential.<br />Choose your land and start shaping the new frontier.
          </motion.p>
          <p className="mt-5 text-white/70 max-w-2xl">
            The Xorneo Metaverse begins with a map — a new vision of ownership, powered by design and driven by discovery. Select your region, choose your tier, and claim your place in the new world economy.
          </p>
          <div className="mt-8 w-full">
            <img src="/images/world-map-grid.png" alt="Xorneo World Map" className="rounded-2xl border border-white/10 w-full aspect-[2/1] object-cover" />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CTA onClick={() => document.getElementById("regions")?.scrollIntoView({ behavior: 'smooth' })}>Browse Regions</CTA>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <ShieldCheck className="size-3.5" /> Secure ownership · Card or Crypto
            </span>
          </div>
        </div>
      </Section>

      {/* REGIONS GRID */}
      <Section id="regions" className="pb-6 md:pb-10">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Choose a Region</h2>
            <p className="text-white/70 text-sm mt-1">Founders’ Phase · Limited parcels per continent</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REGIONS.map((r) => (
            <div key={r.key} className="group rounded-2xl border border-white/10 bg-gradient-to-br from-black to-[#0A0F1B] relative overflow-hidden">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_#17A4FF_1px,_transparent_1px)] bg-[length:20px_20px]" />
              <div className="p-5 relative z-10">
                <div className="flex items-center gap-2 text-[var(--xornite)] mb-1">
                  <Flag className="size-4" />
                  <span className="text-white font-medium">{r.name}</span>
                </div>
                <p className="text-sm text-white/70">{r.desc}</p>
                <div className="mt-4">
                  <CTA onClick={() => startBuy(r)}>Buy in {r.name}</CTA>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0F1526] p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm uppercase tracking-widest text-white/80">Checkout</div>
              <button className="p-1 rounded-lg hover:bg-white/10" onClick={() => setShowCheckout(false)}>
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-white/60">Region</div>
              <div className="font-medium">{region?.name}</div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {TIERS.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTier(t)}
                  className={`rounded-xl border px-3 py-3 text-xs text-left ${tier?.key === t.key
                    ? "border-[var(--xornite)] bg-[var(--xornite)]/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                >
                  <div className="font-medium">{t.name}</div>
                  <div className="mt-1">${t.price}</div>
                </button>
              ))}
            </div>

            <div className="mt-3">
              <label className="text-xs text-white/60">Email for receipt & certificate</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@xorneo.com"
                className="mt-1 w-full rounded-xl border border-white/15 bg-white/5 px-3 py-3 text-sm outline-none placeholder:text-white/40 focus:border-[var(--xornite)]"
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => setPay("card")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm ${pay === "card"
                  ? "border-[var(--xornite)] bg-[var(--xornite)]/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
              >
                <CreditCard className="size-4" /> Card
              </button>
              <button
                onClick={() => setPay("crypto")}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm ${pay === "crypto"
                  ? "border-[var(--xornite)] bg-[var(--xornite)]/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
              >
                <Bitcoin className="size-4" /> Crypto
              </button>
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
              <div className="text-white/70">Total</div>
              <div className="text-lg font-semibold">${total}</div>
            </div>

            <CTA onClick={() => alert(`Reserved: ${tier?.name} in ${region?.name} — receipt to ${email}. (Integrate Stripe/Onchain next.)`)}>
              Reserve Parcel
            </CTA>
            <div className="mt-2 text-[11px] text-white/50">
              Every owner receives a digital certificate and Founders’ Badge — proof of early ownership.
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="mt-10 border-t border-white/10">
        <Section className="py-8 text-xs text-white/60">
          ©️ {new Date().getFullYear()} Xorneo Federation — Founders’ Map · Land-only phase. Building tools unlock in future updates.
        </Section>
      </footer>
    </div>
  );
}