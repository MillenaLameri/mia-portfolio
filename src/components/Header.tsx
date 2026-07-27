import { ArrowUpRight, Menu, Monitor, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { TerminalEasterEgg } from "./easter-eggs/TerminalEasterEgg";
import { ThemeToggle } from "./ThemeToggle";

const navigation = [
  {
    label: "INÍCIO",
    href: "#inicio",
  },
  {
    label: "TRAJETÓRIA",
    href: "#trajetoria",
  },
  {
    label: "PROJETOS",
    href: "#projetos",
  },
  {
    label: "STACK",
    href: "#stack",
  },
  {
    label: "CONTATO",
    href: "#contato",
  },
];

const TERMINAL_CLICK_LIMIT = 3;
const TERMINAL_CLICK_TIMEOUT = 650;

function useCurrentDateTime() {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const time = currentDate.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = currentDate
    .toLocaleDateString("pt-BR", {
      weekday: "short",
      day: "2-digit",
      month: "short",
    })
    .replaceAll(".", "")
    .toUpperCase();

  return {
    date,
    time,
  };
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const logoClickCountRef = useRef(0);

  const logoClickTimerRef = useRef<number | null>(null);

  const { date, time } = useCurrentDateTime();

  useEffect(() => {
    function handleTerminalShortcut(event: KeyboardEvent) {
      const pressedTerminalShortcut =
        event.ctrlKey && event.altKey && event.key.toLowerCase() === "m";

      if (!pressedTerminalShortcut) {
        return;
      }

      event.preventDefault();
      setIsTerminalOpen(true);
      setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleTerminalShortcut);

    return () => {
      window.removeEventListener("keydown", handleTerminalShortcut);

      if (logoClickTimerRef.current !== null) {
        window.clearTimeout(logoClickTimerRef.current);
      }
    };
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleLogoClick() {
    logoClickCountRef.current += 1;

    if (logoClickTimerRef.current !== null) {
      window.clearTimeout(logoClickTimerRef.current);
    }

    if (logoClickCountRef.current >= TERMINAL_CLICK_LIMIT) {
      logoClickCountRef.current = 0;
      setIsTerminalOpen(true);
      setIsMenuOpen(false);
      return;
    }

    logoClickTimerRef.current = window.setTimeout(() => {
      logoClickCountRef.current = 0;
    }, TERMINAL_CLICK_TIMEOUT);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 lg:px-7">
        <div className="mx-auto max-w-[1640px]">
          <div
            className="os-topbar relative z-30"
            style={{
              margin: 0,
            }}
          >
            <div className="flex min-w-0 items-center gap-5">
              <a
                href="#inicio"
                onClick={() => {
                  closeMenu();
                  handleLogoClick();
                }}
                title="MIA_DEV"
                aria-label="MIA_DEV. Clique três vezes para abrir o terminal secreto."
                className="flex shrink-0 items-center gap-2 font-mono text-xs font-bold tracking-[0.08em] text-[var(--retro-ink)]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                  <Monitor size={17} strokeWidth={2.5} />
                </span>

                <span className="hidden sm:inline">MIA_DEV</span>
              </a>

              <nav
                className="hidden items-center gap-5 xl:flex"
                aria-label="Navegação principal"
              >
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--retro-ink)] opacity-70 transition-all hover:text-[var(--retro-accent-dark)] hover:opacity-100"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="absolute left-1/2 hidden -translate-x-1/2 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--retro-ink)] opacity-65 2xl:block">
              /home/mia/portfolio.exe
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden whitespace-nowrap font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)] opacity-65 lg:inline">
                {date} • {time}
              </span>

              <ThemeToggle />

              <a
                href="/curriculo.pdf"
                target="_blank"
                rel="noreferrer"
                className="hidden min-h-10 items-center justify-center gap-2 rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)] px-4 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)] shadow-[3px_3px_0_var(--retro-shadow)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_var(--retro-shadow)] xl:flex"
              >
                CURRÍCULO
                <ArrowUpRight size={13} />
              </a>

              <button
                type="button"
                className="retro-icon-button xl:hidden"
                aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={isMenuOpen}
                onClick={() => {
                  setIsMenuOpen((currentValue) => !currentValue);
                }}
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <nav
              aria-label="Navegação mobile"
              className="mt-2 overflow-hidden rounded-xl border-2 border-[var(--retro-ink)] bg-[var(--retro-paper)] shadow-[5px_5px_0_var(--retro-shadow)] xl:hidden"
            >
              <div className="px-4 py-3">
                <div className="mb-2 flex items-center justify-between border-b-2 border-[var(--retro-ink)] pb-3">
                  <span className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[var(--retro-ink)] opacity-55">
                    navigation.exe
                  </span>

                  <span className="font-mono text-[8px] font-bold uppercase text-[var(--retro-accent-dark)]">
                    ONLINE
                  </span>
                </div>

                {navigation.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between border-b border-[var(--retro-ink)]/15 py-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)]"
                  >
                    <span className="transition-transform group-hover:translate-x-1">
                      {item.label}
                    </span>

                    <span className="text-[8px] opacity-35">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                ))}

                <a
                  href="/curriculo.pdf"
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                  className="mt-4 flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent-strong)] px-5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--retro-ink)] shadow-[4px_4px_0_var(--retro-shadow)]"
                >
                  ABRIR CURRÍCULO
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <TerminalEasterEgg
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </>
  );
}
