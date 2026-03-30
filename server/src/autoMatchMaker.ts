function autoMatch(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  matches: nkruntime.MatchmakerResult[],
): string {
  const mode = matches[0].properties.mode;

  const matchId = nk.matchCreate("tic_tac_toe", {
    mode: mode,
  });
  return matchId;
}

export default autoMatch;
