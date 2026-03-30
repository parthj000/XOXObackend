import { matchJoin, matchJoinAttempt } from "./matchJoin";
import matchLoop from "./matchLoop";
import { matchTerminate, matchLeave } from "./matchTerminate";
import { State } from "./types";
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
    startTime: 0,
    mode: params.mode,
  };

  return {
    state: initialGameState,
    tickRate: 10,
    label: "test",
  };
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
