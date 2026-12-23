import crypto from "node:crypto";
import page from "../../content/course.mjs";
import { db, cookie } from "../lib/util.mjs";
const go = (loc, h = new Headers()) => { h.set("location", loc); return new Response(null, { status: 302, headers: h }); };
const html = (b, s = 200) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><body style="font:18px/1.6 system-ui;max-width:560px;margin:40px auto;padding:20px">${b}</body>`, { status: s, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
const used = () => html("<h2>Ye link pehle hi use ho chuka hai</h2><p>Ye link zyada se zyada 2 browser par chalta hai. Naya link chahiye to Telegram par maango.</p>", 403);
const ck = (k, dv) => { const h = new Headers(); const c = "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=31536000"; h.append("set-cookie", "ck=" + k + c); h.append("set-cookie", "dv=" + dv + c); return h; };
export default async (req) => {
  const u = new URL(req.url);
  let k = u.searchParams.get("k");
  if (req.method === "POST") k = String((await req.formData().catch(() => new FormData())).get("k") || "");
  const fromLink = !!k;
  k = k || cookie(req, "ck");
  const rec = k && (await db().get("k-" + k, { type: "json" }));
  if (!rec || rec.revoked) return go("/?access=1");
  const dv = cookie(req, "dv");
  const mine = dv && rec.devices.includes(dv);
  if (fromLink && !mine) {
    if (mine) return go("/course", ck(k, dv));
    if (rec.devices.length >= 1) return used();
    if (req.method !== "POST")
      return html(`<h2>Course kholo</h2><p><b>Pehle dhyan do:</b> agar ye page WhatsApp, Telegram ya Instagram ke andar khula hai, to abhi button mat dabao. Menu se "Open in Chrome" ya "Open in Safari" chuno. Private/Incognito mode use mat karo.</p><p>Ye link sirf 2 browser par chalega. Jis phone ya computer par padhna hai, usi par neeche ka button dabao.</p><form method="post" action="/course"><input type="hidden" name="k" value="${k.replace(/[^\w-]/g, "")}"><button style="font:inherit;padding:14px;width:100%;background:#c4161c;color:#fff;border:0;border-radius:8px">Haan, is device par kholo</button></form>`);
    const nd = crypto.randomBytes(12).toString("base64url");
    rec.devices.push(nd);
    await db().setJSON("k-" + k, rec);
    return go("/course", ck(k, nd));
  }
  if (!mine) return used();
  const name = rec.name.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="170"><text x="10" y="100" font-size="17" fill="#888" transform="rotate(-20 10 100)">${name}</text></svg>`;
  const mark = `<div style="position:fixed;inset:0;z-index:99;pointer-events:none;opacity:.16;background:url('data:image/svg+xml,${encodeURIComponent(svg)}')"></div>`;
  return new Response(page.replace("</body>", mark + "</body>"), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
};
export const config = { path: "/course" };
