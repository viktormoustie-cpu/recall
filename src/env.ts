/**
 * Reads a required environment variable and fails loudly when it is missing.
 * Run scripts with `node --env-file=.env <file>.ts` so that `.env` is loaded.
 */
export function requireEnv(name: string, env: NodeJS.ProcessEnv = process.env): string {
  const value = env[name];
  if (value === undefined || value.trim() === "") {
    throw new Error(`Missing environment variable ${name}. Copy .env.example to .env and fill it in.`);
  }
  return value;
}
