import React, { useEffect, useState } from "react";
import { Client, type Socket } from "@heroiclabs/nakama-js";
import Board from "./Board";
const client = new Client("defaultkey", "127.0.0.1", "7350");
export default function Lila() {
  const [session, setSession] = useState<any>();
  const [matchId, setMatchId] = useState<any>();
  const [socket, setSocket] = useState<Socket>();
  const [move, setMove] = useState<string>("");
  const [game, setGame] = useState<any>({});
  const log = (...args: any[]) => console.log("[UI]", ...args);
  useEffect(() => {
    async function init() {
      const session = await client.authenticateDevice(crypto.randomUUID());
      console.log(session);
      setSession(session);
      const socket: Socket = client.createSocket();
      await socket.connect(session, true);
      socket.onmatchdata = (msg) => {
        const data = JSON.parse(new TextDecoder().decode(msg.data));
        console.log("Received from server:", data);
        if (data.board) {
          setGame(data);
        }
      };

      console.log("Socket connected...");
      setSocket(socket);
      log("Connected to Nakama");
    }
    init();
  }, []);
  const createMatch = async () => {
    if (!session) return;
    const res = await client.rpc(session, "create_match", {});
    const data = res.payload;
    const matchId = data?.match_id;
    setMatchId(matchId);
    log("Match created:", matchId);
  };
  const joinMatch = async () => {
    if (!socket || !matchId) return;
    const match = await socket.joinMatch(matchId);
    log("Joined match:", match);
  };
  const sendMove = async (move: number) => {
    const buffer = new Uint8Array(1);
    buffer[0] = move;
    socket.sendMatchState(matchId, 1, buffer);
  };
  return (
    <div style={{ padding: 20 }}>
      {" "}
      <h2>Nakama Test UI</h2>{" "}
      <button onClick={createMatch}>Create Match</button> <p>Enter MatchID</p>{" "}
      <input
        value={matchId}
        onChange={(e) => {
          setMatchId(e.target.value);
        }}
      />{" "}
      <button onClick={joinMatch}>Join Match</button>
      <Board
        boardState={game.board}
        winPos={game?.winPos}
        handleClick={sendMove}
      />
    </div>
  );
}
