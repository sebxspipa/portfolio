import { SITE } from "@/lib/site";

export default function TopBar() {
  return (
    <div className="relative z-10 flex items-start justify-between">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-[#444]">
          portfolio
        </div>
        <div className="font-sans text-[28px] font-light tracking-[-0.02em] text-[#e8e8e8]">
          {SITE.name}
        </div>
        <div className="font-mono text-[11px] text-[#555]">
          mechanical engineer → data & analytics
        </div>
        <div className="mt-2 max-w-[280px] font-mono text-[10px] leading-snug text-[#333] sm:max-w-none">
          SQL · Python · Power BI · ETL — junior data analyst
        </div>
      </div>

      <div className="max-w-[min(100%,220px)] text-right sm:max-w-none">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#555]">
          <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#c8f542]" />
          <span className="leading-snug">
            seeking junior data analyst roles
          </span>
        </div>
        <div className="mt-1.5 font-mono text-[10px] leading-snug text-[#2a2a2a]">
          {SITE.location}
        </div>
        <div className="mt-1 font-mono text-[10px] leading-snug text-[#333]">
          US Green Card · work authorized
        </div>
      </div>
    </div>
  );
}
