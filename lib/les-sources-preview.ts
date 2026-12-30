import { createHash, timingSafeEqual } from "node:crypto";

type Access = "public" | "preview" | "challenge" | "hidden";
type Env = { LES_SOURCES_PUBLIC?: string; LES_SOURCES_PREVIEW_PASSWORD?: string };

export function sourcesAccess(authorization: string | null, env: Env): Access {
  if (env.LES_SOURCES_PUBLIC === "true") return "public";
  const password = env.LES_SOURCES_PREVIEW_PASSWORD;
  if (!password || password.length < 24) return "hidden";
  if (!authorization || !authorization.startsWith("Basic ")) return "challenge";
  const token = authorization.slice(6);
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(token) || token.length > 4096) return "challenge";
  const received = Buffer.from(token, "base64").toString("utf8");
  const expected = "preview:" + password;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(received), digest(expected)) ? "preview" : "challenge";
}
