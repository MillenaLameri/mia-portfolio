import {
  Play,
  Volume2,
} from "lucide-react";

export function HeroStatusBar() {
  return (
    <div className="hero-statusbar relative z-10 mx-4 mb-4 flex flex-col gap-3 border-2 border-[var(--retro-ink)] bg-[var(--retro-paper)] px-4 py-3 sm:mx-6 sm:flex-row sm:items-center sm:justify-between lg:mx-7">
      <div className="flex items-center gap-3 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)]">
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--retro-accent-dark)]" />
        System ready — available for new opportunities
      </div>

      <div className="flex items-center gap-3">
        <Play size={12} fill="currentColor" />

        <div className="h-2 w-28 overflow-hidden rounded-full border border-[var(--retro-ink)]">
          <div className="h-full w-[74%] bg-[var(--retro-accent-strong)]" />
        </div>

        <Volume2 size={13} />
      </div>
    </div>
  );
}
