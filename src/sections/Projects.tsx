import { useState } from "react";
import { motion } from "motion/react";
import {
  Archive,
  ArrowUpRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Command,
  Cpu,
  FileCode2,
  FolderKanban,
  FolderOpen,
  Grid3X3,
  HardDrive,
  Info,
  LayoutDashboard,
  ListFilter,
  LockKeyhole,
  MonitorPlay,
  MousePointer2,
  Search,
  Smartphone,
  type LucideProps,
} from "lucide-react";
import { WindowButtons } from "../components/ui/WindowButtons";
import { WindowReveal } from "../components/WindowReveal";
import {
  projectFolders,
  projectMenuItems,
  projects,
  totalProjects,
  type Project,
  type ProjectIconName,
} from "../data/projects.data";

type ProjectIconProps = Pick<
  LucideProps,
  "size" | "strokeWidth"
> & {
  name: ProjectIconName;
};

type ProjectFileProps = {
  project: Project;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
};

type ProjectInspectorProps = {
  project: Project;
};

function ProjectIcon({
  name,
  size,
  strokeWidth,
}: ProjectIconProps) {
  switch (name) {
    case "bot":
      return (
        <Bot
          size={size}
          strokeWidth={strokeWidth}
        />
      );

    case "monitor":
      return (
        <MonitorPlay
          size={size}
          strokeWidth={strokeWidth}
        />
      );

    case "dashboard":
      return (
        <LayoutDashboard
          size={size}
          strokeWidth={strokeWidth}
        />
      );

    case "archive":
      return (
        <Archive
          size={size}
          strokeWidth={strokeWidth}
        />
      );

    case "folder":
      return (
        <FolderOpen
          size={size}
          strokeWidth={strokeWidth}
        />
      );

    case "smartphone":
    default:
      return (
        <Smartphone
          size={size}
          strokeWidth={strokeWidth}
        />
      );
  }
}

function ProjectFile({
  project,
  index,
  isSelected,
  onSelect,
}: ProjectFileProps) {
  return (
    <motion.button
      type="button"
      initial={{
        opacity: 0,
        y: 10,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.3,
        delay: index * 0.045,
      }}
      onClick={onSelect}
      aria-pressed={isSelected}
      aria-label={`Abrir detalhes do projeto ${project.title}`}
      className={[
        "classic-project-file",
        isSelected ? "is-selected" : "",
      ].join(" ")}
    >
      <div className="classic-project-preview">
        <ProjectIcon
          name={project.icon}
          size={48}
          strokeWidth={1.25}
        />

        <span className="classic-project-preview-grid" />
      </div>

      <div className="classic-project-file-meta">
        <span className="classic-project-file-indicator" />

        <span className="classic-project-file-name">
          {project.filename}
        </span>
      </div>

      <span className="classic-project-file-category">
        {project.category}
      </span>
    </motion.button>
  );
}

function ProjectInspector({
  project,
}: ProjectInspectorProps) {
  return (
    <aside className="classic-projects-inspector">
      <div className="classic-projects-inspector-title">
        <Info
          size={15}
          strokeWidth={1.8}
        />

        <span>File Inspector</span>
      </div>

      <div className="classic-projects-inspector-icon">
        <ProjectIcon
          name={project.icon}
          size={48}
          strokeWidth={1.35}
        />
      </div>

      <div className="classic-projects-inspector-name">
        <span>{project.category}</span>
        <h3>{project.title}</h3>
        <p>{project.filename}</p>
      </div>

      <div className="classic-projects-inspector-divider" />

      <p className="classic-projects-description">
        {project.description}
      </p>

      <div className="classic-projects-technologies">
        {project.technologies.map(
          (technology) => (
            <span key={technology}>
              {technology}
            </span>
          ),
        )}
      </div>

      <div className="classic-projects-output">
        <span>OUTPUT</span>
        <strong>{project.result}</strong>
      </div>

      <div className="classic-projects-inspector-action">
        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            <ArrowUpRight size={15} />
            Open project
          </a>
        ) : (
          <div>
            <LockKeyhole size={14} />
            Corporate file
          </div>
        )}
      </div>
    </aside>
  );
}

export function Projects() {
  const [
    selectedProjectIndex,
    setSelectedProjectIndex,
  ] = useState(0);

  const selectedProject =
    projects[selectedProjectIndex] ??
    projects[0];

  return (
    <section
      id="projetos"
      className="section-shell relative z-10 pb-16 pt-4 sm:pb-20 sm:pt-6"
    >
      <WindowReveal className="os-window classic-projects-window">
        <div className="os-titlebar">
          <WindowButtons />

          <span className="min-w-0 truncate font-mono text-[8px] font-extrabold uppercase tracking-[0.12em] text-[var(--retro-ink)] sm:text-[10px]">
            /home/mia/projects_archive.exe
          </span>

          <span className="hidden font-mono text-[7px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)] opacity-45 sm:inline">
            {projects.length} FEATURED / {totalProjects} TOTAL
          </span>
        </div>

        <div className="classic-projects-menubar">
          <div className="classic-projects-menu-left">
            <Command
              size={15}
              strokeWidth={2.1}
            />

            {projectMenuItems.map((item) => (
              <span key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="classic-projects-menu-right">
            <Cpu
              size={14}
              strokeWidth={1.9}
            />

            <span>MIA.OS</span>
          </div>
        </div>

        <div className="classic-projects-desktop">
          <div className="classic-projects-shortcuts">
            {projectFolders.map((folder) => (
              <button
                key={folder.id}
                type="button"
                className={[
                  "classic-projects-shortcut",
                  folder.active ? "is-active" : "",
                ].join(" ")}
              >
                <ProjectIcon
                  name={folder.icon}
                  size={24}
                  strokeWidth={1.5}
                />

                <span>{folder.label}</span>
              </button>
            ))}
          </div>

          <div className="classic-projects-folder-window">
            <div className="classic-projects-folder-titlebar">
              <div className="classic-projects-folder-title">
                <FolderKanban
                  size={16}
                  strokeWidth={1.8}
                />

                <span>Featured Projects</span>
              </div>

              <div className="classic-projects-folder-actions">
                <button type="button">
                  Filter
                </button>

                <button type="button">
                  Selection
                </button>

                <button type="button">
                  View
                </button>
              </div>
            </div>

            <div className="classic-projects-pathbar">
              <HardDrive
                size={15}
                strokeWidth={1.7}
              />

              <span>
                C:\PORTFOLIO\FEATURED\
              </span>

              <Search
                size={14}
                strokeWidth={1.8}
              />
            </div>

            <div className="classic-projects-main">
              <div className="classic-projects-grid-panel">
                <div className="classic-projects-grid-heading">
                  <div>
                    <p>PROJECT ARCHIVE</p>
                    <h2>Projetos em destaque</h2>
                  </div>

                  <div className="classic-projects-grid-counter">
                    <strong>
                      {String(
                        totalProjects,
                      ).padStart(2, "0")}
                    </strong>

                    <span>TOTAL</span>
                  </div>
                </div>

                <p className="classic-projects-intro">
                  Participei da criação e evolução de mais
                  de 10 projetos. Estes quatro foram
                  selecionados pelo impacto, complexidade
                  e variedade das soluções desenvolvidas.
                </p>

                <div className="classic-projects-file-grid">
                  {projects.map(
                    (project, index) => (
                      <ProjectFile
                        key={project.id}
                        project={project}
                        index={index}
                        isSelected={
                          selectedProjectIndex ===
                          index
                        }
                        onSelect={() => {
                          setSelectedProjectIndex(
                            index,
                          );
                        }}
                      />
                    ),
                  )}
                </div>
              </div>

              <ProjectInspector
                project={selectedProject}
              />
            </div>

            <div className="classic-projects-folder-footer">
              <div>
                <ListFilter
                  size={14}
                  strokeWidth={1.8}
                />

                <span>
                  {projects.length} selected
                </span>
              </div>

              <div className="classic-projects-footer-nav">
                <MousePointer2
                  size={15}
                  strokeWidth={1.8}
                />

                <ChevronLeft
                  size={21}
                  strokeWidth={1.7}
                />

                <ChevronRight
                  size={21}
                  strokeWidth={1.7}
                />
              </div>

              <div>
                <Grid3X3
                  size={14}
                  strokeWidth={1.8}
                />

                <span>Icon view</span>
              </div>
            </div>
          </div>

          <div className="classic-projects-desktop-footer">
            <div className="classic-projects-desktop-icon">
              <FolderOpen
                size={24}
                strokeWidth={1.5}
              />
              <span>Repository</span>
            </div>

            <div className="classic-projects-desktop-icon">
              <FileCode2
                size={24}
                strokeWidth={1.5}
              />
              <span>Source Files</span>
            </div>

            <div className="classic-projects-desktop-icon">
              <Clock3
                size={22}
                strokeWidth={1.5}
              />
              <span>System Ready</span>
            </div>

            <div className="classic-projects-desktop-icon">
              <Archive
                size={24}
                strokeWidth={1.5}
              />
              <span>
                {totalProjects} Projects
              </span>
            </div>
          </div>
        </div>

        <div className="classic-projects-statusbar">
          <span className="classic-projects-status-dot" />

          <span>
            Featured project archive loaded
          </span>

          <span className="classic-projects-status-spacer" />

          <span>
            {projects.length} featured • {totalProjects} total • 00 errors
          </span>
        </div>
      </WindowReveal>
    </section>
  );
}