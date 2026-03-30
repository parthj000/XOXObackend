import { Player, State } from "./types";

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
  if (players.length < 2) {
    players[0] && players[0].piece === "X" ? (initial = "O") : null;
    state.players.push({ userId: ctx.userId, piece: initial });
    return { state, accept: true };
  } else {
    return { state, accept: false, rejectMessage: "Full Room" };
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

export { matchJoin, matchJoinAttempt };
