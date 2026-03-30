import { useEffect, useState } from "react";

type PlayerStats = {
  userId: string;
  wins: number;
  losses: number;
  draws: number;
};

export default function Leaderboard({ players }: any) {
  const [loading, setLoading] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto mt-6 bg-gray-900 rounded-xl p-4 flex flex-col">
      <h2 className="text-lg font-bold text-center mb-4">🏆 Leaderboard</h2>

      {/* Scrollable Container */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {players.length > 0 ? (
          players.map((p: PlayerStats, index: number) => {
            const score = p.wins * 3 + p.draws;

            return (
              <div
                key={p.userId}
                className="flex items-center justify-between bg-gray-800 px-3 py-2 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-sm font-bold text-yellow-400 w-5">
                    #{index + 1}
                  </div>

                  <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center text-sm">
                    {p.userId.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="text-xs text-gray-300">
                    {p.userId.slice(0, 6)}
                  </div>
                </div>

                <div className="flex gap-3 text-xs text-gray-400">
                  <span className="text-green-400">W: {p.wins}</span>
                  <span className="text-red-400">L: {p.losses}</span>
                  <span className="text-yellow-400">D: {p.draws}</span>
                  <span className="text-white font-bold">{score}</span>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-400 text-sm">No players yet</p>
        )}
      </div>
    </div>
  );
}
