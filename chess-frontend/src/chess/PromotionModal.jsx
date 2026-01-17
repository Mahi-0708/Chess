import { pieces } from "./pieces";
import "./ChessBoard.css";

export default function PromotionModal({ color, onSelect }) {
  const options =
    color === "WHITE"
      ? ["Q", "R", "B", "N"]
      : ["q", "r", "b", "n"];

  return (
    <div className="promotion-overlay">
      <div className="promotion-box">
        <h3>Choose Promotion</h3>

        <div className="promotion-options">
          {options.map((p) => (
            <button
              key={p}
              className="promotion-btn"
              onClick={() => onSelect(p)}
            >
              {pieces[p]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
