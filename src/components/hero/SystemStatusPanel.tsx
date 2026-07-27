import { motion } from "motion/react";
import {
  Monitor,
  Music2,
  Pause,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { SystemMeter } from "./SystemMeter";

type SystemStatusPanelProps = {
  time: string;
};

export function SystemStatusPanel({
  time,
}: SystemStatusPanelProps) {
  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: -20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.55,
        delay: 0.15,
      }}
      className="hero-system-panel relative z-10 hidden space-y-5 lg:block"
    >
      <div className="os-window">
        <div className="os-titlebar justify-center">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.13em]">
            System Status
          </span>
        </div>

        <div className="p-4">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
            <Monitor
              size={42}
              strokeWidth={1.6}
              className="text-[var(--retro-ink)]"
            />
          </div>

          <div className="mt-5 text-center font-mono text-3xl font-bold tracking-[0.06em] text-[var(--retro-ink)]">
            {time}
          </div>

          <div className="mt-6 space-y-3">
            <SystemMeter label="VOL" value={82} />
            <SystemMeter label="CPU" value={36} />
            <SystemMeter label="RAM" value={64} />
          </div>

          <div className="mt-6 border-t-2 border-[var(--retro-ink)] pt-4">
            <div className="flex gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-[var(--retro-ink)] bg-[var(--retro-accent-strong)]">
                <Music2 size={24} />
              </div>

              <div className="min-w-0">
                <p className="truncate font-mono text-[9px] font-bold uppercase tracking-[0.08em]">
                  Currently coding
                </p>

                <p className="mt-1 truncate font-mono text-[8px] text-[var(--retro-ink)]/60">
                  focus_mode.mp3
                </p>

                <div className="mt-2 flex items-center gap-3">
                  <SkipBack size={13} fill="currentColor" />
                  <Pause size={13} fill="currentColor" />
                  <SkipForward size={13} fill="currentColor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="os-window">
        <div className="p-4">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]">
            Session
          </p>

          <p className="mt-3 font-mono text-[9px] leading-5 text-[var(--retro-ink)]/65">
            Full Stack
            <br />
            Mobile Developer
            <br />
            Vitória — ES
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
