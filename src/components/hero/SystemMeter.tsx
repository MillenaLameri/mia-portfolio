import { motion } from "motion/react";

type SystemMeterProps = {
  label: string;
  value: number;
};

export function SystemMeter({
  label,
  value,
}: SystemMeterProps) {
  const normalizedValue = Math.min(
    100,
    Math.max(0, value),
  );

  return (
    <div className="flex items-center gap-3">
      <span className="w-9 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)]">
        {label}
      </span>

      <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[var(--retro-ink)] bg-[var(--retro-paper)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${normalizedValue}%` }}
          transition={{
            duration: 0.9,
            delay: 0.4,
          }}
          className="h-full bg-[var(--retro-accent-strong)]"
        />
      </div>
    </div>
  );
}
