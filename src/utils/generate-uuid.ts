// uuid.ts
/**
 * Gera um UUID v4 (RFC 4122).
 * - Tenta usar APIs seguras quando disponíveis:
 *   - `crypto.randomUUID()` (navegador/Node >= 14.17+)
 *   - `crypto.getRandomValues()` (browsers, RN com polyfill)
 *   - `require('crypto').randomBytes()` (Node)
 * - Se nada disponível, usa fallback baseado em Math.random (não seguro).
 */

export function generateUUID(): string {
  // 1) Se a API moderna estiver disponível no ambiente (ex: browsers e Node 19+)
  try {
    // @ts-ignore
    if (typeof globalThis !== "undefined" && (globalThis as any).crypto) {
      // @ts-ignore
      const c = (globalThis as any).crypto;
      if (typeof c.randomUUID === "function") {
        return c.randomUUID();
      }
      if (typeof c.getRandomValues === "function") {
        // usa getRandomValues para construir o UUID v4
        const bytes = new Uint8Array(16);
        c.getRandomValues(bytes);
        // Ajustes de versão e variante conforme RFC 4122
        bytes[6] = (bytes[6] & 0x0f) | 0x40; // versão 4
        bytes[8] = (bytes[8] & 0x3f) | 0x80; // variante 10
        return [...bytes]
          .map((b, i) => {
            const s = b.toString(16).padStart(2, "0");
            // inserir hífens nos lugares corretos
            if (i === 4 || i === 6 || i === 8 || i === 10) return "-" + s;
            return s;
          })
          .join("");
      }
    }

    // 2) Node.js (fallback para crypto.randomBytes)
    // detecta require/Node crypto de forma segura
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    if (typeof require === "function") {
      try {
        // tenta carregar o módulo 'crypto' (Node.js)
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const nodeCrypto = require("crypto");
        if (typeof nodeCrypto.randomBytes === "function") {
          const bytes: Buffer = nodeCrypto.randomBytes(16);
          bytes[6] = (bytes[6] & 0x0f) | 0x40;
          bytes[8] = (bytes[8] & 0x3f) | 0x80;
          return bytes
            .toString("hex")
            .match(/.{1,2}/g)!
            .map((s, i) => (i === 4 || i === 6 || i === 8 || i === 10 ? "-" + s : s))
            .join("");
        }
      } catch {
        // ignore — não estamos em Node ou acesso negado
      }
    }
  } catch {
    // se alguma verificação lançar, seguimos para fallback
  }

  // 3) Fallback (não seguro): Math.random
  // Uso apenas quando não há fonte de entropia criptográfica
  const rnd = () =>
    Math.floor((1 + Math.random()) * 0x10000)
      .toString(16)
      .substring(1);
  return (
    rnd() +
    rnd() +
    "-" +
    rnd() +
    "-" +
    ((parseInt(rnd().slice(0, 4), 16) & 0x0fff) | 0x4000).toString(16) +
    "-" +
    ((parseInt(rnd().slice(0, 4), 16) & 0x3fff) | 0x8000).toString(16) +
    "-" +
    rnd() +
    rnd() +
    rnd()
  );
}