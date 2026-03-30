import Timer from "./Timer";

type Player = {
  userId: string;
  piece: "X" | "O";
};

type Props = {
  players: Player[];
  turn: "X" | "O";
  deadline?: number;
  serverTime?: number;
  mode: "Classic" | "Interval";
  userId: string;
};

export default function GameHeader({
  players = [],
  turn,
  deadline = 0,
  serverTime = 0,
  mode,
  userId,
}: Props) {
  const playerX = players.find((p) => p.piece === "X");
  const playerO = players.find((p) => p.piece === "O");

  const isYouX = playerX?.userId === userId;
  const isYouO = playerO?.userId === userId;

  const isTurnX = turn === "X";
  const isTurnO = turn === "O";

  return (
    <div className="flex justify-between items-center w-full max-w-[420px] mx-auto p-4">
      {/* LEFT PLAYER (O) */}
      <div
        className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all
        ${isTurnO ? "bg-blue-500/20 border border-blue-400" : "bg-zinc-800"}
        ${isYouO ? "ring-2 ring-green-400" : ""}`}
      >
        <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center text-sm">
          {playerO?.userId.slice(0, 2).toUpperCase()}
        </div>

        <div className="text-xs text-zinc-400">
          {playerO?.userId.slice(0, 6)}...
        </div>

        {isYouO && (
          <div className="text-[10px] px-2 py-0.5 rounded bg-green-500 text-black font-semibold">
            YOU
          </div>
        )}

        <div className="text-3xl font-bold text-blue-400">O</div>

        {mode === "Interval" && isTurnO && deadline && (
          <Timer deadline={deadline} serverTime={serverTime} />
        )}
      </div>

      {/* RIGHT PLAYER (X) */}
      <div
        className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all
        ${isTurnX ? "bg-red-500/20 border border-red-400" : "bg-zinc-800"}
        ${isYouX ? "ring-2 ring-green-400" : ""}`}
      >
        <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center text-sm">
          {playerX?.userId.slice(0, 2).toUpperCase()}
        </div>

        <div className="text-xs text-zinc-400">
          {playerX?.userId.slice(0, 6)}...
        </div>

        {isYouX && (
          <div className="text-[10px] px-2 py-0.5 rounded bg-green-500 text-black font-semibold">
            YOU
          </div>
        )}

        <div className="text-3xl font-bold text-red-400">X</div>

        {mode === "Interval" && isTurnX && deadline && (
          <Timer deadline={deadline} serverTime={serverTime} />
        )}
      </div>
    </div>
  );
}
