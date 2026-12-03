// Fjordvasks produktionssystem som MCP-server, til samleopgaven i Lær RAG og MCP.
//
// OpenCode starter serveren og taler med den via stdin og stdout.
// Ingen pakker skal installeres. Det kræver kun Node.js 18 eller nyere.
// Alt er opdigtet.

import { writeFileSync, mkdirSync } from "node:fs";
import { createInterface } from "node:readline";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const mappe = dirname(dirname(fileURLToPath(import.meta.url))); // projektmappen fjordvask
const log = (...t) => process.stderr.write(t.join(" ") + "\n");

// ---------- Datoer: ordrerne gælder altid i dag og i morgen ----------

function dagen(navn) {
  const d = new Date();
  if (navn === "i morgen") d.setDate(d.getDate() + 1);
  return d;
}
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const lang = (d) => d.toLocaleDateString("da-DK", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// ---------- Data ----------

// Ordrer hentet hos kunderne i dag. De vaskes i morgen.
const ordrerTilIMorgen = [
  { ordrenr: "FV-4101", kunde: "Hotel Fjordgaarden", varer: "Sengelinned og håndklæder", kg: 150 },
  { ordrenr: "FV-4102", kunde: "Restaurant Havnehuset", varer: "Duge og servietter", kg: 55 },
  { ordrenr: "FV-4103", kunde: "Plejecentret Solgården", varer: "Plejetekstiler", kg: 100 },
  { ordrenr: "FV-4104", kunde: "Vejle Rideklub", varer: "Hestedækner", kg: 40 },
  { ordrenr: "FV-4105", kunde: "Murer Jensen ApS", varer: "Arbejdstøj", kg: 45 },
];

// Ordrer, der blev vasket i dag (bruges kun, hvis nogen spørger til i dag)
const ordrerTilIDag = [
  { ordrenr: "FV-4096", kunde: "Hotel Fjordgaarden", varer: "Sengelinned og håndklæder", kg: 120, status: "Leveret" },
  { ordrenr: "FV-4097", kunde: "Restaurant Havnehuset", varer: "Duge og servietter", kg: 50, status: "Leveret" },
  { ordrenr: "FV-4098", kunde: "Plejecentret Solgården", varer: "Plejetekstiler", kg: 90, status: "Leveret" },
];

const maskiner = [
  { id: "V1", type: "Vaskemaskine", kapacitet_kg: 60, status: "Klar" },
  { id: "V2", type: "Vaskemaskine", kapacitet_kg: 60, status: "Klar" },
  { id: "V3", type: "Vaskemaskine", kapacitet_kg: 60, status: "Service i morgen kl. 08:00-12:00. Kan ikke bruges i det tidsrum" },
  { id: "T1", type: "Tørretumbler", kapacitet_kg: 60, status: "Klar" },
  { id: "T2", type: "Tørretumbler", kapacitet_kg: 60, status: "Klar" },
];

// ---------- MCP-værktøjerne ----------

const dagSchema = { type: "string", enum: ["i dag", "i morgen"], description: "Hvilken dag. Standard er i morgen" };

const vaerktoejer = [
  {
    name: "hent_ordrer",
    title: "Hent ordrer",
    description:
      "Henter de ordrer, der skal vaskes en bestemt dag, fra Fjordvasks produktionssystem: ordrenummer, kunde, varer og vægt i kg. Systemet kender ikke kundeaftalerne, leveringstider eller vaskeprogrammer. De står i dokumenterne.",
    inputSchema: { type: "object", properties: { dag: dagSchema }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "hent_maskiner",
    title: "Hent maskiner",
    description: "Henter vaskeriets maskiner og deres status for i morgen: vaskemaskiner og tørretumblere, kapacitet i kg og eventuel service.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "gem_dagsplan",
    title: "Gem dagsplanen",
    description:
      "Gemmer dagsplanen i produktionssystemet, så personalet kan se den og maskinerne kan sættes til at starte. Må kun bruges, når brugeren har godkendt planen.",
    inputSchema: {
      type: "object",
      properties: {
        dag: dagSchema,
        plan: { type: "string", description: "Hele dagsplanen som tekst i markdown" },
      },
      required: ["plan"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
];

function koer(navn, a = {}) {
  const dagNavn = a.dag === "i dag" ? "i dag" : "i morgen";
  const d = dagen(dagNavn);
  if (navn === "hent_ordrer") {
    const ordrer = dagNavn === "i dag" ? ordrerTilIDag : ordrerTilIMorgen;
    return { dag: dagNavn, dato: lang(d), antal: ordrer.length, samlet_kg: ordrer.reduce((s, o) => s + o.kg, 0), ordrer };
  }
  if (navn === "hent_maskiner") {
    return { gaelder: `i morgen, ${lang(dagen("i morgen"))}`, maskiner };
  }
  if (navn === "gem_dagsplan") {
    if (!a.plan || String(a.plan).trim().length < 20) throw new Error("Planen er tom eller for kort");
    const ud = join(mappe, "dagsplaner");
    mkdirSync(ud, { recursive: true });
    const fil = join(ud, `dagsplan-${iso(d)}.md`);
    writeFileSync(fil, String(a.plan).trim() + "\n");
    return { resultat: `Dagsplanen for ${lang(d)} er gemt i produktionssystemet`, fil: `dagsplaner/dagsplan-${iso(d)}.md` };
  }
  throw new Error(`Ukendt værktøj: ${navn}`);
}

// ---------- MCP over stdio. Forstår både protokol 2026-07-28 og den ældre opstart ----------

const SERVER_INFO = { name: "fjordvask-produktion", title: "Fjordvasks produktionssystem (opdigtet)", version: "1.0.0" };
const INSTRUKTIONER =
  "Fjordvasks produktionssystem. hent_ordrer og hent_maskiner læser. gem_dagsplan gemmer en plan og må kun bruges, når brugeren har godkendt den. Kundeaftaler, vaskeprogrammer og driftsregler står ikke her, men i dokumenterne i projektmappen.";
const NY_VERSION = "2026-07-28";
const send = (b) => process.stdout.write(JSON.stringify(b) + "\n");

function haandter(b) {
  const { id, method, params = {} } = b;
  const ny = params?._meta?.["io.modelcontextprotocol/protocolVersion"] === NY_VERSION;
  const svar = (result) => id !== undefined && send({ jsonrpc: "2.0", id, result: ny ? { resultType: "complete", ...result } : result });
  const fejl = (code, message) => id !== undefined && send({ jsonrpc: "2.0", id, error: { code, message } });

  if (method === "server/discover") {
    return svar({ supportedVersions: [NY_VERSION], capabilities: { tools: {} }, instructions: INSTRUKTIONER, _meta: { "io.modelcontextprotocol/serverInfo": SERVER_INFO } });
  }
  if (method === "initialize") {
    return svar({ protocolVersion: params.protocolVersion || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: SERVER_INFO, instructions: INSTRUKTIONER });
  }
  if (method === "ping") return svar({});
  if (method === "tools/list") return svar({ tools: vaerktoejer });
  if (method === "tools/call") {
    try {
      const r = koer(params.name, params.arguments);
      log(`værktøj: ${params.name}`);
      return svar({ content: [{ type: "text", text: JSON.stringify(r, null, 2) }] });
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
