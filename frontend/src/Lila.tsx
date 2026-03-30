import React, { useEffect, useState } from "react";
import { Client, type Socket } from "@heroiclabs/nakama-js";
import GameModal from "./components/Modal";
import Board from "./components/Board";
import Join from "./Join";
import toast from "react-hot-toast";
import GameHeader from "./components/GameHeader";
import Leaderboard from "./components/LeaderBoard";

const client = new Client("defaultkey", "127.0.0.1", "7350");

export default function Lila() {
  const [session, setSession] = useState<any>();
  const [matchId, setMatchId] = useState<any>();
  const [socket, setSocket] = useState<Socket>();
  const [game, setGame] = useState<any>({});
  const [modal, setModal] = useState<{
    open: boolean;
    type: "win" | "lose" | "draw" | "connecting" | null;
  }>({ open: false, type: null });
  const [timeData, setTimeData] = useState<any>({});
  const [turn, setTurn] = useState("X");
  const [genState, setGenState] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [matchStarted, setMatchStarted] = useState(false);
  const [mode, setMode] = useState("Interval");

  const [screen, setScreen] = useState<"home" | "leaderboard" | "game">("home");

  useEffect(() => {
    async function init() {
      const session = await client.authenticateDevice(crypto.randomUUID());
      setSession(session);

      const socket: Socket = client.createSocket();
      await socket.connect(session, true);

      socket.onmatchdata = (msg) => {
        const dataRec = JSON.parse(new TextDecoder().decode(msg.data));

        if (msg.op_code === 2) {
          setTurn(dataRec.turn);
          setGame(dataRec);
        } else if (msg.op_code === 3) {
          toast(dataRec.error);
        } else if (msg.op_code === 4) {
          toast(dataRec.status);
          setGenState(dataRec);
        } else if (msg.op_code === 5) {
          toast(dataRec.status);
          setTimeData({});
        } else if (msg.op_code === 6) {
          setTimeData({
            maxTime: dataRec.max_time,
            serverTime: dataRec.server_time,
            turn: dataRec.turn,
          });
          setTurn(dataRec.turn);
        }
      };

      socket.onmatchmakermatched = async (matched) => {
        setMatchId(matched.match_id);
        await socket.joinMatch(matched.match_id);
        setModal({ open: false, type: null });
        toast("You found a match...");
        setMatchStarted(true);
        setScreen("game");
      };

      setSocket(socket);
    }

    init();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await client.rpc(session, "get_leaderboard", {});
      const data = res.payload;
      console.log(data);

      const sorted = data.sort(
        (a: any, b: any) => b.wins * 3 + b.draws - (a.wins * 3 + a.draws),
      );

      setLeaderboard(sorted);
      setScreen("leaderboard");
    } catch (err) {
      console.error(err);
    }
  };

  const createMatch = async () => {
    if (!session) return;
    const res = await client.rpc(session, "create_match", {
      mode,
    });
    console.log(res);
    const data = res.payload;
    if (data?.match_id) {
      setMatchId(data.match_id);
    }
  };

  const joinMatch = async () => {
    if (!socket || !matchId) return;
    await socket.joinMatch(matchId);
    setMatchStarted(true);
    setScreen("game");
  };

  const sendMove = async (move: number) => {
    const buffer = new Uint8Array(1);
    buffer[0] = move;
    socket?.sendMatchState(matchId, 1, buffer);
  };

  const joinAutoMatch = async () => {
    if (!socket) return;
    setModal({ open: true, type: "connecting" });
    await socket.addMatchmaker("*", 2, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-xl p-5 space-y-5">
        <h1 className="text-2xl font-bold text-center tracking-wide">XOXO</h1>

        {/* HOME */}
        {screen === "home" && (
          <div className="space-y-4">
            <Join
              createMatch={createMatch}
              GameModal={GameModal}
              modal={modal}
              setModal={setModal}
              joinAutoMatch={joinAutoMatch}
              matchId={matchId}
              setMatchId={setMatchId}
              joinMatch={joinMatch}
            />
            <button
              onClick={fetchStats}
              className="w-full py-3 bg-blue-600 rounded-xl font-semibold"
            >
              Show Leaderboard
            </button>
          </div>
        )}

        {/* LEADERBOARD */}
        {screen === "leaderboard" && (
          <div className="space-y-4">
            <Leaderboard players={leaderboard} />

            <button
              onClick={() => setScreen("home")}
              className="w-full py-2 bg-gray-700 rounded-xl"
            >
              Back
            </button>
          </div>
        )}

        {/* GAME */}
        {screen === "game" && matchStarted && (
          <div className="flex justify-center">
            <div className="bg-gray-900 p-3 rounded-xl">
              {genState && (
                <GameHeader
                  players={genState?.players}
                  deadline={timeData?.maxTime}
                  serverTime={timeData?.serverTime}
                  mode={genState?.mode}
                  turn={turn}
                  userId={session.user_id}
                />
              )}

              <Board
                boardState={game.board}
                winPos={game?.winPos}
                handleClick={sendMove}
              />
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="text-center text-sm text-gray-400">
          {matchId ? (
            <p>
              Match ID: <span className="text-white">{matchId}</span>
            </p>
          ) : (
            <p>Not connected to a match</p>
          )}
        </div>
      </div>
    </div>
  );
}
