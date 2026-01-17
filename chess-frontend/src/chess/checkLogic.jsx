import { isValidMove } from "./moveRules";

export function findKing(board, color) {
  const king = color === "WHITE" ? "K" : "k";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c] === king) {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

export function isKingInCheck(board, color) {
  const kingPos = findKing(board, color);
  if (!kingPos) return false;

  const opponentTurn = color === "WHITE" ? "BLACK" : "WHITE";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;

      const isOpponent =
        color === "WHITE"
          ? piece === piece.toLowerCase()
          : piece === piece.toUpperCase();

      if (!isOpponent) continue;

      if (
        isValidMove({
          piece,
          fromRow: r,
          fromCol: c,
          toRow: kingPos.row,
          toCol: kingPos.col,
          board,
          turn: opponentTurn,
        })
      ) {
        return true;
      }
    }
  }
  return false;
}

export function isCheckmate(board, color) {
  if (!isKingInCheck(board, color)) return false;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece) continue;

      const isOwn =
        color === "WHITE"
          ? piece === piece.toUpperCase()
          : piece === piece.toLowerCase();

      if (!isOwn) continue;

      for (let tr = 0; tr < 8; tr++) {
        for (let tc = 0; tc < 8; tc++) {
          if (
            !isValidMove({
              piece,
              fromRow: r,
              fromCol: c,
              toRow: tr,
              toCol: tc,
              board,
              turn: color,
            })
          )
            continue;

          const testBoard = board.map(row => [...row]);
          testBoard[tr][tc] = piece;
          testBoard[r][c] = "";

          if (!isKingInCheck(testBoard, color)) {
            return false;
          }
        }
      }
    }
  }
  return true;
}
