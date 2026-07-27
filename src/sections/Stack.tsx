import type { IconType } from "react-icons";
import {
  SiAngular,
  SiCss,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiGit,
  SiHtml5,
  SiIonic,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSharp,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  FaDatabase,
  FaMicrosoft,
} from "react-icons/fa";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Command,
  Home,
  MousePointer2,
} from "lucide-react";
import { motion } from "motion/react";
import { WindowReveal } from "../components/WindowReveal";

type Technology = {
  name: string;
  icon: IconType;
};

const technologies: Technology[] = [
  {
    name: "React",
    icon: SiReact,
  },
  {
    name: "React Native",
    icon: SiReact,
  },
  {
    name: "Angular",
    icon: SiAngular,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
  },
  {
    name: "HTML",
    icon: SiHtml5,
  },
  {
    name: "CSS",
    icon: SiCss,
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
  },
  {
    name: "Expo",
    icon: SiExpo,
  },
  {
    name: "Ionic",
    icon: SiIonic,
  },
  {
    name: ".NET",
    icon: SiDotnet,
  },
  {
    name: "C#",
    icon: SiSharp,
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
  },
  {
    name: "SQL Server",
    icon: FaDatabase,
  },
  {
    name: "Azure",
    icon: FaMicrosoft,
  },
  {
    name: "Docker",
    icon: SiDocker,
  },
  {
    name: "Git",
    icon: SiGit,
  },
];

const menuItems = [
  "File",
  "Edit",
  "View",
  "Go",
  "Tools",
  "Objects",
];

function WindowButtons() {
  return (
    <div
      className="os-window-buttons"
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </div>
  );
}

export function Stack() {
  return (
    <section
      id="stack"
      className="section-shell relative z-10 pb-20 pt-6 sm:pb-24 sm:pt-8"
    >
      <WindowReveal className="os-window mac-stack-window">
        <div className="os-titlebar">
          <WindowButtons />

          <span className="min-w-0 truncate text-center font-mono text-[8px] font-extrabold uppercase tracking-[0.12em] text-[var(--retro-ink)] sm:text-[10px] sm:tracking-[0.15em]">
            /home/mia/skills_library.exe
          </span>

          <span className="hidden font-mono text-[7px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)] opacity-45 sm:inline">
            {technologies.length} ITEMS
          </span>
        </div>

        <div className="mac-stack-menubar">
          <div className="mac-stack-menu-left">
            <Command
              size={15}
              strokeWidth={2.2}
            />

            {menuItems.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="mac-stack-menu-right">
            <span>SKILLS</span>
            <span className="mac-stack-menu-status" />
          </div>
        </div>

        <div className="mac-stack-shell">
          <div className="mac-stack-inner">
            <div className="mac-stack-heading">
              <Home
                size={22}
                strokeWidth={1.8}
              />

              <div>
                <p className="mac-stack-kicker">
                  DEVELOPMENT TOOLBOX
                </p>

                <h2>
                  STACKS
                </h2>
              </div>

              <Home
                size={22}
                strokeWidth={1.8}
              />
            </div>

            <div className="mac-stack-divider" />

            <div className="mac-stack-grid">
              {technologies.map(
                (technology, index) => {
                  const Icon = technology.icon;

                  return (
                    <motion.div
                      key={technology.name}
                      initial={{
                        opacity: 0,
                        y: 12,
                        scale: 0.92,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      viewport={{
                        once: true,
                        amount: 0.25,
                      }}
                      transition={{
                        duration: 0.32,
                        delay: index * 0.025,
                      }}
                      whileHover={{
                        y: -3,
                      }}
                      className="mac-skill-item"
                      tabIndex={0}
                    >
                      <div className="mac-skill-icon-frame">
                        <Icon
                          aria-hidden="true"
                          className="mac-skill-icon"
                        />
                      </div>

                      <span className="mac-skill-label">
                        {technology.name}
                      </span>
                    </motion.div>
                  );
                },
              )}
            </div>

            <div className="mac-stack-footer">
              <div className="mac-stack-footer-version">
                <span className="mac-mini-window">
                  <span />
                  <span />
                  <span />
                </span>

                <span>
                  1.0 Skills Library
                </span>
              </div>

              <div className="mac-stack-footer-navigation">
                <MousePointer2
                  size={17}
                  strokeWidth={1.8}
                />

                <ChevronLeft
                  size={22}
                  strokeWidth={1.7}
                />

                <ChevronRight
                  size={22}
                  strokeWidth={1.7}
                />
              </div>

              <div className="mac-stack-footer-time">
                <Clock3
                  size={14}
                  strokeWidth={1.8}
                />

                <span>
                  SYSTEM READY
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mac-stack-statusbar">
          <span className="mac-stack-status-dot" />

          <span>
            {technologies.length} technologies installed
          </span>

          <span className="mac-stack-status-spacer" />

          <span>
            00 errors
          </span>
        </div>
      </WindowReveal>
    </section>
  );
}