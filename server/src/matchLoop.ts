import { checkGameState } from "./gameLogic";
import { Player, State } from "./types";
const MAX_MOVE_TIME = 60 * 1000;

export default function matchLoop(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  messages: nkruntime.MatchMessage[],
) {
  // on game start do some stuff
  if (state.players.length === 2 && state.startTime === 0) {
    let now = Date.now();
    state.startTime = now;
    dispatcher.broadcastMessage(
      4,
      JSON.stringify({ ...state, message: "START" }),
    );

    // on first start the timestamp also needs to be started right
    //
    if (state.mode === "Interval") {
      state.turnStartTimestamp = Date.now();
      dispatcher.broadcastMessage(
        6,
        JSON.stringify({
          turn: state.turn,
          max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
          server_time: now,
        }),
      );
    }
  }

  // sending time intervals to agents...
  if (state.mode === "Interval") {
    let now = Date.now();

    if (now - state?.turnStartTimestamp >= MAX_MOVE_TIME) {
      state.turn === "X" ? (state.turn = "O") : (state.turn = "X");
      state.turnStartTimestamp = now;
      dispatcher.broadcastMessage(
        6,
        JSON.stringify({
          turn: state.turn,
          max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
          server_time: now,
        }),
      );
    }
  }

  // the following loop only entertains any move if comming
  for (let msg of messages) {
    if (msg.opCode !== 1) return;

    try {
      // checks is match is starterd or not ?
      if (state.startTime === 0) {
        dispatcher.broadcastMessage(
          3,
          JSON.stringify({ error: "Match not started yet." }),
        );
        return { state };
      }

      // now check if the participant is allowed to access or not.
      let user = msg.sender;

      const player = state.players.find(
        (p: Player) => p.userId === user.userId,
      );
      logger.info("%v", player);
      if (!player) {
        dispatcher.broadcastMessage(
          3,
          JSON.stringify({ error: "You are an invader" }),
          [user],
        );
        return { state };
      }

      // now check if the player's turn or not

      if (state.turn !== player.piece) {
        dispatcher.broadcastMessage(
          3,
          JSON.stringify({ error: "Not your turn bruski!" }),
          [user],
        );
        return { state };
      }

      //now the main logic
      const data = new Uint8Array(msg.data);
      const move = data[0];
      if (move < 0 || move > 8) {
        throw new Error("Invalid move");
      }

      // check if position is satisfied or not
      if (state.board[move] !== null) {
        dispatcher.broadcastMessage(
          3,
          JSON.stringify({ error: "Position already satisfied" }),
          [user],
        );
        return { state };
      }
      state.board[move] = player.piece;
      state.turn === "X" ? (state.turn = "O") : (state.turn = "X");
      let payload = checkGameState(state.board);

      if (state.mode === "Interval") {
        state.turnStartTimestamp = Date.now();
      }
      dispatcher.broadcastMessage(
        2,
        JSON.stringify({ ...payload, board: state.board, turn: state.turn }),
      );
      if (state.mode === "Interval") {
        let now = Date.now();
        state.turnStartTimestamp = now;
        dispatcher.broadcastMessage(
          6,
          JSON.stringify({
            turn: state.turn,
            max_time: state.turnStartTimestamp + MAX_MOVE_TIME,
            server_time: now,
          }),
        );
      }

      if (payload.status === "draw" || payload.status === "win") {
        dispatcher.broadcastMessage(5, JSON.stringify({ ...payload }));
        saveMatchAndUpdateStats(nk, logger, state, payload);
        return null;
      }
    } catch (err) {
      dispatcher.broadcastMessage(3, JSON.stringify({ error: "Invalid Move" }));
      logger.error("Invalid Move");
    }
  }

  return { state };
}

function saveMatchAndUpdateStats(
  nk: nkruntime.Nakama,
  logger: nkruntime.Logger,
  state: State,
  payload: any,
) {
  const matchId = state.matchId;
  const players = state.players;

  nk.storageWrite([
    {
      collection: "match_results",
      key: matchId,
      userId: players[0].userId,
      value: {
        players,
        winner: payload.winner,
        status: payload.status,
        board: state.board,
        timestamp: Date.now(),
      },
      permissionRead: 2,
      permissionWrite: 0,
    },
  ]);

  const reads = players.map((p) => ({
    collection: "user_stats",
    key: p.userId,
    userId: p.userId,
  }));

  const existing = nk.storageRead(reads);

  const statsMap: Record<string, any> = {};

  for (let i = 0; i < players.length; i++) {
    const userId = players[i].userId;
    const record = existing[i];

    statsMap[userId] = record?.value || {
      userId,
      wins: [],
      losses: [],
      draws: [],
    };
  }

  players.forEach((player) => {
    const userId = player.userId;
    const stats = statsMap[userId];

    if (payload.status === "draw") {
      if (!stats.draws.includes(matchId)) stats.draws.push(matchId);
    } else if (payload.status === "win") {
      if (player.piece === payload.winner) {
        if (!stats.wins.includes(matchId)) stats.wins.push(matchId);
      } else {
        if (!stats.losses.includes(matchId)) stats.losses.push(matchId);
      }
    }
  });

  const writes = players.map((p) => ({
    collection: "user_stats",
    key: p.userId,
    userId: p.userId,
    value: statsMap[p.userId],
    permissionRead: 2,
    permissionWrite: 0,
  }));

  nk.storageWrite(writes);

  logger.info("Match + user stats updated");
}
