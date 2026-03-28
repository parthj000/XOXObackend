import { checkGameState } from "./gameLogic";

type X = "X";
type O = "O";

type BoardPos = X | O | null;

interface Player {
  userId: string;
  piece: X | O;
}

interface State {
  matchId: string;
  players: Player[];
  turn: X | O;
  board: BoardPos[];
}

interface MoveInterface {
  move: number;
}

const arr = {
  matchInit,
  matchJoinAttempt,
  matchJoin,
  matchLeave,
  matchLoop,
  matchTerminate,
  matchSignal,
};

function matchInit(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  params: {},
) {
  logger.info(
    "Match initialized=========================================================",
  );

  const initialGameState: State = {
    matchId: ctx.matchId,
    players: [],
    turn: "X",
    board: Array(9).fill(null),
  };

  return {
    state: initialGameState,
    tickRate: 10,
    label: "test",
  };
}

function matchJoinAttempt(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  presence: nkruntime.Presence,
) {
  let players: Player[] = state.players;
  let initial = "X";

  let p = players.find((p: Player) => p.userId === ctx.userId);
  if (p) {
    return { state, accept: true };
  }
  logger.info("%v", state.players);
  if (players.length <= 2) {
    players[0] && players[0].piece === "X" ? (initial = "O") : null;
    state.players.push({ userId: ctx.userId, piece: initial });
    return { state, accept: true };
  } else {
    return { state, accept: false, rejectMessage: "Full Message" };
  }
}

function matchJoin(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  presences: nkruntime.Presence[],
) {
  return { state };
}

function matchLeave(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  presences: nkruntime.Presence[],
) {
  presences.forEach((p) => {
    logger.info("Player left: %s", p.userId);
    state.players = state.players.filter((id) => id !== p.userId);
  });

  return { state };
}

function matchLoop(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  messages: nkruntime.MatchMessage[],
) {
  messages.forEach((msg) => {
    if (msg.opCode !== 1) return;
    logger.info("%v", state.players);

    try {
      // checks is match is starterd or not ?
      if (state.players.length !== 2) {
        dispatcher.broadcastMessage(
          0,
          JSON.stringify({ error: "Match not started yet!" }),
        );
        return { state };
      }

      // now check if the participant is RBAC or not
      let user = msg.sender;

      const player = state.players.find(
        (p: Player) => p.userId === user.userId,
      );
      logger.info("%v", player);
      if (!player) {
        dispatcher.broadcastMessage(
          0,
          JSON.stringify({ error: "You are an invader" }),
          [user],
        );
        return { state };
      }

      // now check if the player's turn or not

      if (state.turn !== player.piece) {
        dispatcher.broadcastMessage(
          0,
          JSON.stringify({ error: "Not your turn bruski!" }),
          [user],
        );
        return { state };
      }

      //now the main logic
      //
      // if the move is number
      // const base64 = nk.binaryToString(msg.data);
      // const json: MoveInterface = JSON.parse(base64);
      // const move = json.move;

      const data = new Uint8Array(msg.data);
      const move = data[0];
      if (move < 0 || move > 8) {
        throw new Error("Invalid move");
      }

      // check if position is satisfied or not
      if (state.board[move] !== null) {
        dispatcher.broadcastMessage(
          0,
          JSON.stringify({ error: "Position already satisfied" }),
        );
        return { state };
      }
      state.board[move] = player.piece;
      state.turn === "X" ? (state.turn = "O") : (state.turn = "X");
      let payload = checkGameState(state.board);

      dispatcher.broadcastMessage(
        0,
        JSON.stringify({ ...payload, board: state.board, turn: state.turn }),
      );
      if (payload.status === "draw" || payload.status === "win") {
        nk.storageWrite([
          {
            collection: "match_results",
            key: state.matchId,
            userId: state.players[0].userId, // owner (any one)
            value: {
              players: state.players,
              winner: payload.winner,
              status: payload.status,
              board: state.board,
              timestamp: Date.now(),
            },
            permissionRead: 2,
            permissionWrite: 0,
          },
        ]);
      }
    } catch (err) {
      dispatcher.broadcastMessage(0, JSON.stringify({ error: "Invalid Move" }));
      logger.error("Invalid Move");
    }
  });

  return { state };
}

function matchTerminate(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  graceSeconds: number,
) {
  logger.info("Match terminating");
  return { state };
}

function matchSignal(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  data: string,
) {
  logger.info("Signal received: %s", data);

  return { state, data: "" };
}

export { arr };
