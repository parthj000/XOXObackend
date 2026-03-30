export const getSession = async (client: any) => {
  const storedSession = localStorage.getItem("nakama_session");
  const storedDeviceId = localStorage.getItem("device_id");

  if (storedSession) {
    const session = client.sessionRestore(storedSession);

    if (!session.isexpired(Date.now() / 1000)) {
      return session;
    }
  }

  let deviceId = storedDeviceId;

  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem("device_id", deviceId);
  }

  const session = await client.authenticateDevice(deviceId, true);

  localStorage.setItem("nakama_session", session.token);

  return session;
};
