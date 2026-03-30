function autoMatch(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  matches: nkruntime.MatchmakerResult[],
): string {
  const matchId = nk.matchCreate("tic_tac_toe");
  return matchId;
}

export default autoMatch;
