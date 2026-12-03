# Kobl en MCP-server på OpenCode

Du kobler Microsoft Learn MCP-serveren på OpenCode og ser forskellen på et svar med og uden den. Serveren søger i Microsofts officielle dokumentation. Den er gratis og kræver ikke login.

**Tid:** ca. 30 minutter · **Du skal bruge:** OpenCode. Har du ikke det, så se [Installér OpenCode](https://hellstern.github.io/laer-opencode/start/installer/) i Lær OpenCode.

![Du stiller et spørgsmål i OpenCode. Modellen vælger selv værktøjer, og rettighederne i opencode.json bestemmer, hvad den må: søge via mslearn må den gerne, rette filer skal den spørge om, og egen websøgning og terminal må den ikke. OpenCode har én klient til MCP-serveren Microsoft Learn, der ligger på nettet og ikke kræver login. Den har tre værktøjer, der alle kun læser: docs_search, code_sample_search og docs_fetch. De slår op i dokumentationen på learn.microsoft.com, og svaret kommer med et link til kilden. OpenCodes egen websøgning er slået fra, så svaret kun kan komme fra mslearn.](../billeder/mcp-mslearn.svg)

## Trin 1: Hent mappen

Hent [mcp-eksempel.zip](../filer/mcp-eksempel.zip), og pak den ud, f.eks. i din Dokumenter-mappe. Den indeholder én fil, der betyder noget: `opencode.json`.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "mslearn": {
        "type": "remote",
        "url": "https://learn.microsoft.com/api/mcp",
        "oauth": false,
        "codemode": false
      }
    }
  },
  "permissions": [
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "*", "effect": "deny" },
    { "action": "webfetch", "resource": "*", "effect": "deny" },
    { "action": "websearch", "resource": "*", "effect": "deny" }
  ]
}
```

| Linje | Betyder |
| --- | --- |
| `"mslearn"` | Det navn, du giver serveren. Det bruges i værktøjernes navne |
| `"type": "remote"` | Serveren ligger på nettet, ikke på din computer |
| `"url"` | Adressen på serveren |
| `"oauth": false` | Serveren kræver ikke login |
| `"codemode": false` | Værktøjerne vises hver for sig, så du kan se, hvilket agenten bruger |
| `permissions` | Agenten må ikke selv gå på nettet. Den kan kun bruge MCP-serveren |

Er du ny i filen, så læs [Filen opencode.json](../start/opencode-json.md) først.

`webfetch` og `websearch` er slået fra med vilje. Så ved du, at det, agenten finder, kommer fra MCP-serveren og ikke fra en almindelig websøgning.

## Trin 2: Åbn mappen, og tjek forbindelsen

1. Åbn OpenCode, vælg **Add project**, og vælg mappen `mcp-eksempel`.
2. Vælg en gratis model.
3. Skriv `/mcps` i tekstfeltet, og tryk Enter. Du ser en liste over MCP-servere.
4. Tjek, at `mslearn` står som forbundet.

Står den ikke som forbundet, så se [Fejlfinding](../opslag/fejlfinding.md).

## Trin 3: Spørg

Start en ny samtale, og skriv:

```text
Hvordan deler jeg min kalender i Outlook med en kollega, så hun kan se mine aftaler, men ikke ændre dem?
Brug mslearn til at finde svaret i Microsofts dokumentation, og skriv linket til den side, svaret bygger på.
```

Fold værktøjskaldene ud. Du skal kunne se et kald med et navn, der begynder med `mslearn_`, f.eks. `mslearn_microsoft_docs_search`.

## Trin 4: Sammenlign med og uden

Lav nu det samme uden serveren. Åbn `opencode.json` i Notesblok eller TextEdit, og tilføj linjen `"disabled": true` under `"codemode": false`. Husk kommaet efter `false`:

```json
        "codemode": false,
        "disabled": true
```

Gem filen, luk OpenCode, og åbn det igen. Stil det samme spørgsmål i en ny samtale.

| | Med MCP | Uden MCP |
| --- | --- | --- |
| Brugte agenten et værktøj? | | |
| Kom der et link til en kilde? | | |
| Hvor sikker er du på, at svaret er rigtigt? | | |

Fjern linjen `"disabled": true` igen bagefter, og gem.

!!! abstract "Det har du lige set"
    Uden MCP svarer modellen ud fra det, den har lært, og det kan være forældet. Med MCP slår den op i en kilde, der opdateres løbende, og den kan vise, hvor svaret står. Det er den samme idé som RAG, men kilden er et system, der spørges, når spørgsmålet kommer.

!!! example "Prøv selv"
    Stil to spørgsmål mere, du selv har brug for svar på, om Excel, Teams eller Word. Brugte agenten serveren begge gange?

Næste side: [Hvad må agenten?](rettigheder.md).
