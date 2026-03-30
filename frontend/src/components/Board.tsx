type SquareProps = {
  value: string | null;
  pos: number;
  handleClick: (pos: number) => void;
  isWinning: boolean;
};

function Square({ value, pos, handleClick, isWinning }: SquareProps) {
  return (
    <button
      onClick={() => handleClick(pos)}
      className={`
        w-20 h-20 sm:w-24 sm:h-24
        flex items-center justify-center
        text-3xl sm:text-4xl font-bold
        rounded-xl
        transition-all duration-200
        ${
          isWinning
            ? "bg-green-500 scale-105 shadow-lg"
            : "bg-gray-700 hover:bg-gray-600 active:scale-95"
        }
      `}
    >
      {value === "X" && <span className="text-blue-400">{value}</span>}
      {value === "O" && <span className="text-pink-400">{value}</span>}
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
  winPos = [],
}: BoardProps) {
  const renderSquare = (i: number) => (
    <Square
      key={i}
      value={boardState[i]}
      pos={i}
      handleClick={handleClick}
      isWinning={winPos.includes(i)}
    />
  );

  return (
    <div className="grid grid-cols-3 gap-3 bg-gray-900 p-4 rounded-2xl shadow-inner">
      {Array.from({ length: 9 }, (_, i) => renderSquare(i))}
    </div>
  );
}
