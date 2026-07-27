import { useState } from "react";
import { motion } from "motion/react";
import { SystemStatusPanel } from "../components/hero/SystemStatusPanel";
import { HeroProfileWindow } from "../components/hero/HeroProfileWindow";
import { MiaPortrait } from "../components/hero/MiaPortrait";
import { InstalledPrograms } from "../components/hero/InstalledPrograms";
import { HeroShortcuts } from "../components/hero/HeroShortcuts";
import { HeroStatusBar } from "../components/hero/HeroStatusBar";

import { welcomeMessages } from "../data/hero.data";
import { useTypingText } from "../hooks/useTypingText";
import { useCurrentTime } from "../hooks/useCurrentTime";
import { MinesweeperEasterEgg } from "../components/hero/MinesweeperEasterEgg";

export function Hero() {
  const [isMinesweeperOpen, setIsMinesweeperOpen] = useState(false);

  const time = useCurrentTime();
  const welcomeText = useTypingText(welcomeMessages);

  function openMinesweeper() {
    setIsMinesweeperOpen(true);
  }

  function closeMinesweeper() {
    setIsMinesweeperOpen(false);
  }

  return (
    <section
      id="inicio"
      className="retro-hero min-h-screen px-2 pb-4 pt-[82px] sm:px-5 sm:pt-[94px] lg:px-7 lg:pb-7"
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.985,
          y: 18,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="desktop-frame mx-auto max-w-[1640px]"
      >
        <div className="hero-layout-grid relative z-10 grid gap-5 p-2 sm:p-5 lg:grid-cols-[230px_minmax(0,1fr)_130px] lg:p-7">
          <SystemStatusPanel time={time} />

          <div className="hero-main-content relative z-20 min-w-0 space-y-5">
            <div className="hero-profile-shell">
              <HeroProfileWindow welcomeText={welcomeText} />

              <MiaPortrait />
            </div>

            <InstalledPrograms />
          </div>

          <HeroShortcuts onOpenMinesweeper={openMinesweeper} />
        </div>

        <HeroStatusBar />
      </motion.div>

      <MinesweeperEasterEgg
        isOpen={isMinesweeperOpen}
        onClose={closeMinesweeper}
      />
    </section>
  );
}
