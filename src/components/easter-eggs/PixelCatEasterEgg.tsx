import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Cat, Trophy, X } from "lucide-react";

type CatDirection = "left-to-right" | "right-to-left";

const INACTIVITY_DELAY = 18000;
const RETURN_DELAY = 26000;
const ACHIEVEMENT_DURATION = 5000;
const STORAGE_KEY = "mia:noir-caught";

function NoirPixelSprite() {
  return (
    <svg
      viewBox="0 0 64 46"
      role="img"
      aria-label="Gato pixelado cinza e branco"
      shapeRendering="crispEdges"
      className="pixel-cat-sprite"
    >
      <g className="pixel-cat-tail">
        <rect
          x="50"
          y="22"
          width="6"
          height="6"
          className="pixel-cat-outline"
        />
        <rect
          x="55"
          y="17"
          width="6"
          height="6"
          className="pixel-cat-outline"
        />
        <rect x="54" y="18" width="5" height="4" className="pixel-cat-fur" />
        <rect x="49" y="23" width="6" height="4" className="pixel-cat-fur" />
      </g>

      <rect
        x="14"
        y="16"
        width="40"
        height="22"
        className="pixel-cat-outline"
      />

      <rect x="18" y="12" width="8" height="8" className="pixel-cat-outline" />

      <rect x="42" y="12" width="8" height="8" className="pixel-cat-outline" />

      <rect x="20" y="10" width="5" height="6" className="pixel-cat-outline" />

      <rect x="43" y="10" width="5" height="6" className="pixel-cat-outline" />

      <rect x="18" y="17" width="34" height="18" className="pixel-cat-fur" />

      <rect x="21" y="14" width="5" height="5" className="pixel-cat-fur" />

      <rect x="42" y="14" width="5" height="5" className="pixel-cat-fur" />

      <rect x="23" y="19" width="24" height="14" className="pixel-cat-face" />

      <rect x="17" y="28" width="9" height="9" className="pixel-cat-fur" />

      <rect x="44" y="28" width="8" height="9" className="pixel-cat-fur" />

      <rect x="27" y="32" width="16" height="6" className="pixel-cat-white" />

      <rect x="27" y="22" width="4" height="4" className="pixel-cat-eye" />

      <rect x="39" y="22" width="4" height="4" className="pixel-cat-eye" />

      <rect x="34" y="27" width="4" height="3" className="pixel-cat-nose" />

      <rect x="30" y="30" width="4" height="2" className="pixel-cat-mouth" />

      <rect x="38" y="30" width="4" height="2" className="pixel-cat-mouth" />

      <g className="pixel-cat-leg pixel-cat-leg-front">
        <rect
          x="18"
          y="35"
          width="8"
          height="8"
          className="pixel-cat-outline"
        />
        <rect x="20" y="35" width="6" height="6" className="pixel-cat-white" />
      </g>

      <g className="pixel-cat-leg pixel-cat-leg-back">
        <rect
          x="43"
          y="35"
          width="8"
          height="8"
          className="pixel-cat-outline"
        />
        <rect x="43" y="35" width="6" height="6" className="pixel-cat-white" />
      </g>
    </svg>
  );
}

export function PixelCatEasterEgg() {
  const [isVisible, setIsVisible] = useState(false);

  const [isAchievementVisible, setIsAchievementVisible] = useState(false);

  const [direction, setDirection] = useState<CatDirection>("left-to-right");

  const [hasBeenCaught, setHasBeenCaught] = useState(false);

  const inactivityTimerRef = useRef<number | null>(null);

  const achievementTimerRef = useRef<number | null>(null);

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);

      inactivityTimerRef.current = null;
    }
  }, []);

  const scheduleAppearance = useCallback(
    (delay: number) => {
      clearInactivityTimer();

      if (hasBeenCaught || isVisible) {
        return;
      }

      inactivityTimerRef.current = window.setTimeout(() => {
        setDirection(Math.random() > 0.5 ? "left-to-right" : "right-to-left");

        setIsVisible(true);
      }, delay);
    },
    [clearInactivityTimer, hasBeenCaught, isVisible],
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const caughtInCurrentSession =
      window.sessionStorage.getItem(STORAGE_KEY) === "true";

    setHasBeenCaught(caughtInCurrentSession);

    if (!caughtInCurrentSession) {
      scheduleAppearance(INACTIVITY_DELAY);
    }

    const handleActivity = () => {
      if (!caughtInCurrentSession && !isVisible) {
        scheduleAppearance(INACTIVITY_DELAY);
      }
    };

    const events = [
      "mousemove",
      "keydown",
      "scroll",
      "pointerdown",
      "touchstart",
    ] as const;

    events.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity, {
        passive: true,
      });
    });

    return () => {
      clearInactivityTimer();

      events.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
    };
  }, [clearInactivityTimer, isVisible, scheduleAppearance]);

  useEffect(() => {
    return () => {
      if (achievementTimerRef.current !== null) {
        window.clearTimeout(achievementTimerRef.current);
      }
    };
  }, []);

  function handleCatExit() {
    setIsVisible(false);

    if (!hasBeenCaught) {
      scheduleAppearance(RETURN_DELAY);
    }
  }

  function catchNoir() {
    setHasBeenCaught(true);
    setIsVisible(false);
    setIsAchievementVisible(true);

    window.sessionStorage.setItem(STORAGE_KEY, "true");

    if (achievementTimerRef.current !== null) {
      window.clearTimeout(achievementTimerRef.current);
    }

    achievementTimerRef.current = window.setTimeout(() => {
      setIsAchievementVisible(false);
    }, ACHIEVEMENT_DURATION);
  }

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <>
      <AnimatePresence>
        {isVisible && (
          <button
            type="button"
            className={["pixel-cat-runner", `is-${direction}`].join(" ")}
            aria-label="Capturar Noir, o gato pixelado"
            title="NOIR.EXE"
            onClick={catchNoir}
            onAnimationEnd={handleCatExit}
          >
            <span className="pixel-cat-name">NOIR.EXE</span>

            <span className="pixel-cat-shadow" />

            <NoirPixelSprite />
          </button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAchievementVisible && (
          <motion.aside
            initial={{
              opacity: 0,
              x: 40,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: 30,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 22,
            }}
            className="pixel-cat-achievement"
            role="status"
            aria-live="polite"
          >
            <div className="pixel-cat-achievement-icon">
              <Trophy size={21} strokeWidth={1.8} />
            </div>

            <div className="pixel-cat-achievement-copy">
              <span>CONQUISTA DESBLOQUEADA</span>

              <strong>NOIR.EXE capturado!</strong>

              <small>Você encontrou o gato secreto.</small>
            </div>

            <button
              type="button"
              aria-label="Fechar conquista"
              onClick={() => {
                setIsAchievementVisible(false);
              }}
            >
              <X size={15} />
            </button>

            <Cat
              className="pixel-cat-achievement-watermark"
              size={56}
              strokeWidth={1.2}
            />
          </motion.aside>
        )}
      </AnimatePresence>
    </>,
    document.body,
  );
}
