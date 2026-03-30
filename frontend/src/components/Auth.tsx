import { useEffect, useState } from "react";
import { Client, Session } from "@heroiclabs/nakama-js";

const client = new Client("defaultkey", "127.0.0.1", "7350");

export default function Auth({ onAuth }: any) {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("nakama_session");

    if (stored) {
      const session = Session.restore(stored);

      if (!session.isexpired(Date.now() / 1000)) {
        onAuth(session);
        setLoading(false);
        return;
      }
    }

    setLoading(false);
  }, []);

  const handleLogin = async () => {
    if (!nickname || !password) return;

    try {
      const email = `${nickname}@xoxo.com`;

      const session = await client.authenticateEmail(
        email,
        password,
        true, // create if not exists
      );

      localStorage.setItem("nakama_session", session.token);

      onAuth(session);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center text-gray-400">Checking session...</div>;
  }

  return (
    <div className="w-full max-w-md mx-auto bg-gray-900 p-6 rounded-xl space-y-4">
      <h2 className="text-xl font-bold text-center">Enter Nickname</h2>

      <input
        placeholder="Nickname"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        className="w-full p-2 rounded bg-gray-800 text-white outline-none"
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 rounded bg-gray-800 text-white outline-none"
      />

      <button
        onClick={handleLogin}
        className="w-full py-2 bg-blue-600 rounded-lg font-semibold"
      >
        Continue
      </button>
    </div>
  );
}
