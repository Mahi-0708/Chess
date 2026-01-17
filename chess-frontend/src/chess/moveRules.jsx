// ===============================
// BASIC MOVE VALIDATION
// ===============================
export function isValidMove(move) {
  const { piece, fromRow, fromCol, toRow, toCol, board, turn } = move;
  if (!piece) return false;

  const isWhite = piece === piece.toUpperCase();

  if (
    (turn === "WHITE" && !isWhite) ||
    (turn === "BLACK" && isWhite)
  ) return false;

  const target = board[toRow][toCol];
  if (target && sameColor(piece, target)) return false;

  switch (piece.toLowerCase()) {
    case "p": return pawnMove(piece, fromRow, fromCol, toRow, toCol, board);
    case "r": return rookMove(fromRow, fromCol, toRow, toCol, board);
    case "n": return knightMove(fromRow, fromCol, toRow, toCol);
    case "b": return bishopMove(fromRow, fromCol, toRow, toCol, board);
    case "q": return queenMove(fromRow, fromCol, toRow, toCol, board);
    case "k": return kingMove(fromRow, fromCol, toRow, toCol);
    default: return false;
  }
}

// ===============================
// LEGAL MOVE (KING SAFETY)
// ===============================
export function isLegalMove(move) {
  if (!isValidMove(move)) return false;

  const { board, piece, fromRow, fromCol, toRow, toCol, turn } = move;

  const copy = board.map(r => [...r]);
  copy[toRow][toCol] = piece;
  copy[fromRow][fromCol] = "";

  return !isKingInCheck(copy, turn);
}

// ===============================
// CHECK / CHECKMATE
// ===============================
export function isKingInCheck(board, color) {
  const king = findKing(board, color);
  const opponent = color === "WHITE" ? "BLACK" : "WHITE";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;

      const isEnemy =
        (opponent === "WHITE" && p === p.toUpperCase()) ||
        (opponent === "BLACK" && p === p.toLowerCase());

      if (!isEnemy) continue;

      if (isValidMove({
        piece: p,
        fromRow: r,
        fromCol: c,
        toRow: king.row,
        toCol: king.col,
        board,
        turn: opponent,
      })) return true;
    }
  }
  return false;
}

export function hasAnyLegalMove(board, color) {
  for (let fr = 0; fr < 8; fr++) {
    for (let fc = 0; fc < 8; fc++) {
      const p = board[fr][fc];
      if (!p) continue;

      const own =
        (color === "WHITE" && p === p.toUpperCase()) ||
        (color === "BLACK" && p === p.toLowerCase());

      if (!own) continue;

      for (let tr = 0; tr < 8; tr++) {
        for (let tc = 0; tc < 8; tc++) {
          if (isLegalMove({
            piece: p,
            fromRow: fr,
            fromCol: fc,
            toRow: tr,
            toCol: tc,
            board,
            turn: color,
          })) return true;
        }
      }
    }
  }
  return false;
}

export function getGameState(board, turn) {
  const check = isKingInCheck(board, turn);
  const move = hasAnyLegalMove(board, turn);

  if (check && !move) return "CHECKMATE";
  if (!check && !move) return "STALEMATE";
  if (check) return "CHECK";
  return "NORMAL";
}

// ===============================
// HELPERS
// ===============================
const sameColor = (a, b) =>
  (a === a.toUpperCase()) === (b === b.toUpperCase());

function findKing(board, color) {
  const k = color === "WHITE" ? "K" : "k";
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++)
      if (board[r][c] === k) return { row: r, col: c };
}

// ===============================
// PIECE RULES
// ===============================
function pawnMove(p, fr, fc, tr, tc, b) {
  const w = p === p.toUpperCase();
  const d = w ? -1 : 1;
  const s = w ? 6 : 1;

  if (fc === tc && !b[tr][tc]) {
    if (tr === fr + d) return true;
    if (fr === s && tr === fr + 2 * d && !b[fr + d][fc]) return true;
  }

  if (Math.abs(tc - fc) === 1 && tr === fr + d && b[tr][tc]) return true;
  return false;
}

const rookMove = (fr, fc, tr, tc, b) =>
  (fr === tr || fc === tc) && clear(fr, fc, tr, tc, b);

const bishopMove = (fr, fc, tr, tc, b) =>
  Math.abs(fr - tr) === Math.abs(fc - tc) && clear(fr, fc, tr, tc, b);

const queenMove = (fr, fc, tr, tc, b) =>
  rookMove(fr, fc, tr, tc, b) || bishopMove(fr, fc, tr, tc, b);

const knightMove = (fr, fc, tr, tc) =>
  (Math.abs(fr - tr) === 2 && Math.abs(fc - tc) === 1) ||
  (Math.abs(fr - tr) === 1 && Math.abs(fc - tc) === 2);

const kingMove = (fr, fc, tr, tc) =>
  Math.abs(fr - tr) <= 1 && Math.abs(fc - tc) <= 1;

function clear(fr, fc, tr, tc, b) {
  const rs = Math.sign(tr - fr);
  const cs = Math.sign(tc - fc);
  let r = fr + rs, c = fc + cs;
  while (r !== tr || c !== tc) {
    if (b[r][c]) return false;
    r += rs; c += cs;
  }
  return true;
}
