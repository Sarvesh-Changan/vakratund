export function databaseHost(url: string): string {
  try { return new URL(url).hostname; } catch { return "unknown-host"; }
}

export function maskDatabaseHost(host: string): string {
  if (host.length < 5) return "***";
  return `${host.slice(0, 2)}***${host.slice(-2)}`;
}

export function isLocalDatabaseHost(host: string): boolean {
  const value = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (value === "localhost" || value.endsWith(".localhost") || value === "::1" || value.startsWith("fc") || value.startsWith("fd") || value.startsWith("fe8") || value.startsWith("fe9") || value.startsWith("fea") || value.startsWith("feb")) return true;
  const [a, b] = value.split(".").map(Number);
  return a === 10 || a === 127 || (a === 169 && b === 254) || (a === 192 && b === 168) || (a === 172 && b !== undefined && b >= 16 && b <= 31);
}

export function assertDestructiveDatabaseTarget(url: string, confirmedRemote: boolean): void {
  const host = databaseHost(url);
  if (!isLocalDatabaseHost(host) && !confirmedRemote) {
    throw new Error(`Refusing destructive operation on remote database host ${maskDatabaseHost(host)}. Pass --confirm-remote only after verifying the target and having a backup.`);
  }
}
