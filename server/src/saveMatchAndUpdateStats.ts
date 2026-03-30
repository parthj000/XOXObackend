// import { State } from "./types";
// function saveMatchAndUpdateStats(
//   nk: nkruntime.Nakama,
//   logger: nkruntime.Logger,
//   state: State,
//   payload: any,
// ) {
//   const matchId = state.matchId;
//   const players = state.players;

//   const SYSTEM_USER = "00000000-0000-0000-0000-000000000000";

//   nk.storageWrite([
//     {
//       collection: "match_results",
//       key: matchId,
//       userId: players[0].userId,
//       value: {
//         players,
//         winner: payload.winner,
//         status: payload.status,
//         board: state.board,
//         timestamp: Date.now(),
//       },
//       permissionRead: 2,
//       permissionWrite: 0,
//     },
//   ]);

//   const reads = players.map((p) => ({
//     collection: "user_stats",
//     key: p.userId,
//     userId: SYSTEM_USER,
//   }));

//   const existing = nk.storageRead(reads);

//   const statsMap: Record<string, any> = {};

//   for (let i = 0; i < players.length; i++) {
//     const userId = players[i].userId;
//     const record = existing[i];

//     statsMap[userId] = record?.value || {
//       userId,
//       wins: [],
//       losses: [],
//       draws: [],
//     };
//   }

//   players.forEach((player) => {
//     const userId = player.userId;
//     const stats = statsMap[userId];

//     if (payload.status === "draw") {
//       if (!stats.draws.includes(matchId)) stats.draws.push(matchId);
//     } else if (payload.status === "win") {
//       if (player.piece === payload.winner) {
//         if (!stats.wins.includes(matchId)) stats.wins.push(matchId);
//       } else {
//         if (!stats.losses.includes(matchId)) stats.losses.push(matchId);
//       }
//     }
//   });

//   const writes = players.map((p) => ({
//     collection: "user_stats",
//     key: p.userId,
//     userId: SYSTEM_USER,
//     value: statsMap[p.userId],
//     permissionRead: 2,
//     permissionWrite: 0,
//   }));

//   nk.storageWrite(writes);

//   logger.info("Match + stats saved");
// }

// export { saveMatchAndUpdateStats };
