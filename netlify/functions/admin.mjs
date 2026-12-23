import crypto from "node:crypto";
import { db, json, same } from "../lib/util.mjs";
export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const b = await req.json().catch(() => ({}));
  if (!process.env.ADMIN_PASSWORD || !same(b.password || "", process.env.ADMIN_PASSWORD))
    return json({ error: "Password galat" }, 401);
  const idx = (await db().get("idx", { type: "json" })) || [];
  const link = (id) => new URL("/course?k=" + id, req.url).href;
  if (b.action === "create") {
    const name = String(b.name || "").trim().slice(0, 60);
    if (!name) return json({ error: "Student ka naam likho" }, 400);
    const id = crypto.randomBytes(18).toString("base64url");
    await db().setJSON("k-" + id, { name, created: Date.now(), revoked: false, devices: [] });
    idx.push({ id, name, created: Date.now(), revoked: false });
    await db().setJSON("idx", idx);
    return json({ link: link(id) });
  }
  if (b.action === "revoke") {
    const r = await db().get("k-" + b.id, { type: "json" });
    if (r) { r.revoked = true; await db().setJSON("k-" + b.id, r); }
    const i = idx.find((x) => x.id === b.id);
    if (i) { i.revoked = true; await db().setJSON("idx", idx); }
    return json({ ok: true });
  }
  if (b.action === "reset") {
    const r = await db().get("k-" + b.id, { type: "json" });
    if (r) { r.devices = []; await db().setJSON("k-" + b.id, r); }
    return json({ ok: true });
  }
  return json({ list: idx.map((x) => ({ ...x, link: link(x.id) })) });
};
export const config = { path: "/api/admin" };
