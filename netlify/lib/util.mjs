import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
export const db = () => getStore({ name: "course", consistency: "strong" });
export const json = (o, s = 200, h = {}) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", ...h } });
export const same = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
export const cookie = (req, name) =>
  (req.headers.get("cookie") || "").match(new RegExp("(?:^|; )" + name + "=([^;]+)"))?.[1];
