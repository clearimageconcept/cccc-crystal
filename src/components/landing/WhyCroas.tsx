import { Check, X } from "lucide-react";

const rows: [string, string, string][] = [
  ["Planning Method", "Manual spreadsheets", "AI forecasting models"],
  ["Data Source", "Past isolated campaigns", "Billions of global impressions"],
  ["Budget Allocation", "Gut feeling & habit", "Mathematical optimization"],
  ["Speed to Insight", "Days or weeks", "Instant generation"],
  ["Adaptability", "Static & rigid", "Dynamic & real-time"],
  ["Risk Level", "High (Spend to learn)", "Low (Learn before spending)"],
];

export function WhyCroas() {
  return (
    <section id="roadmap" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            Why CROAS
          </div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">
            The old way vs <span className="gradient-text">The CROAS way</span>
          </h2>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-violet/30 via-primary/20 to-cyan/30 blur-3xl opacity-60" />

          <div className="relative overflow-hidden rounded-3xl glass-strong">
            {/* Header row */}
            <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-white/10">
              <div className="p-5 md:p-6">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Capability
                </div>
              </div>
              <div className="p-5 md:p-6 text-center border-l border-white/5">
                <div className="font-display text-base md:text-lg font-semibold text-muted-foreground">
                  Traditional
                </div>
                <div className="mt-1 text-[11px] text-muted-foreground/70">
                  Spreadsheets & Guesswork
                </div>
              </div>
              <div className="relative p-5 md:p-6 text-center border-l border-white/5 bg-gradient-to-b from-violet/10 to-transparent">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-violet to-cyan" />
                <div className="font-display text-base md:text-lg font-semibold bg-gradient-to-r from-violet to-cyan bg-clip-text text-transparent">
                  CROAS
                </div>
                <div className="mt-1 text-[11px] text-cyan/80">
                  Predictive AI Platform
                </div>
              </div>
            </div>

            {/* Rows */}
            {rows.map(([cap, trad, croas], i) => (
              <div
                key={cap}
                className={`grid grid-cols-[1.1fr_1fr_1fr] ${
                  i !== rows.length - 1 ? "border-b border-white/5" : ""
                } hover:bg-white/[0.02] transition`}
              >
                <div className="p-4 md:p-5 text-sm font-medium text-foreground/90">
                  {cap}
                </div>
                <div className="p-4 md:p-5 border-l border-white/5 flex items-start gap-2 text-sm text-muted-foreground">
                  <X className="h-4 w-4 mt-0.5 text-destructive/80 shrink-0" />
                  <span>{trad}</span>
                </div>
                <div className="p-4 md:p-5 border-l border-white/5 flex items-start gap-2 text-sm bg-violet/[0.04]">
                  <Check className="h-4 w-4 mt-0.5 text-cyan shrink-0" />
                  <span className="font-medium">{croas}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
