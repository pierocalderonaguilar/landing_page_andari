/**
 * Rate limiting en memoria, por IP.
 *
 * LIMITACIÓN IMPORTANTE: el estado vive en el proceso. En un entorno
 * serverless (Vercel) cada instancia tiene su propio Map, así que el límite
 * real es "5 por IP por hora *por instancia*" y se reinicia en cada cold
 * start. Sirve para frenar envíos repetidos accidentales, no como defensa
 * ante un abuso deliberado.
 *
 * TODO: si el formulario recibe tráfico real, mover a un store compartido
 * (Upstash Redis, Vercel KV) antes de confiar en este límite.
 */

const WINDOW_MS = 60 * 60 * 1000; // 1 hora
const MAX_REQUESTS = 5;

type Entry = { count: number; expiresAt: number };

const hits = new Map<string, Entry>();

/** Descarta entradas vencidas para que el Map no crezca sin control. */
function evictExpired(now: number) {
  // Array.from evita depender de downlevelIteration con el target actual.
  for (const [key, entry] of Array.from(hits.entries())) {
    if (entry.expiresAt <= now) {
      hits.delete(key);
    }
  }
}

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  /** Segundos hasta que se libere el límite. */
  retryAfter: number;
};

export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  evictExpired(now);

  const entry = hits.get(identifier);

  if (!entry) {
    hits.set(identifier, { count: 1, expiresAt: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_REQUESTS - 1, retryAfter: 0 };
  }

  const retryAfter = Math.ceil((entry.expiresAt - now) / 1000);

  if (entry.count >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0, retryAfter };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: MAX_REQUESTS - entry.count,
    retryAfter,
  };
}

/** Extrae la IP del cliente de las cabeceras del proxy. */
export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return headers.get("x-real-ip") ?? "unknown";
}
