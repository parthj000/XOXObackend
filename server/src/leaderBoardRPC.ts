const getLeaderBoardRPC: nkruntime.RpcFunction = (ctx, logger, nk, payload) => {
  const result: any[] = [];
  let cursor = "";

  do {
    const list = nk.storageList(null, "user_stats", 100, cursor);
    cursor = list.cursor;

    for (const obj of list.objects) {
      const stats = obj.value || {
        wins: [],
        losses: [],
        draws: [],
      };

      result.push({
        userId: obj.key,
        wins: stats.wins.length,
        losses: stats.losses.length,
        draws: stats.draws.length,
      });
    }
  } while (cursor);

  return JSON.stringify(result);
};

export { getLeaderBoardRPC };
