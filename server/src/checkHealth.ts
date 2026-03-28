function checkHealth(
  context: nkruntime.Context,
  logger: nkruntime.Logger,
  nk: nkruntime.Nakama,
  payload: string,
) {
  logger.debug("checkHealth rpc is invoked.");

  return JSON.stringify({ status: false });
}

export { checkHealth };
