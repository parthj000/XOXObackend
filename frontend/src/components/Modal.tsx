type GameModalProps = {
  isOpen: boolean;
  type: "win" | "lose" | "draw" | "connecting" | null;
  onClose?: () => void;
};

export default function GameModal({ isOpen, type, onClose }: GameModalProps) {
  if (!isOpen || !type) return null;

  const config = {
    win: {
      title: "🎉 You Won!",
      color: "text-green-400",
      bg: "bg-green-500/20",
    },
    lose: {
      title: "😢 You Lost",
      color: "text-red-400",
      bg: "bg-red-500/20",
    },
    draw: {
      title: "🤝 It's a Draw",
      color: "text-yellow-400",
      bg: "bg-yellow-500/20",
    },
    connecting: {
      title: "🔄 Connecting...",
      color: "text-blue-400",
      bg: "bg-blue-500/20",
    },
  };

  const { title, color, bg } = config[type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div
        className={`w-[90%] max-w-sm rounded-2xl p-6 text-center shadow-xl ${bg}`}
      >
        <h2 className={`text-2xl font-bold ${color}`}>{title}</h2>

        {type === "connecting" && (
          <div className="mt-4 animate-pulse text-gray-300">
            Finding opponent...
          </div>
        )}

        {type !== "connecting" && (
          <button
            onClick={onClose}
            className="mt-6 w-full bg-white/10 hover:bg-white/20 transition rounded-xl py-2 font-semibold"
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
