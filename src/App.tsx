import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { BootScreen } from "./components/BootScreen";
import { Header } from "./components/Header";
import { Contact } from "./sections/Contact";
import { Hero } from "./sections/Hero";
import { Journey } from "./sections/Journey";
import { Projects } from "./sections/Projects";
import { Stack } from "./sections/Stack";
import { PixelCatEasterEgg } from "./components/easter-eggs/PixelCatEasterEgg";

function App() {
  const [isBooting, setIsBooting] = useState(true);

  return (
    <AnimatePresence mode="wait">
      {isBooting ? (
        <BootScreen
          key="boot"
          onComplete={() => {
            setIsBooting(false);
          }}
        />
      ) : (
        <motion.div
          key="portfolio"
          initial={{
            opacity: 0,
            filter: "brightness(1.4)",
          }}
          animate={{
            opacity: 1,
            filter: "brightness(1)",
          }}
          transition={{
            duration: 0.55,
          }}
          className="relative min-h-screen overflow-x-hidden bg-background text-foreground"
        >
          <BackgroundEffects />

          <div className="relative z-10">
            <PixelCatEasterEgg />
            <Header />

            <main>
              <Hero />
              <Journey />
              <Projects />
              <Stack />
              <Contact />
            </main>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
