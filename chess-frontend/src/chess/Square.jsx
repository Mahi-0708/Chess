export default function Square({
  black,
  children,
  onClick,
  isMove,
  isCapture,
}) {
  return (
    <div
      onClick={onClick}
      className={`square ${black ? "black" : "white"}`}
    >
      {children}

      {/* DOT FOR NORMAL MOVE */}
      {isMove && !isCapture && <div className="move-dot" />}

      {/* RING FOR CAPTURE */}
      {isCapture && <div className="capture-ring" />}
    </div>
  );
}
