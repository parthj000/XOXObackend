function createMatchRPC(
  context: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  payload: string,
) {
  logger.debug("CreateMatchRPC invoked...");
  const matchId = nk.matchCreate("tic_tac_toe");
  logger.info(matchId, " -------------------------------------------------");
  return JSON.stringify({ match_id: String(matchId) });
}

export { createMatchRPC };
