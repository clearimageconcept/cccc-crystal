import { Check, X, FileSpreadsheet, RefreshCw, Database, Wallet, Zap, Shield } from "lucide-react";

const rows: {
  icon: React.ReactNode;
  cap: string;
  trad: string;
  croas: string;
}[] = [
  { icon: <FileSpreadsheet className="h-4 w-4" />, cap: "Planning Method",     trad: "Manual spreadsheets",        croas: "AI prediction models" },
  { icon: <Database className="h-4 w-4" />,        cap: "Data Source",         trad: "Past isolated campaigns",    croas: "Billions of global impressions" },
  { icon: <Wallet className="h-4 w-4" />,          cap: "Budget Allocation",   trad: "Gut feeling & habit",        croas: "Mathematical optimization" },
  { icon: <Zap className="h-4 w-4" />,             cap: "Speed to Insight",    trad: "Days or weeks",              croas: "Instant generation" },
  { icon: <RefreshCw className="h-4 w-4" />,        cap: "Adaptability",        trad: "Static & rigid",             croas: "Dynamic & real time" },
  { icon: <Shield className="h-4 w-4" />,          cap: "Risk Level",          trad: "High. Spend to learn.",      croas: "Low. Learn before spending." },
];

export function WhyCroas() {
  return (
    <section id="roadmap" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <div className="section-kicker">
            Why CIROAS
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-[color:var(--ink)]">
            The old way vs <span className="gradient-text">The CIROAS way</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Six ways predictive AI puts your ad budget on rails, side by side with
            the way most teams still plan today.
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-accent/40 via-accent/30 to-transparent blur-3xl" />

          {/* Desktop / tablet table */}
          <div className="relative hidden md:block overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(15,23,42,0.18)]">
            <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-border">
              <div className="p-5 md:p-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Capability</div>
              </div>
              <div className="p-5 md:p-6 text-center border-l border-border">
                <div className="font-display text-base md:text-lg font-semibold text-muted-foreground">Traditional</div>
                <div className="mt-1 text-[11px] text-muted-foreground">Spreadsheets & Guesswork</div>
              </div>
              <div className="relative p-5 md:p-6 text-center border-l border-border bg-gradient-to-b from-accent to-card">
                <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-primary via-cyan to-primary" />
                <div className="inline-flex items-center gap-1.5 font-display text-base md:text-lg font-semibold bg-gradient-to-r from-primary to-cyan bg-clip-text text-transparent">
                  <RefreshCw className="h-4 w-4 text-primary" />
                  CIROAS
                </div>
                <div className="mt-1 text-[11px] text-primary/80 font-medium">Predictive AI Platform</div>
              </div>
            </div>

            {rows.map((r, i) => (
              <div
                key={r.cap}
                className={`grid grid-cols-[1.1fr_1fr_1fr] ${i !== rows.length - 1 ? "border-b border-border" : ""} group transition`}
              >
                <div className="p-4 md:p-5 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-primary transition">
                    {r.icon}
                  </span>
                  <span className="text-sm font-medium text-foreground">{r.cap}</span>
                </div>
                <div className="p-4 md:p-5 border-l border-border flex items-start gap-2 text-sm text-muted-foreground">
                  <X className="h-4 w-4 mt-0.5 text-destructive shrink-0" />
                  <span>{r.trad}</span>
                </div>
                <div className="p-4 md:p-5 border-l border-border flex items-start gap-2 text-sm bg-accent/40 group-hover:bg-accent/70 transition">
                  <span className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan shrink-0">
                    <Check className="h-3 w-3 text-primary-foreground" strokeWidth={3} />
                  </span>
                  <span className="font-medium text-foreground">{r.croas}</span>
                </div>
              </div>
            ))}

            <div className="grid grid-cols-[1.1fr_2fr] border-t border-border bg-muted/60">
              <div className="p-4 md:p-5 text-xs uppercase tracking-widest text-muted-foreground font-semibold">
                Bottom Line
              </div>
              <div className="p-4 md:p-5 border-l border-border text-sm text-foreground">
                Teams on CIROAS report{" "}
                <span className="font-semibold text-primary">2.3× higher ROAS</span>{" "}
                and cut planning cycles from weeks to minutes.
              </div>
            </div>
          </div>

          {/* Mobile stacked view */}
          <div className="relative md:hidden space-y-4">
            {rows.map((r) => (
              <div
                key={r.cap}
                className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
              >
                <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-muted/60">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-card text-muted-foreground border border-border">
                    {r.icon}
                  </span>
                  <span className="text-sm font-semibold text-foreground">{r.cap}</span>
                </div>
                <div className="grid grid-cols-2 divide-x divide-border text-sm">
                  <div className="p-3">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
                      <X className="h-3 w-3 text-destructive" />
                      Traditional
                    </div>
                    <div className="mt-1.5 text-muted-foreground">{r.trad}</div>
                  </div>
                  <div className="p-3 bg-accent/40">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-primary font-semibold">
                      <RefreshCw className="h-3 w-3" />
                      CIROAS
                    </div>
                    <div className="mt-1.5 text-foreground font-medium">{r.croas}</div>
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-muted/60 p-4 text-sm text-foreground">
              Teams on CIROAS report{" "}
              <span className="font-semibold text-primary">2.3× higher ROAS</span>{" "}
              and cut planning cycles from weeks to minutes.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
