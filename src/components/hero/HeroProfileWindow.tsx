import { motion } from "motion/react";
import {
  ArrowRight,
  FileDown,
  FolderKanban,
  MapPin,
} from "lucide-react";
import { WindowButtons } from "../ui/WindowButtons";


type HeroProfileWindowProps = {
  welcomeText: string;
};

const stats = [
  {
    value: "5+",
    label: "anos",
  },
  {
    value: "FULL",
    label: "stack",
  },
  {
    value: "WEB+",
    label: "mobile",
  },
];

export function HeroProfileWindow({
  welcomeText,
}: HeroProfileWindowProps) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 24,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.65,
        delay: 0.1,
      }}
      className="os-window hero-profile-window"
    >
      <div className="os-titlebar">
        <WindowButtons />

        <span className="min-w-0 truncate font-mono text-[7px] font-bold uppercase tracking-[0.08em] sm:text-[9px] sm:tracking-[0.12em]">
          /home/mia/profile.exe
        </span>

        <span className="hidden font-mono text-[8px] uppercase tracking-[0.1em] text-[var(--retro-ink)]/55 sm:inline">
          ONLINE
        </span>
      </div>

      <div className="hero-profile-content">
        <div className="hero-intro-row flex flex-wrap items-start justify-between gap-4">
          <div
            className="speech-bubble flex min-h-[52px] w-full max-w-[470px] items-center"
            aria-live="polite"
          >
            <span>{welcomeText}</span>

            <span
              aria-hidden="true"
              className="typing-caret ml-1 inline-block h-[1.15em] w-[2px] shrink-0 bg-[var(--retro-ink)]"
            />
          </div>

          <div className="hero-location flex items-center gap-2 pt-3 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)]/55 sm:text-[9px]">
            <MapPin size={13} />
            Vitória — ES
          </div>
        </div>

        <div className="mt-7 sm:mt-8">
          <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[var(--retro-ink)]/50 sm:text-[10px] sm:tracking-[0.22em]">
            React • React Native • .NET • Node.js
          </p>

          <h1 className="hero-title mt-4 font-display uppercase leading-[0.82] tracking-[-0.035em] text-[var(--retro-ink)]">
            Full Stack
            <span className="block text-[var(--retro-accent-dark)]">
              Developer
            </span>
          </h1>

          <p className="hero-description mt-6 max-w-3xl font-mono text-[10px] leading-6 text-[var(--retro-ink)]/70 sm:text-xs sm:leading-7">
            Desenvolvo produtos digitais completos, da interface às
            APIs, integrações e bancos de dados. Crio aplicações web e
            mobile intuitivas, escaláveis e alinhadas às necessidades
            reais do negócio.
          </p>
        </div>

        <div className="hero-stats mt-6 grid grid-cols-3 gap-2 sm:mt-7">
          {stats.map((stat) => (
            <div key={stat.label} className="retro-stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-actions mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:pt-8">
          <a href="#projetos" className="os-primary-button group">
            <FolderKanban size={16} />
            Ver projetos
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

          <a
            href="/curriculo.pdf"
            target="_blank"
            rel="noreferrer"
            className="os-secondary-button"
          >
            <FileDown size={16} />
            Abrir currículo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
