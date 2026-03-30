import { State } from "./types";
function matchLeave(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  dispatcher: nkruntime.MatchDispatcher,
  tick: number,
  state: State,
  presences: nkruntime.Presence[],
) {
  const leftPlayers = state.players.filter((p) =>
    presences.find((left) => left.userId === p.userId),
  );

  if (leftPlayers.length > 0) {
    logger.info("Player left, aborting match");

    const remainingPlayer = state.players.find(
      (p) => !leftPlayers.some((lp) => lp.userId === p.userId),
    );

    dispatcher.broadcastMessage(
      4,
      JSON.stringify({
        status: "aborted",
        reason: "Player disconnected",
        winner: remainingPlayer?.piece || null,
      }),
    );

    // optional: store result
    if (remainingPlayer) {
      nk.storageWrite([
        {
          collection: "match_results",
          key: state.matchId,
          userId: remainingPlayer.userId,
          value: {
            players: state.players,
            winner: remainingPlayer.piece,
            status: "aborted",
            board: state.board,
            timestamp: Date.now(),
          },
          permissionRead: 2,
          permissionWrite: 0,
        },
      ]);
    }

    return null;
  }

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
  dispatcher.broadcastMessage(
    4,
    JSON.stringify({
      status: "terminated",
      reason: "Server shutting down",
      grace: graceSeconds,
    }),
  );

  return null;
}

export { matchLeave, matchTerminate };
