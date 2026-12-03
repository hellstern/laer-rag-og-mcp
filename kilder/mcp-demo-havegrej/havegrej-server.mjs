// Havegrejs ordresystem som MCP-server, til demoen i Lær RAG og MCP.
//
// Filen gør to ting:
//  1. Den er en MCP-server, som OpenCode starter. Den taler med OpenCode via stdin og stdout.
//  2. Den starter FynFragts opdigtede hjemmeside med track and trace på http://localhost:8765,
//     så demoen kun kræver, at OpenCode startes.
//
// Ingen pakker skal installeres. Det kræver kun Node.js 18 eller nyere.
// Alt er opdigtet. Der sendes ingen mails, og der hentes intet fra nettet.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { createInterface } from "node:readline";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const mappe = dirname(fileURLToPath(import.meta.url));
const ordrer = JSON.parse(readFileSync(join(mappe, "data", "ordrer.json"), "utf8"));
const fragt = JSON.parse(readFileSync(join(mappe, "data", "fragt.json"), "utf8"));
const PORT = Number(process.env.FRAGT_PORT || 8765);

const log = (...t) => process.stderr.write(t.join(" ") + "\n");

// ---------- Datoer: data gemmer "dage siden", så demoen passer hver dag ----------

function dato(dageSiden) {
  if (dageSiden === null || dageSiden === undefined) return null;
  const d = new Date();
  d.setDate(d.getDate() - dageSiden);
  return d.toLocaleDateString("da-DK", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
const iDag = () => dato(0);

function visOrdre(o, kort = false) {
  const basis = {
    ordrenr: o.ordrenr,
    bestilt: dato(o.bestilt_dage_siden),
    status: o.status,
    afsendt: dato(o.afsendt_dage_siden),
    dage_siden_afsendt: o.afsendt_dage_siden,
    fragtfirma: o.trackingnr ? o.fragtfirma : null,
    trackingnr: o.trackingnr,
    kunde: o.kunde.navn,
  };
  if (kort) return basis;
  return { ...basis, kunde: o.kunde, varer: o.varer, beloeb_kr: o.beloeb, noter: o.noter || null };
}

// ---------- MCP-værktøjerne ----------

const vaerktoejer = [
  {
    name: "find_ordrer",
    title: "Find ordrer",
    description:
      "Søger i Havegrejs ordresystem. Kan filtrere på status (Modtaget, Pakket, Afsendt, Leveret, Annulleret), på hvor mange dage siden ordren blev afsendt, og på kundens navn. Ordresystemet kender kun Havegrejs egen status. Hvor pakken er lige nu, og hvorfor den evt. er forsinket, står kun hos fragtfirmaet FynFragt.",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["Modtaget", "Pakket", "Afsendt", "Leveret", "Annulleret"], description: "Kun ordrer med denne status" },
        afsendt_for_mindst_dage: { type: "integer", minimum: 0, description: "Kun ordrer, der blev afsendt for mindst så mange dage siden" },
        kunde: { type: "string", description: "Hele eller en del af kundens navn" },
        max: { type: "integer", minimum: 1, maximum: 50, description: "Højst så mange ordrer. Standard er 20" },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "hent_ordre",
    title: "Hent én ordre",
    description: "Henter alle oplysninger om én ordre: kunde, mail, adresse, varer, beløb, trackingnummer og noter.",
    inputSchema: {
      type: "object",
      properties: { ordrenr: { type: "string", description: "Ordrenummer, f.eks. HG-2026-120336" } },
      required: ["ordrenr"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "send_kundemail",
    title: "Send mail til kunden",
    description:
      "Sender en mail fra kundeservice til kunden på en ordre. Mailen sendes til den mailadresse, der står på ordren. (I demoen lægges mailen i mappen udbakke i stedet for at blive sendt.)",
    inputSchema: {
      type: "object",
      properties: {
        ordrenr: { type: "string", description: "Ordrenummer" },
        emne: { type: "string", description: "Mailens emne" },
        tekst: { type: "string", description: "Mailens tekst" },
      },
      required: ["ordrenr", "emne", "tekst"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
];

function koer(navn, a = {}) {
  if (navn === "find_ordrer") {
    let r = ordrer;
    if (a.status) r = r.filter((o) => o.status.toLowerCase() === String(a.status).toLowerCase());
    if (Number.isInteger(a.afsendt_for_mindst_dage)) r = r.filter((o) => o.afsendt_dage_siden !== null && o.afsendt_dage_siden >= a.afsendt_for_mindst_dage);
    if (a.kunde) r = r.filter((o) => o.kunde.navn.toLowerCase().includes(String(a.kunde).toLowerCase()));
    const max = Math.min(Math.max(Number(a.max) || 20, 1), 50);
    return { i_dag: iDag(), antal_fundet: r.length, viser: Math.min(r.length, max), ordrer: r.slice(0, max).map((o) => visOrdre(o, true)) };
  }
  if (navn === "hent_ordre") {
    const o = ordrer.find((x) => x.ordrenr.toLowerCase() === String(a.ordrenr || "").trim().toLowerCase());
    if (!o) throw new Error(`Ordren ${a.ordrenr} findes ikke`);
    return { i_dag: iDag(), ...visOrdre(o) };
  }
  if (navn === "send_kundemail") {
    const o = ordrer.find((x) => x.ordrenr.toLowerCase() === String(a.ordrenr || "").trim().toLowerCase());
    if (!o) throw new Error(`Ordren ${a.ordrenr} findes ikke`);
    if (!a.emne || !a.tekst) throw new Error("Mailen skal have både emne og tekst");
    const udbakke = join(mappe, "udbakke");
    mkdirSync(udbakke, { recursive: true });
    const fil = join(udbakke, `${o.ordrenr}.txt`);
    writeFileSync(fil, `Til: ${o.kunde.navn} <${o.kunde.email}>\nFra: Havegrej.dk kundeservice <kundeservice@eksempel.dk>\nEmne: ${a.emne}\n\n${a.tekst}\n`);
    return { resultat: `Mailen til ${o.kunde.email} er lagt i udbakken (demo, den er ikke sendt)`, fil: `udbakke/${o.ordrenr}.txt` };
  }
  throw new Error(`Ukendt værktøj: ${navn}`);
}

// ---------- MCP over stdio: én JSON-besked pr. linje ----------

const send = (besked) => process.stdout.write(JSON.stringify(besked) + "\n");

const SERVER_INFO = { name: "havegrej-ordresystem", title: "Havegrejs ordresystem (demo)", version: "1.1.0" };
const INSTRUKTIONER =
  "Havegrejs ordresystem. Brug find_ordrer og hent_ordre til at slå op. Ordresystemet kender ikke pakkens aktuelle placering. Den står hos FynFragt på http://localhost:" +
  PORT +
  ". send_kundemail sender en mail til kunden og må kun bruges, når brugeren har bedt om det.";

// Serveren forstår både den nye protokol (2026-07-28), hvor hver besked bærer version og
// oplysninger i _meta og programmet spørger med server/discover, og den ældre opstart med initialize.
const NY_VERSION = "2026-07-28";

function haandter(b) {
  const { id, method, params = {} } = b;
  const ny = params?._meta?.["io.modelcontextprotocol/protocolVersion"] === NY_VERSION;
  const svar = (result) => id !== undefined && send({ jsonrpc: "2.0", id, result: ny ? { resultType: "complete", ...result } : result });
  const fejl = (code, message) => id !== undefined && send({ jsonrpc: "2.0", id, error: { code, message } });

  if (method === "server/discover") {
    return svar({
      supportedVersions: [NY_VERSION],
      capabilities: { tools: {} },
      instructions: INSTRUKTIONER,
      _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO },
    });
  }
  if (method === "initialize") {
    return svar({
      protocolVersion: params.protocolVersion || "2025-06-18",
      capabilities: { tools: { listChanged: false } },
      serverInfo: SERVER_INFO,
      instructions: INSTRUKTIONER,
    });
  }
  if (method === "ping") return svar({});
  if (method === "tools/list") return svar({ tools: vaerktoejer });
  if (method === "tools/call") {
    try {
      const resultat = koer(params.name, params.arguments);
      log(`værktøj: ${params.name}`);
      return svar({ content: [{ type: "text", text: JSON.stringify(resultat, null, 2) }] });
    } catch (e) {
      return svar({ content: [{ type: "text", text: e.message }], isError: true });
    }
  }
  if (method?.startsWith("notifications/")) return;
  return fejl(-32601, `Metoden findes ikke: ${method}`);
}

createInterface({ input: process.stdin }).on("line", (linje) => {
  if (!linje.trim()) return;
  let b;
  try {
    b = JSON.parse(linje);
  } catch {
    return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Kunne ikke læse beskeden" } });
  }
  for (const enkelt of Array.isArray(b) ? b : [b]) haandter(enkelt);
});
process.stdin.on("end", () => process.exit(0));

// ---------- FynFragts hjemmeside på http://localhost:8765 ----------

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function side(indhold, titel = "Spor din pakke") {
  return `<!DOCTYPE html>
<html lang="da"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titel)} | FynFragt</title>
<style>
  *{box-sizing:border-box} body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f3f6f2;color:#1d2a1f}
  header{background:#1f6b3a;color:#fff;padding:18px 32px;display:flex;align-items:center;gap:14px}
  header .logo{font-weight:800;font-size:26px;letter-spacing:-.5px} header .logo span{color:#ffd43b}
  header nav{margin-left:auto;font-size:15px;opacity:.85}
  main{max-width:760px;margin:40px auto;padding:0 24px}
  h1{font-size:30px;margin:0 0 6px} p.under{margin:0 0 24px;color:#4a5a4d}
  form{display:flex;gap:10px;background:#fff;padding:18px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
  label{position:absolute;left:-9999px}
  input{flex:1;font-size:20px;padding:12px 14px;border:2px solid #c9d6cb;border-radius:8px}
  button{font-size:18px;font-weight:700;padding:12px 22px;border:0;border-radius:8px;background:#1f6b3a;color:#fff;cursor:pointer}
  .kort{background:#fff;margin-top:24px;padding:24px;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
  .status{display:inline-block;font-weight:800;font-size:20px;padding:6px 14px;border-radius:999px;background:#e8f3ea;color:#1f6b3a}
  .status.problem{background:#fff1e0;color:#a14d00}
  ol{list-style:none;padding:0;margin:20px 0 0;border-left:3px solid #c9d6cb}
  li{position:relative;padding:0 0 18px 22px} li::before{content:"";position:absolute;left:-8px;top:4px;width:13px;height:13px;border-radius:50%;background:#c9d6cb}
  li:first-child::before{background:#1f6b3a} li .tid{font-size:14px;color:#5d6d60} li .tekst{font-size:17px}
  .besked{background:#f7f7e8;border-left:4px solid #c9b400;padding:10px 14px;margin:8px 0 4px;font-size:15px}
  .fejl{color:#a11d1d;font-weight:700}
  footer{text-align:center;color:#7b897d;font-size:13px;margin:40px 0}
</style></head>
<body><header><div class="logo">Fyn<span>Fragt</span></div><nav>Privat · Erhverv · Pakkeshops · Kundeservice</nav></header>
<main>${indhold}</main>
<footer>FynFragt er et opdigtet fragtfirma til en undervisningsdemo. Alle data er opdigtede.</footer></body></html>`;
}

const formular = (nr = "") => `<h1>Spor din pakke</h1><p class="under">Skriv trackingnummeret fra din ordrebekræftelse, f.eks. FF12345678DK.</p>
<form action="/spor" method="get"><label for="trackingnr">Trackingnummer</label>
<input id="trackingnr" name="nr" placeholder="Trackingnummer" value="${esc(nr)}" autocomplete="off"><button type="submit">Spor pakke</button></form>`;

function sporside(nr) {
  const f = fragt[nr.trim().toUpperCase()];
  if (!f) return side(formular(nr) + `<div class="kort"><p class="fejl">Vi kan ikke finde en pakke med trackingnummer ${esc(nr)}.</p></div>`);
  const problem = !["Leveret", "Undervejs"].includes(f.status);
  const linjer = f.haendelser.map((h) => `<li><div class="tid">${esc(dato(h.dage_siden))} kl. ${esc(h.tid)}</div><div class="tekst">${esc(h.tekst)}</div></li>`).join("");
  return side(
    formular(nr) +
      `<div class="kort"><div>Pakke <strong>${esc(f.trackingnr)}</strong> fra ${esc(f.afsender)} til postnr. ${esc(f.postnr)}</div>
<p>Status: <span class="status${problem ? " problem" : ""}">${esc(f.status)}</span></p>${f.besked ? `<div class="besked"><strong>Besked fra chaufføren:</strong> ${esc(f.besked)}</div>` : ""}<ol>${linjer}</ol></div>`,
    `Pakke ${f.trackingnr}`
  );
}

const web = createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  let html;
  if (url.pathname === "/") html = side(formular());
  else if (url.pathname === "/spor") html = sporside(url.searchParams.get("nr") || "");
  else {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    return res.end("Siden findes ikke");
  }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(html);
});
web.on("error", (e) => log(e.code === "EADDRINUSE" ? `FynFragt kører allerede på port ${PORT}` : `FynFragt kunne ikke starte: ${e.message}`));
web.listen(PORT, "127.0.0.1", () => log(`FynFragt kører på http://localhost:${PORT}`));
web.unref();
