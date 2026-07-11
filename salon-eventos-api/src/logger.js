export function logEvent(event, details = {}) {
  const safeDetails = Object.fromEntries(
    Object.entries(details).filter(([, value]) => value !== undefined && value !== null),
  );

  console.info(JSON.stringify({
    level: "info",
    event,
    at: new Date().toISOString(),
    ...safeDetails,
  }));
}
