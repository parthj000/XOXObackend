/// <reference types="nakama-runtime" />
import autoMatch from "./autoMatchMaker";
import { checkHealth } from "./checkHealth";
import { arr } from "./createMatch";
import { createMatchRPC } from "./createMatchRPC";

import { getLeaderBoardRPC } from "./leaderBoardRPC";
function InitModule(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  _nk: nkruntime.Nakama,
  initializer: nkruntime.Initializer,
) {
  initializer.registerRpc("check_health", checkHealth);
  initializer.registerMatch("tic_tac_toe", arr);
  initializer.registerRpc("create_match", createMatchRPC);
  initializer.registerMatchmakerMatched(autoMatch);
  initializer.registerRpc("get_leaderboard", getLeaderBoardRPC);
  logger.info("loaded succ");
}

!InitModule && InitModule.bind(null);
