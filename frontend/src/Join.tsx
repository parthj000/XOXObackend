export default function Join({
  createMatch,
  GameModal,
  modal,
  setModal,
  joinAutoMatch,
  matchId,
  setMatchId,
  joinMatch,
}) {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={createMatch}
          className="bg-blue-500 hover:bg-blue-600 transition rounded-xl py-2 font-semibold"
        >
          Create
        </button>
        <GameModal
          isOpen={modal.open}
          type={modal.type}
          onClose={() => setModal({ open: false, type: null })}
        />
        <button
          onClick={joinAutoMatch}
          className="bg-purple-500 hover:bg-purple-600 transition rounded-xl py-2 font-semibold"
        >
          Auto Match
        </button>
      </div>

      {/* Join Match */}
      <div className="space-y-2">
        <input
          value={matchId || ""}
          onChange={(e) => setMatchId(e.target.value)}
          placeholder="Enter Match ID"
          className="w-full bg-gray-700 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={joinMatch}
          className="w-full bg-green-500 hover:bg-green-600 transition rounded-xl py-2 font-semibold"
        >
          Join Match
        </button>
      </div>
    </>
  );
}
