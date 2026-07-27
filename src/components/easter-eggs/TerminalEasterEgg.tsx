import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2, Minus, TerminalSquare, X } from "lucide-react";

type TerminalLineType = "system" | "command" | "output" | "success" | "error";

type TerminalLine = {
  id: string;
  type: TerminalLineType;
  content: string;
};

type TerminalEasterEggProps = {
  isOpen: boolean;
  onClose: () => void;
};

const availableCommands = [
  "help",
  "about",
  "whoami",
  "skills",
  "projects",
  "experience",
  "contact",
  "date",
  "pwd",
  "ls",
  "clear",
  "sudo hire mia",
  "noivo",
  "namorado",
  "gatos",
  "teste",
  "exit",
];

const initialLines: TerminalLine[] = [
  {
    id: "boot-1",
    type: "system",
    content: "MIA.OS Terminal [Version 5.6.0]",
  },
  {
    id: "boot-2",
    type: "system",
    content: 'Digite "help" para listar os comandos disponíveis.',
  },
];

function createLine(type: TerminalLineType, content: string): TerminalLine {
  return {
    id: `${Date.now()}-${Math.random()}`,
    type,
    content,
  };
}

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

export function TerminalEasterEgg({ isOpen, onClose }: TerminalEasterEggProps) {
  const [lines, setLines] = useState<TerminalLine[]>(initialLines);

  const [command, setCommand] = useState("");

  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);

  const outputRef = useRef<HTMLDivElement>(null);

  const commandSuggestions = useMemo(
    () =>
      availableCommands.filter((item) =>
        item.startsWith(command.trim().toLowerCase()),
      ),
    [command],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.clearTimeout(focusTimer);

      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    outputRef.current?.scrollTo({
      top: outputRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [lines]);

  function appendLines(nextLines: Omit<TerminalLine, "id">[]) {
    setLines((currentLines) => [
      ...currentLines,
      ...nextLines.map((line) => createLine(line.type, line.content)),
    ]);
  }

  function executeCommand(rawCommand: string) {
    const normalizedCommand = rawCommand
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();

    if (!normalizedCommand) {
      appendLines([
        {
          type: "command",
          content: "",
        },
      ]);

      return;
    }

    setCommandHistory((currentHistory) => [
      normalizedCommand,
      ...currentHistory.filter((item) => item !== normalizedCommand),
    ]);

    setHistoryIndex(-1);

    if (normalizedCommand === "clear") {
      setLines([]);
      return;
    }

    appendLines([
      {
        type: "command",
        content: normalizedCommand,
      },
    ]);

    switch (normalizedCommand) {
      case "help":
        appendLines([
          {
            type: "output",
            content: "about       informações sobre Millena",
          },
          {
            type: "output",
            content: "whoami      identifica o usuário atual",
          },
          {
            type: "output",
            content: "skills      abre a stack tecnológica",
          },
          {
            type: "output",
            content: "projects    abre os projetos",
          },
          {
            type: "output",
            content: "experience  abre a trajetória",
          },
          {
            type: "output",
            content: "contact     abre o contato",
          },
          {
            type: "output",
            content: "date        mostra data e horário",
          },
          {
            type: "output",
            content: "pwd         mostra o diretório atual",
          },
          {
            type: "output",
            content: "ls          lista os arquivos",
          },
          {
            type: "output",
            content: "noivo       consulta o status sentimental",
          },
          {
            type: "output",
            content: "namorado    executa um comando legado",
          },
          {
            type: "output",
            content: "gatos       consulta os administradores da casa",
          },
          {
            type: "output",
            content: "teste       executa os testes do sistema",
          },
          {
            type: "output",
            content: "clear       limpa o terminal",
          },
          {
            type: "output",
            content: "exit        fecha o terminal",
          },
          {
            type: "success",
            content: "Comando secreto disponível: sudo hire mia",
          },
        ]);
        break;

      case "about":
        appendLines([
          {
            type: "output",
            content: "Millena Lameri — Full Stack & Mobile Developer.",
          },
          {
            type: "output",
            content:
              "5+ anos criando aplicações web, mobile, integrações e produtos digitais.",
          },
          {
            type: "output",
            content: "Localização: Vitória — ES, Brasil.",
          },
        ]);
        break;

      case "whoami":
        appendLines([
          {
            type: "output",
            content:
              "guest@mia-portfolio — recrutador(a), dev ou explorador(a) curioso(a).",
          },
        ]);
        break;

      case "skills":
        appendLines([
          {
            type: "success",
            content: "Abrindo /home/mia/stack.exe...",
          },
        ]);

        window.setTimeout(() => {
          scrollToSection("stack");
          onClose();
        }, 500);
        break;

      case "projects":
        appendLines([
          {
            type: "success",
            content: "Abrindo /home/mia/projects_archive.exe...",
          },
        ]);

        window.setTimeout(() => {
          scrollToSection("projetos");

          onClose();
        }, 500);
        break;

      case "experience":
        appendLines([
          {
            type: "success",
            content: "Abrindo /home/mia/career_timeline.exe...",
          },
        ]);

        window.setTimeout(() => {
          scrollToSection("trajetoria");

          onClose();
        }, 500);
        break;

      case "contact":
        appendLines([
          {
            type: "success",
            content: "Abrindo /home/mia/contact.exe...",
          },
        ]);

        window.setTimeout(() => {
          scrollToSection("contato");

          onClose();
        }, 500);
        break;

      case "date":
        appendLines([
          {
            type: "output",
            content: new Intl.DateTimeFormat("pt-BR", {
              dateStyle: "full",
              timeStyle: "medium",
            }).format(new Date()),
          },
        ]);
        break;

      case "pwd":
        appendLines([
          {
            type: "output",
            content: "/home/mia/portfolio",
          },
        ]);
        break;

      case "ls":
        appendLines([
          {
            type: "output",
            content: "about.txt       career_timeline.exe",
          },
          {
            type: "output",
            content: "projects/       stack.exe",
          },
          {
            type: "output",
            content: "contact.exe     curriculo.pdf",
          },
          {
            type: "output",
            content: ".secret/        noir.exe",
          },
          {
            type: "output",
            content: "nico.cat        andre.cat",
          },
          {
            type: "output",
            content: "noivo.exe       namorado.old",
          },
        ]);
        break;

      case "sudo hire mia":
        appendLines([
          {
            type: "system",
            content: "Solicitando privilégios administrativos...",
          },
          {
            type: "output",
            content: "Verificando experiência: 5+ anos [OK]",
          },
          {
            type: "output",
            content: "Verificando stack compatível: SIM [OK]",
          },
          {
            type: "output",
            content: "Verificando criatividade: ELEVADA [OK]",
          },
          {
            type: "output",
            content:
              "Verificando quantidade de gatos: ACIMA DO RECOMENDADO [OK]",
          },
          {
            type: "success",
            content: "ACCESS GRANTED — abrindo contact.exe...",
          },
        ]);

        window.setTimeout(() => {
          scrollToSection("contato");

          onClose();
        }, 1300);
        break;

      case "noivo":
        appendLines([
          {
            type: "system",
            content: "Consultando o banco de dados sentimental...",
          },
          {
            type: "output",
            content: "Relacionamento encontrado: noivo.exe",
          },
          {
            type: "output",
            content: "Status: EM PRODUÇÃO E FUNCIONANDO.",
          },
          {
            type: "output",
            content: "Compatibilidade detectada: 99.9%",
          },
          {
            type: "success",
            content:
              "Contrato renovado automaticamente. Rollback indisponível.",
          },
        ]);
        break;

      case "namorado":
        appendLines([
          {
            type: "system",
            content: "Procurando namorado.exe...",
          },
          {
            type: "error",
            content: "Arquivo não encontrado.",
          },
          {
            type: "output",
            content:
              "Motivo: namorado.exe recebeu upgrade e agora se chama noivo.exe.",
          },
          {
            type: "output",
            content: "Todos os dados românticos foram migrados com sucesso.",
          },
          {
            type: "success",
            content: "Versão anterior arquivada como namorado.old.",
          },
        ]);
        break;

      case "gatos":
        appendLines([
          {
            type: "system",
            content: "Conectando ao servidor felino...",
          },
          {
            type: "output",
            content: "Usuários encontrados: Nico e André.",
          },
          {
            type: "output",
            content:
              "Nico: especialista em derrubar objetos sem motivo aparente.",
          },
          {
            type: "output",
            content:
              "André: gerente sênior de miados fora do horário comercial.",
          },
          {
            type: "output",
            content:
              "Um controla a casa. O outro acredita que também controla.",
          },
          {
            type: "output",
            content: "Eles se recusaram a informar qual é qual.",
          },
          {
            type: "success",
            content:
              "Status do ambiente: pelos detectados em 97% das superfícies.",
          },
        ]);
        break;

      case "teste":
        appendLines([
          {
            type: "system",
            content: "Executando testes automatizados...",
          },
          {
            type: "output",
            content: "Testando terminal... [OK]",
          },
          {
            type: "output",
            content: "Testando criatividade... [OK]",
          },
          {
            type: "output",
            content: "Testando Campo Minado... [UMA BOMBA EXPLODIU]",
          },
          {
            type: "output",
            content: "Testando Nico e André... [ELES DERRUBARAM O SERVIDOR]",
          },
          {
            type: "error",
            content: "Testando paciência da desenvolvedora... [FALHOU]",
          },
          {
            type: "success",
            content: "Nenhum bug encontrado. Claramente o teste está errado.",
          },
        ]);
        break;

      case "exit":
        onClose();
        break;

      default:
        appendLines([
          {
            type: "error",
            content: `Comando não encontrado: ${normalizedCommand}`,
          },
          {
            type: "output",
            content: 'Digite "help" para visualizar os comandos.',
          },
        ]);
    }
  }

  function handleSubmit() {
    executeCommand(command);
    setCommand("");
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSubmit();
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (commandHistory.length === 0) {
        return;
      }

      const nextIndex = Math.min(historyIndex + 1, commandHistory.length - 1);

      setHistoryIndex(nextIndex);

      setCommand(commandHistory[nextIndex] ?? "");

      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex = historyIndex - 1;

      if (nextIndex < 0) {
        setHistoryIndex(-1);
        setCommand("");
        return;
      }

      setHistoryIndex(nextIndex);

      setCommand(commandHistory[nextIndex] ?? "");

      return;
    }

    if (event.key === "Tab" && commandSuggestions.length > 0) {
      event.preventDefault();

      setCommand(commandSuggestions[0]);
    }
  }

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          className="terminal-easter-egg-overlay"
          onMouseDown={onClose}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="terminal-title"
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 26,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.94,
              y: 18,
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 23,
            }}
            className="terminal-easter-egg-window"
            onMouseDown={(event) => event.stopPropagation()}
            onClick={() => inputRef.current?.focus()}
          >
            <header className="terminal-easter-egg-titlebar">
              <div>
                <TerminalSquare size={17} strokeWidth={2} />

                <span id="terminal-title">MIA.OS Terminal</span>
              </div>

              <div className="terminal-easter-egg-window-actions">
                <span aria-hidden="true">
                  <Minus size={13} />
                </span>

                <span aria-hidden="true">
                  <Maximize2 size={11} />
                </span>

                <button
                  type="button"
                  aria-label="Fechar terminal"
                  onClick={onClose}
                >
                  <X size={14} />
                </button>
              </div>
            </header>

            <div className="terminal-easter-egg-menubar">
              <span>Arquivo</span>
              <span>Editar</span>
              <span>Exibir</span>
              <span>Ajuda</span>

              <strong>CTRL + ALT + M</strong>
            </div>

            <div
              ref={outputRef}
              className="terminal-easter-egg-output"
              aria-live="polite"
            >
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={[
                    "terminal-easter-egg-line",
                    `is-${line.type}`,
                  ].join(" ")}
                >
                  {line.type === "command" && (
                    <span className="terminal-easter-egg-prompt-label">
                      mia@portfolio:~$
                    </span>
                  )}

                  <span>{line.content || " "}</span>
                </div>
              ))}

              <div className="terminal-easter-egg-input-row">
                <label
                  htmlFor="terminal-command"
                  className="terminal-easter-egg-prompt-label"
                >
                  mia@portfolio:~$
                </label>

                <input
                  ref={inputRef}
                  id="terminal-command"
                  value={command}
                  onChange={(event) => setCommand(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-label="Digite um comando"
                />

                <span
                  className="terminal-easter-egg-cursor"
                  aria-hidden="true"
                />
              </div>
            </div>

            <footer className="terminal-easter-egg-statusbar">
              <span>UTF-8</span>
              <span>JavaScript</span>
              <span>MIA.OS READY</span>
            </footer>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
