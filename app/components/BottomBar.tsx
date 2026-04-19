import { SITE } from "@/lib/site";

export default function BottomBar() {
  return (
    <div className="relative z-10 flex items-end justify-between">
      <div className="flex gap-5">
        <a
          href={SITE.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#333] transition-colors duration-200 hover:text-[#e8e8e8]"
        >
          LinkedIn
        </a>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#333] transition-colors duration-200 hover:text-[#e8e8e8]"
        >
          GitHub
        </a>
        <a
          href={SITE.cvPath}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#333] transition-colors duration-200 hover:text-[#e8e8e8]"
        >
          CV
        </a>
      </div>

      <div className="font-mono text-[10px] text-[#2a2a2a]">
        <span className="md:hidden">tap a word →</span>
        <span className="hidden md:inline">hover a word →</span>
      </div>
    </div>
  );
}
