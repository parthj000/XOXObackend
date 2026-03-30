import { checkGameState } from "./gameLogic";
import { saveMatchAndUpdateStats } from "./saveMatchAndUpdateStats";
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
        dispatcher.broadcastMessage(
          5,
          JSON.stringify({ ...payload, players: state.players }),
        );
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
