import { useState, useEffect } from "react";
import { initialBoard } from "./initialBoard";
import { pieces } from "./pieces";
import Square from "./Square";
import PromotionModal from "./PromotionModal";
import "./ChessBoard.css";
import { isLegalMove, getGameState } from "./moveRules";

export default function ChessBoard({
  mode,
  playerColor,
  onMove,
  onGameEnd,

  /* ===== ONLINE EXTENSION ===== */
  remoteMoves = [],
}) {
  const [board, setBoard] = useState(initialBoard);
  const [selected, setSelected] = useState(null);
  const [turn, setTurn] = useState("WHITE");
  const [promotion, setPromotion] = useState(null);
  const [gameState, setGameState] = useState("NORMAL");

  const computerColor =
    playerColor === "WHITE" ? "BLACK" : "WHITE";

  /* =====================================================
     ✅ APPLY REMOTE MOVES (ONLINE MODE ONLY)
     ===================================================== */
  useEffect(() => {
    if (mode !== "ONLINE") return;

    let newBoard = initialBoard.map(r => [...r]);
    let currentTurn = "WHITE";

    remoteMoves.forEach((m) => {
      const [fr, fc] = m.from.split(",").map(Number);
      const [tr, tc] = m.to.split(",").map(Number);

      newBoard[tr][tc] = newBoard[fr][fc];
      newBoard[fr][fc] = "";

      currentTurn = currentTurn === "WHITE" ? "BLACK" : "WHITE";
    });

    setBoard(newBoard);
    setTurn(currentTurn);
    setSelected(null);
  }, [remoteMoves, mode]);

  /* =====================================================
     TURN CONTROL
     ===================================================== */
  const isHumanTurn =
    mode === "BOT"
      ? turn === playerColor
      : mode === "ONLINE"
      ? turn === playerColor
      : true;

  /* =====================================================
     POSSIBLE MOVES (DOTS)
     ===================================================== */
  const getPossibleMoves = () => {
    if (!selected) return [];
    if (!isHumanTurn) return [];

    const piece = board[selected.row][selected.col];
    const moves = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (
          isLegalMove({
            piece,
            fromRow: selected.row,
            fromCol: selected.col,
            toRow: r,
            toCol: c,
            board,
            turn,
          })
        ) {
          moves.push({ row: r, col: c });
        }
      }
    }
    return moves;
  };

  const possibleMoves = getPossibleMoves();

  /* =====================================================
     🤖 COMPUTER MOVE (BOT ONLY)
     ===================================================== */
  useEffect(() => {
    if (
      mode === "BOT" &&
      turn === computerColor &&
      gameState !== "CHECKMATE" &&
      !promotion
    ) {
      const timer = setTimeout(makeComputerMove, 1000);
      return () => clearTimeout(timer);
    }
  }, [turn, board, promotion]);

  const makeComputerMove = () => {
    const legalMoves = [];

    for (let fr = 0; fr < 8; fr++) {
      for (let fc = 0; fc < 8; fc++) {
        const piece = board[fr][fc];
        if (!piece) continue;

        const isBotPiece =
          (computerColor === "WHITE" &&
            piece === piece.toUpperCase()) ||
          (computerColor === "BLACK" &&
            piece === piece.toLowerCase());

        if (!isBotPiece) continue;

        for (let tr = 0; tr < 8; tr++) {
          for (let tc = 0; tc < 8; tc++) {
            if (
              !isLegalMove({
                piece,
                fromRow: fr,
                fromCol: fc,
                toRow: tr,
                toCol: tc,
                board,
                turn: computerColor,
              })
            )
              continue;

            const newBoard = board.map(r => [...r]);
            newBoard[tr][tc] = piece;
            newBoard[fr][fc] = "";

            if (
              getGameState(newBoard, computerColor) === "CHECK"
            )
              continue;

            legalMoves.push({ fr, fc, tr, tc, piece });
          }
        }
      }
    }

    if (!legalMoves.length) {
      alert(`CHECKMATE! ${playerColor} wins 🏆`);
      onGameEnd?.("PLAYER");
      return;
    }

    const move =
      legalMoves[Math.floor(Math.random() * legalMoves.length)];

    const newBoard = board.map(r => [...r]);
    newBoard[move.tr][move.tc] = move.piece;
    newBoard[move.fr][move.fc] = "";

    onMove?.({
      turn: computerColor,
      from: `${move.fr},${move.fc}`,
      to: `${move.tr},${move.tc}`,
    });

    finishMove(newBoard);
  };

  /* =====================================================
     CLICK HANDLER
     ===================================================== */
  const handleClick = (row, col) => {
    if (promotion || gameState === "CHECKMATE") return;
    if (!isHumanTurn) return;

    const piece = board[row][col];

    if (!selected) {
      if (!piece) return;

      const isWhite = piece === piece.toUpperCase();
      if (
        (turn === "WHITE" && !isWhite) ||
        (turn === "BLACK" && isWhite)
      ) {
        alert(`It's ${turn}'s turn`);
        return;
      }

      setSelected({ row, col });
      return;
    }

    if (selected.row === row && selected.col === col) {
      setSelected(null);
      return;
    }

    const movingPiece = board[selected.row][selected.col];

    if (
      !isLegalMove({
        piece: movingPiece,
        fromRow: selected.row,
        fromCol: selected.col,
        toRow: row,
        toCol: col,
        board,
        turn,
      })
    )
      return;

    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = movingPiece;
    newBoard[selected.row][selected.col] = "";

    onMove?.({
      turn,
      from: `${selected.row},${selected.col}`,
      to: `${row},${col}`,
    });

    if (movingPiece === "P" && row === 0) {
      setBoard(newBoard);
      setPromotion({ row, col, color: "WHITE" });
      setSelected(null);
      return;
    }

    if (movingPiece === "p" && row === 7) {
      setBoard(newBoard);
      setPromotion({ row, col, color: "BLACK" });
      setSelected(null);
      return;
    }

    finishMove(newBoard);
  };

  /* =====================================================
     FINISH MOVE
     ===================================================== */
  const finishMove = (newBoard) => {
    const nextTurn = turn === "WHITE" ? "BLACK" : "WHITE";
    const state = getGameState(newBoard, nextTurn);

    setBoard(newBoard);
    setSelected(null);
    setTurn(nextTurn);
    setGameState(state);

    if (state === "CHECK") {
      alert(`${nextTurn} is in CHECK`);
    }

    if (state === "CHECKMATE") {
      alert(`CHECKMATE! ${turn} wins 🏆`);
      onGameEnd?.(
        turn === playerColor ? "PLAYER" : "COMPUTER"
      );
    }
  };

  /* =====================================================
     PROMOTION
     ===================================================== */
  const handlePromotion = (piece) => {
    const newBoard = board.map(r => [...r]);
    newBoard[promotion.row][promotion.col] = piece;
    setPromotion(null);
    finishMove(newBoard);
  };

  /* =====================================================
     RENDER
     ===================================================== */
  return (
    <div className="chess-board">
      <h3>
        Turn: {turn}
        {gameState === "CHECK" && " (CHECK)"}
        {gameState === "CHECKMATE" && " (CHECKMATE)"}
        {mode === "BOT" && turn === computerColor && " (Computer)"}
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 60px)",
        }}
      >
        {board.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isMove = possibleMoves.some(
              (m) => m.row === rIdx && m.col === cIdx
            );

            const isCapture =
              isMove &&
              cell !== "" &&
              (cell === cell.toUpperCase()) !==
                (board[selected?.row]?.[
                  selected?.col
                ] ===
                  board[selected?.row]?.[
                    selected?.col
                  ]?.toUpperCase());

            return (
              <Square
                key={`${rIdx}-${cIdx}`}
                black={(rIdx + cIdx) % 2 === 1}
                onClick={() => handleClick(rIdx, cIdx)}
                isMove={isMove}
                isCapture={isCapture}
                selected={
                  selected?.row === rIdx &&
                  selected?.col === cIdx
                }
              >
                {pieces[cell]}
              </Square>
            );
          })
        )}
      </div>

      {promotion && (
        <PromotionModal
          color={promotion.color}
          onSelect={handlePromotion}
        />
      )}
    </div>
  );
}
