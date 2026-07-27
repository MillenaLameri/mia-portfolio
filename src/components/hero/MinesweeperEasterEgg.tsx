import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Bomb,
  Flag,
  Frown,
  Meh,
  RotateCcw,
  Smile,
  Trophy,
  X,
} from "lucide-react";

type GameStatus = "ready" | "playing" | "won" | "lost";

type Cell = {
  id: string;
  row: number;
  column: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
};

type MinesweeperEasterEggProps = {
  isOpen: boolean;
  onClose: () => void;
};

const BOARD_SIZE = 9;
const MINE_COUNT = 10;

const directions = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

function createEmptyBoard(): Cell[] {
  return Array.from(
    {
      length: BOARD_SIZE * BOARD_SIZE,
    },
    (_, index) => {
      const row = Math.floor(index / BOARD_SIZE);
      const column = index % BOARD_SIZE;

      return {
        id: `${row}-${column}`,
        row,
        column,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        adjacentMines: 0,
      };
    },
  );
}

function getCellIndex(row: number, column: number) {
  return row * BOARD_SIZE + column;
}

function isInsideBoard(row: number, column: number) {
  return row >= 0 && row < BOARD_SIZE && column >= 0 && column < BOARD_SIZE;
}

function getProtectedIndexes(row: number, column: number) {
  const protectedIndexes = new Set<number>([getCellIndex(row, column)]);

  directions.forEach(([rowOffset, columnOffset]) => {
    const neighborRow = row + rowOffset;
    const neighborColumn = column + columnOffset;

    if (isInsideBoard(neighborRow, neighborColumn)) {
      protectedIndexes.add(getCellIndex(neighborRow, neighborColumn));
    }
  });

  return protectedIndexes;
}

function createMinedBoard(safeRow: number, safeColumn: number) {
  const board = createEmptyBoard();
  const protectedIndexes = getProtectedIndexes(safeRow, safeColumn);

  const availableIndexes = board
    .map((_, index) => index)
    .filter((index) => !protectedIndexes.has(index));

  for (let index = availableIndexes.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));

    [availableIndexes[index], availableIndexes[randomIndex]] = [
      availableIndexes[randomIndex],
      availableIndexes[index],
    ];
  }

  availableIndexes.slice(0, MINE_COUNT).forEach((mineIndex) => {
    board[mineIndex].isMine = true;
  });

  return board.map((cell) => {
    if (cell.isMine) {
      return cell;
    }

    const adjacentMines = directions.reduce(
      (mineTotal, [rowOffset, columnOffset]) => {
        const neighborRow = cell.row + rowOffset;
        const neighborColumn = cell.column + columnOffset;

        if (!isInsideBoard(neighborRow, neighborColumn)) {
          return mineTotal;
        }

        const neighbor = board[getCellIndex(neighborRow, neighborColumn)];

        return mineTotal + Number(neighbor.isMine);
      },
      0,
    );

    return {
      ...cell,
      adjacentMines,
    };
  });
}

function revealArea(board: Cell[], initialIndex: number) {
  const nextBoard = board.map((cell) => ({
    ...cell,
  }));

  const indexesToReveal = [initialIndex];
  const visitedIndexes = new Set<number>();

  while (indexesToReveal.length > 0) {
    const currentIndex = indexesToReveal.shift();

    if (currentIndex === undefined || visitedIndexes.has(currentIndex)) {
      continue;
    }

    visitedIndexes.add(currentIndex);

    const cell = nextBoard[currentIndex];

    if (cell.isFlagged || cell.isMine) {
      continue;
    }

    cell.isRevealed = true;

    if (cell.adjacentMines !== 0) {
      continue;
    }

    directions.forEach(([rowOffset, columnOffset]) => {
      const neighborRow = cell.row + rowOffset;
      const neighborColumn = cell.column + columnOffset;

      if (!isInsideBoard(neighborRow, neighborColumn)) {
        return;
      }

      const neighborIndex = getCellIndex(neighborRow, neighborColumn);

      if (!visitedIndexes.has(neighborIndex)) {
        indexesToReveal.push(neighborIndex);
      }
    });
  }

  return nextBoard;
}

function hasWon(board: Cell[]) {
  return board.every((cell) => cell.isMine || cell.isRevealed);
}

function formatCounter(value: number) {
  return String(Math.max(0, Math.min(999, value))).padStart(3, "0");
}

function GameFace({ status }: { status: GameStatus }) {
  if (status === "won") {
    return <Trophy size={22} strokeWidth={2} />;
  }

  if (status === "lost") {
    return <Frown size={22} strokeWidth={2} />;
  }

  if (status === "playing") {
    return <Meh size={22} strokeWidth={2} />;
  }

  return <Smile size={22} strokeWidth={2} />;
}

export function MinesweeperEasterEgg({
  isOpen,
  onClose,
}: MinesweeperEasterEggProps) {
  const [board, setBoard] = useState(createEmptyBoard);

  const [status, setStatus] = useState<GameStatus>("ready");

  const [isInitialized, setIsInitialized] = useState(false);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const flaggedCells = useMemo(
    () => board.filter((cell) => cell.isFlagged).length,
    [board],
  );

  const remainingMines = MINE_COUNT - flaggedCells;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (status !== "playing") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((seconds) => Math.min(999, seconds + 1));
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [status]);

  function resetGame() {
    setBoard(createEmptyBoard());
    setStatus("ready");
    setIsInitialized(false);
    setElapsedSeconds(0);
  }

  function revealCell(index: number) {
    if (status === "won" || status === "lost") {
      return;
    }

    const clickedCell = board[index];

    if (clickedCell.isRevealed || clickedCell.isFlagged) {
      return;
    }

    let workingBoard = board;

    if (!isInitialized) {
      workingBoard = createMinedBoard(clickedCell.row, clickedCell.column);

      setIsInitialized(true);
      setStatus("playing");
    }

    const activeCell = workingBoard[index];

    if (activeCell.isMine) {
      setBoard(
        workingBoard.map((cell) => ({
          ...cell,
          isRevealed: cell.isMine || cell.isRevealed,
        })),
      );

      setStatus("lost");
      return;
    }

    const revealedBoard = revealArea(workingBoard, index);

    setBoard(revealedBoard);

    if (hasWon(revealedBoard)) {
      setStatus("won");
    }
  }

  function toggleFlag(index: number) {
    if (status === "won" || status === "lost") {
      return;
    }

    const selectedCell = board[index];

    if (selectedCell.isRevealed) {
      return;
    }

    setBoard((currentBoard) =>
      currentBoard.map((cell, cellIndex) =>
        cellIndex === index
          ? {
              ...cell,
              isFlagged: !cell.isFlagged,
            }
          : cell,
      ),
    );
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
          className="minesweeper-overlay"
          onMouseDown={onClose}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="minesweeper-title"
            initial={{
              opacity: 0,
              scale: 0.88,
              y: 24,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              y: 16,
            }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 20,
            }}
            className="minesweeper-window"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="minesweeper-titlebar">
              <div className="minesweeper-titlebar-left">
                <Bomb size={16} strokeWidth={2} />

                <span id="minesweeper-title">Campo Minado.exe</span>
              </div>

              <button type="button" aria-label="Fechar jogo" onClick={onClose}>
                <X size={15} />
              </button>
            </div>

            <div className="minesweeper-menu">
              <span>Jogo</span>
              <span>Ajuda</span>
              <span className="minesweeper-secret-label">EASTER_EGG_01</span>
            </div>

            <div className="minesweeper-game">
              <div className="minesweeper-display">
                <div
                  className="minesweeper-counter"
                  aria-label={`${remainingMines} minas restantes`}
                >
                  {formatCounter(remainingMines)}
                </div>

                <button
                  type="button"
                  className="minesweeper-face"
                  aria-label="Reiniciar jogo"
                  onClick={resetGame}
                >
                  <GameFace status={status} />
                </button>

                <div
                  className="minesweeper-counter"
                  aria-label={`${elapsedSeconds} segundos`}
                >
                  {formatCounter(elapsedSeconds)}
                </div>
              </div>

              <div
                className="minesweeper-board"
                role="grid"
                aria-label="Tabuleiro do Campo Minado"
              >
                {board.map((cell, index) => (
                  <button
                    key={cell.id}
                    type="button"
                    role="gridcell"
                    aria-label={
                      cell.isFlagged
                        ? "Célula marcada"
                        : cell.isRevealed
                          ? cell.isMine
                            ? "Mina"
                            : `${cell.adjacentMines} minas próximas`
                          : "Célula fechada"
                    }
                    className={[
                      "minesweeper-cell",
                      cell.isRevealed ? "is-revealed" : "",
                      cell.isMine && cell.isRevealed ? "is-mine" : "",
                      cell.isFlagged ? "is-flagged" : "",
                    ].join(" ")}
                    data-number={
                      cell.isRevealed && !cell.isMine
                        ? cell.adjacentMines
                        : undefined
                    }
                    onClick={() => revealCell(index)}
                    onContextMenu={(event) => {
                      event.preventDefault();
                      toggleFlag(index);
                    }}
                  >
                    {cell.isFlagged && !cell.isRevealed && (
                      <Flag size={14} fill="currentColor" strokeWidth={1.5} />
                    )}

                    {cell.isMine && cell.isRevealed && (
                      <Bomb size={15} fill="currentColor" strokeWidth={1.5} />
                    )}

                    {cell.isRevealed &&
                      !cell.isMine &&
                      cell.adjacentMines > 0 && (
                        <span>{cell.adjacentMines}</span>
                      )}
                  </button>
                ))}
              </div>

              <div className="minesweeper-footer">
                <div>
                  <Flag size={13} fill="currentColor" />
                  Clique direito para marcar
                </div>

                <button type="button" onClick={resetGame}>
                  <RotateCcw size={13} />
                  Novo jogo
                </button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
