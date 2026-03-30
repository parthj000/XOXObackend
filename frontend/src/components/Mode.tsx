import { useState } from "react";

export default function Mode({ mode, setMode }: any) {
  return (
    <div className="flex bg-gray-700 rounded-xl p-1">
      <button
        onClick={() => setMode("Classic")}
        className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
          mode === "Classic" ? "bg-blue-600 text-white" : "text-gray-300"
        }`}
      >
        Classic
      </button>

      <button
        onClick={() => setMode("Interval")}
        className={`flex-1 py-2 rounded-lg text-sm font-semibold ${
          mode === "Interval" ? "bg-blue-600 text-white" : "text-gray-300"
        }`}
      >
        Time Interval
      </button>
    </div>
  );
}
