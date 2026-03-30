function createMatchRPC(
  context: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  payload: string,
) {
  logger.debug("CreateMatchRPC invoked...");
  const data = JSON.parse(payload);
  let mode = data?.mode;
  if (mode !== "Interval") {
    mode = "Classic";
  }
  const matchId = nk.matchCreate("tic_tac_toe", {
    mode,
  });
  logger.info(matchId, " -------------------------------------------------");
  return JSON.stringify({ match_id: String(matchId) });
}

export { createMatchRPC };
