import { motion } from "motion/react";
import {
  Bomb,
  BriefcaseBusiness,
  FolderKanban,
  Mail,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { DesktopShortcut } from "./DesktopShortcut";

type HeroShortcutsProps = {
  onOpenMinesweeper: () => void;
};

export function HeroShortcuts({
  onOpenMinesweeper,
}: HeroShortcutsProps) {
  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.55,
        delay: 0.2,
      }}
      className="hero-shortcuts-panel relative z-10 hidden flex-col items-center gap-7 lg:flex"
    >
      <DesktopShortcut
        label="Projetos"
        href="#projetos"
        icon={
          <FolderKanban
            size={34}
            strokeWidth={1.7}
          />
        }
      />

      <DesktopShortcut
        label="Currículo"
        href="/curriculo.pdf"
        external
        icon={
          <BriefcaseBusiness
            size={34}
            strokeWidth={1.7}
          />
        }
      />

      <DesktopShortcut
        label="GitHub"
        href="https://github.com/MillenaLameri"
        external
        icon={<FaGithub size={32} />}
      />

      <DesktopShortcut
        label="Contato"
        href="#contato"
        icon={
          <Mail
            size={34}
            strokeWidth={1.7}
          />
        }
      />

      <button
        type="button"
        className="desktop-shortcut group"
        onClick={onOpenMinesweeper}
        aria-label="Abrir Campo Minado"
        title="Abrir Campo Minado"
      >
        <div className="desktop-shortcut-icon">
          <Bomb
            size={34}
            strokeWidth={1.7}
          />
        </div>

        <span>Campo Minado</span>
      </button>
    </motion.aside>
  );
}