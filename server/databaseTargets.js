// Player accounts must use their own database. Never fall back to ALIVE_DATABASE_URL or DATABASE_URL.
export function getPlayerDatabaseUrl(env = process.env) {
  const value = env.PLAYER_DATABASE_URL;
  return typeof value === "string" ? value.trim() : "";
}
