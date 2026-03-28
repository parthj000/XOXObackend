type SquareProps = {
  value: string | null;
  pos: number;
  handleClick: (pos: number) => void;
  isWinning: boolean;
};

function Square({ value, pos, handleClick, isWinning }: SquareProps) {
  return (
    <button
      style={{
        ...style.square,
        ...(isWinning ? style.winning : {}),
      }}
      onClick={() => handleClick(pos)}
    >
      {value}
    </button>
  );
}

type BoardProps = {
  boardState: (string | null)[];
  handleClick: (pos: number) => void;
  winPos?: number[];
};

export default function Board({
  boardState = Array(9).fill(null),
  handleClick,
  winPOS = [],
}: BoardProps) {
  const renderSquare = (i: number) => (
    <Square
      key={i}
      value={boardState[i]}
      pos={i}
      handleClick={handleClick}
      isWinning={winPOS.includes(i)}
    />
  );

  return (
    <>
      {" "}
      <div style={style.row}>
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div style={style.row}>
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div style={style.row}>
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </>
  );
}
const style = {
  board: {
    display: "inline-block",
    padding: "10px",
    backgroundColor: "#222",
    borderRadius: "12px",
  },

  row: {
    display: "flex",
  },

  square: {
    width: "70px",
    height: "70px",
    fontSize: "28px",
    fontWeight: "bold",
    margin: "4px",
    cursor: "pointer",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#333",
    color: "#fff",
    transition: "all 0.2s ease",
  },

  winning: {
    backgroundColor: "#4caf50",
    color: "#fff",
    transform: "scale(1.05)",
  },
};
