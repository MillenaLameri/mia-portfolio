import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronRight,
  Circle,
  Clock3,
  FileText,
  Folder,
  FolderOpen,
  GraduationCap,
  Hash,
  MapPin,
  Search,
  Settings,
  Star,
  UserRound,
  type LucideProps,
} from "lucide-react";
import { WindowReveal } from "../components/WindowReveal";
import { WindowButtons } from "../components/ui/WindowButtons";
import {
  journeyItems,
  type JourneyItem,
  type JourneyItemType,
} from "../data/journey.data";

type JourneyTimelineItemProps = {
  item: JourneyItem;
  isActive: boolean;
  onSelect: () => void;
};

type JourneyDetailsProps = {
  item: JourneyItem;
};

type JourneyTypeIconProps = Pick<LucideProps, "size" | "strokeWidth"> & {
  type: JourneyItemType;
  variant: "timeline" | "details";
};

function JourneyTypeIcon({
  type,
  variant,
  size,
  strokeWidth,
}: JourneyTypeIconProps) {
  if (type === "education") {
    return <GraduationCap size={size} strokeWidth={strokeWidth} />;
  }

  if (variant === "timeline") {
    return <Folder size={size} strokeWidth={strokeWidth} />;
  }

  return <BriefcaseBusiness size={size} strokeWidth={strokeWidth} />;
}

function JourneyTimelineItem({
  item,
  isActive,
  onSelect,
}: JourneyTimelineItemProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileTap={{
        scale: 0.985,
      }}
      aria-pressed={isActive}
      aria-label={`Abrir ${item.role} na ${item.company}`}
      className={[
        "journey-chat-timeline-item",
        isActive ? "is-active" : "",
      ].join(" ")}
    >
      <span className="journey-chat-line-dot">
        <Circle size={9} fill="currentColor" />
      </span>

      <span className="journey-chat-folder-icon">
        <JourneyTypeIcon
          type={item.type}
          variant="timeline"
          size={18}
          strokeWidth={1.8}
        />
      </span>

      <span className="journey-chat-timeline-copy">
        <small>{item.period}</small>
        <strong>{item.company}</strong>
        <span>{item.role}</span>
      </span>

      <ChevronRight size={17} className="journey-chat-item-arrow" />
    </motion.button>
  );
}

function JourneyDetails({ item }: JourneyDetailsProps) {
  const experienceLabel =
    item.type === "education"
      ? "Formação acadêmica"
      : "Experiência profissional";

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={item.id}
        initial={{
          opacity: 0,
          y: 12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -8,
        }}
        transition={{
          duration: 0.25,
        }}
        className="journey-chat-message"
      >
        <div className="journey-chat-author">
          <div className="journey-chat-avatar">ML</div>

          <div>
            <strong>Millena Lameri</strong>
            <span>{item.period}</span>
          </div>

          {item.current && <span className="journey-chat-online">Atual</span>}
        </div>

        <div className="journey-chat-folder-card">
          <div className="journey-chat-folder-card-top">
            <div className="journey-chat-folder-large">
              <JourneyTypeIcon
                type={item.type}
                variant="details"
                size={42}
                strokeWidth={1.45}
              />
            </div>

            <div className="journey-chat-folder-heading">
              <span>{experienceLabel}</span>

              <h2>{item.role}</h2>
              <p>{item.company}</p>
            </div>
          </div>

          <div className="journey-chat-meta">
            <div>
              <Clock3 size={15} strokeWidth={1.8} />

              <span>{item.period}</span>
            </div>

            <div>
              <MapPin size={15} strokeWidth={1.8} />

              <span>{item.location}</span>
            </div>
          </div>

          <p className="journey-chat-description">{item.description}</p>

          <div className="journey-chat-technologies">
            {item.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </motion.article>
    </AnimatePresence>
  );
}

export function Journey() {
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  const selectedItem = journeyItems[activeItemIndex] ?? journeyItems[0];

  return (
    <section
      id="trajetoria"
      className="section-shell relative z-10 pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      <WindowReveal className="os-window journey-chat-window">
        <div className="os-titlebar">
          <WindowButtons />

          <span className="min-w-0 truncate font-mono text-[9px] font-extrabold uppercase tracking-[0.1em] text-[var(--retro-ink)] sm:text-[10px]">
            /home/mia/career_timeline.exe
          </span>

          <span className="hidden font-mono text-[8px] font-bold uppercase tracking-[0.08em] text-[var(--retro-accent-dark)] sm:inline">
            {journeyItems.length} PASTAS
          </span>
        </div>

        <div className="journey-chat-toolbar">
          <div className="journey-chat-toolbar-left">
            <span className="journey-chat-toolbar-button">+</span>

            <FolderOpen size={20} strokeWidth={1.8} />

            <UserRound size={19} strokeWidth={1.8} />

            <FileText size={19} strokeWidth={1.8} />
          </div>

          <div className="journey-chat-toolbar-title">Mia experiências</div>

          <a
            href="/curriculo.pdf"
            target="_blank"
            rel="noreferrer"
            className="journey-chat-cv-link"
          >
            Currículo
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="journey-chat-layout">
          <aside className="journey-chat-sidebar">
            <div className="journey-chat-profile">
              <div className="journey-chat-profile-icon">
                <BriefcaseBusiness size={24} strokeWidth={1.7} />
              </div>

              <div>
                <span>Minha trajetória</span>

                <strong>5+ anos de experiência</strong>
              </div>
            </div>

            <div className="journey-chat-search">
              <Search size={15} strokeWidth={1.8} />

              <span>Buscar na carreira</span>
            </div>

            <div className="journey-chat-sidebar-title">
              <Folder size={18} strokeWidth={1.7} />

              <span>Linha do tempo</span>

              <strong>{journeyItems.length}</strong>
            </div>

            <div className="journey-chat-timeline">
              {journeyItems.map((item, index) => (
                <JourneyTimelineItem
                  key={item.id}
                  item={item}
                  isActive={activeItemIndex === index}
                  onSelect={() => {
                    setActiveItemIndex(index);
                  }}
                />
              ))}
            </div>

            <div className="journey-chat-sidebar-footer">
              <MapPin size={15} strokeWidth={1.8} />

              <span>Vitória — ES</span>
            </div>
          </aside>

          <div className="journey-chat-content">
            <div className="journey-chat-channel-header">
              <div>
                <Hash size={20} strokeWidth={2} />

                <span>
                  carreira-
                  {selectedItem.shortPeriod.toLowerCase()}
                </span>
              </div>

              <div className="journey-chat-channel-actions">
                <span>Pastas: {journeyItems.length}</span>

                <Settings size={18} strokeWidth={1.8} />

                <Star size={18} strokeWidth={1.8} />
              </div>
            </div>

            <div className="journey-chat-message-area">
              <JourneyDetails item={selectedItem} />
            </div>

            <div className="journey-chat-composer">
              <span>Selecione uma pasta da linha do tempo</span>

              <button type="button">Abrir</button>
            </div>
          </div>
        </div>

        <div className="journey-chat-statusbar">
          <div>
            <span className="journey-chat-status-dot" />
            Histórico profissional carregado
          </div>

          <span>Clique em uma pasta para visualizar</span>
        </div>
      </WindowReveal>
    </section>
  );
}
