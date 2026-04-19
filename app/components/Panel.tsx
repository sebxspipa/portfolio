import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/lib/site";

type PanelProps = {
  active: string | null;
};

const EASE = [0.25, 0.1, 0.25, 1] as const;

/** Unified card footprint — all four sections */
const cardClass =
  "w-full max-w-[420px] rounded-xl border border-[#1f1f1f] bg-[#111] sm:max-w-[440px] h-[min(440px,calc(100vh-11rem))]";

function Tag({
  accent,
  children,
  href,
}: {
  accent?: boolean;
  children: React.ReactNode;
  href?: string;
}) {
  const className = `inline-block rounded border-[0.5px] px-1.5 py-0.5 font-mono text-[9px] transition-colors duration-200 ease-out ${
    accent
      ? "border-[rgba(200,245,66,0.3)] text-[#c8f542]"
      : "border-[#222] text-[#555] hover:border-[#333] hover:text-[#e8e8e8]"
  }`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return <span className={className}>{children}</span>;
}

export default function Panel({ active }: PanelProps) {
  const live = SITE.publicProof.liveUrl;

  return (
    <div className="relative min-h-0 w-full max-w-[440px] shrink-0">
      <AnimatePresence mode="wait">
        {active ? (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`${cardClass} flex flex-col overflow-hidden`}
          >
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-6 pb-6 pt-6 md:px-7 md:pb-7 md:pt-7">
              {active === "work" && (
                <>
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#444]">
                    internship · confidential
                  </div>
                  <p className="mt-4 font-sans text-[13px] leading-relaxed text-[#888]">
                    <strong className="font-normal text-[#e8e8e8]">
                      SAP → Python → SQL → Power BI
                    </strong>
                    . {SITE.internshipMetrics.dataSources} sources,{" "}
                    {SITE.internshipMetrics.dashboards} dashboards,{" "}
                    {SITE.internshipMetrics.stakeholderTeams} teams. Not public.
                  </p>
                  <p className="mt-3 font-mono text-[10px] leading-relaxed text-[#333]">
                    Public proof: set URLs in{" "}
                    <span className="text-[#555]">lib/site.ts</span>.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["SAP", "Python", "SQL", "Power BI"].map((t) => (
                      <Tag key={t} accent>
                        {t}
                      </Tag>
                    ))}
                    <Tag>ETL</Tag>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <a
                      href={SITE.publicProof.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded border border-[#333] px-2.5 py-1.5 font-mono text-[10px] text-[#c8f542] transition-colors duration-200 hover:border-[#c8f542]"
                    >
                      GitHub
                    </a>
                    {live ? (
                      <a
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded border border-[#333] px-2.5 py-1.5 font-mono text-[10px] text-[#e8e8e8] transition-colors duration-200 hover:border-[#e8e8e8]"
                      >
                        Live
                      </a>
                    ) : null}
                  </div>
                </>
              )}

              {active === "about" && (
                <>
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#444]">
                    the crossover
                  </div>
                  <p className="mt-4 font-sans text-[13px] leading-relaxed text-[#888]">
                    Mechanical engineer with production analytics —{" "}
                    <strong className="font-normal text-[#e8e8e8]">
                      SAP, Python, SQL, Power BI
                    </strong>
                    .
                  </p>
                  <p className="mt-3 font-sans text-[13px] leading-relaxed text-[#888]">
                    Systems thinking from engineering carries into data work.
                  </p>
                  <p className="mt-3 font-sans text-[13px] leading-relaxed text-[#888]">
                    <strong className="font-normal text-[#e8e8e8]">
                      US Green Card
                    </strong>
                    . Junior analyst roles.
                  </p>
                </>
              )}

              {active === "skills" && (
                <>
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#444]">
                    stack
                  </div>
                  <p className="mt-4 font-sans text-[13px] leading-relaxed text-[#888]">
                    <strong className="font-normal text-[#e8e8e8]">
                      SQL → Python → Power BI
                    </strong>
                    ; SAP ERP. ETL, modeling, KPIs, Excel/VBA.
                  </p>
                  <p className="mt-3 font-sans text-[13px] leading-relaxed text-[#888]">
                    Next: dbt · Pandas · Tableau
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["SQL", "Python", "Power BI", "SAP"].map((t) => (
                      <Tag key={t} accent>
                        {t}
                      </Tag>
                    ))}
                    {["ETL", "KPIs"].map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </>
              )}

              {active === "contact" && (
                <>
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#444]">
                    let&apos;s talk
                  </div>
                  <p className="mt-4 font-sans text-[13px] leading-relaxed text-[#888]">
                    Available · no sponsorship.
                  </p>
                  <p className="mt-2">
                    <a
                      className="font-sans text-[13px] text-[#e8e8e8] underline decoration-[#333] underline-offset-2 transition-colors duration-200 hover:decoration-[#c8f542]"
                      href={`mailto:${SITE.email}`}
                    >
                      {SITE.email}
                    </a>
                  </p>
                  <p className="mt-3 font-sans text-[13px] leading-relaxed text-[#888]">
                    {SITE.location}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    <Tag href={SITE.linkedIn}>LinkedIn</Tag>
                    <Tag href={SITE.github}>GitHub</Tag>
                    <Tag href={SITE.cvPath}>CV</Tag>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
