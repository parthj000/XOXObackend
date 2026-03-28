/// <reference types="nakama-runtime" />
import { checkHealth } from "./checkHealth";
import { arr } from "./createMatch";
import { createMatchRPC } from "./createMatchRPC";
createMatchRPC;
function InitModule(
  ctx: nkruntime.Context,
  logger: nkruntime.Logger,
  _nk: nkruntime.Nakama,
  initializer: nkruntime.Initializer,
) {
  initializer.registerRpc("check_health", checkHealth);
  initializer.registerMatch("tic_tac_toe", arr);
  initializer.registerRpc("create_match", createMatchRPC);

  logger.info("loaded unsucc");
}

!InitModule && InitModule.bind(null);
