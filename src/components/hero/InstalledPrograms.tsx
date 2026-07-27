import { motion } from "motion/react";
import { WindowButtons } from "../ui/WindowButtons";
import { stackGroups } from "../../data/hero.data";


export function InstalledPrograms() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: 0.25,
      }}
      className="hero-installed-programs os-window overflow-hidden"
    >
      <div className="os-titlebar">
        <WindowButtons />

        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em]">
          installed_programs.exe
        </span>

        <span className="font-mono text-[8px] text-[var(--retro-ink)]/50">
          {String(stackGroups.length).padStart(2, "0")} modules
        </span>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
        {stackGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div key={group.title} className="stack-program">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                  <Icon size={18} />
                </div>

                <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                  {group.title}
                </h2>
              </div>

              <div className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-2 border-t border-[var(--retro-ink)]/15 pt-2"
                  >
                    <span className="font-mono text-[8px] uppercase tracking-[0.08em] text-[var(--retro-ink)]/65">
                      {item}
                    </span>

                    <span className="h-2.5 w-10 rounded-full border border-[var(--retro-ink)] bg-[var(--retro-accent-strong)]/70" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
