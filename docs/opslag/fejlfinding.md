# Fejlfinding

## RAG i et Claude-projekt

| Problem | Prøv |
| --- | --- |
| Claude svarer ud fra sin egen viden og nævner ikke en kilde | Tjek, at instruktionerne er gemt i projektet. Start en ny samtale i projektet, ikke uden for det |
| Filen kan ikke uploades | `.md` og `.txt` er almindelig tekst. Prøv at omdøbe filen til `.txt` |
| Projektviden er fuld | Fjern den gamle håndbog. Den skal alligevel ikke med i en rigtig løsning |

## RAG i OpenCode

| Problem | Prøv |
| --- | --- |
| Agenten åbner ingen filer | Skriv i opgaven: "Læs filerne i mappen først." Tjek, at du har åbnet den rigtige mappe som projekt |
| Agenten vil gå på nettet | Tjek, at `opencode.json` ligger i mappen. Den slår `webfetch` og `websearch` fra |
| Agenten går på nettet, selv om det er slået fra | Fold værktøjskaldet ud. Står der `browser_`, er det appens browser: tjek, at `"plugin": ["-opencode.browser"]` står i filen. Står der `Execute` eller et andet navn, er det en MCP-server fra din egen opsætning. Se [Filen opencode.json](../start/opencode-json.md#filen-for-hele-computeren) |
| Agenten siger, at den ikke kan komme på nettet, men der åbner en fane i panelet | Det er appens browser. Tilføj `"plugin": ["-opencode.browser"]` efter `$schema`, og genstart OpenCode helt |
| En rettelse i `opencode.json` virker ikke | OpenCode læser kun filen ved start. Se [Sådan genstarter du OpenCode](../start/opencode-json.md#sadan-genstarter-du-opencode) |
| Svarene svinger meget | Prøv en anden gratis model. Se [Modeller og dine data](https://hellstern.github.io/laer-opencode/start/modeller-og-data/) |

## MCP i OpenCode

| Problem | Prøv |
| --- | --- |
| `mslearn` står ikke i listen under `/mcps` | Tjek, at `opencode.json` ligger i den mappe, du har åbnet som projekt. Luk OpenCode, og åbn det igen |
| `mslearn` står som ikke forbundet | Tjek din internetforbindelse. Et firmanetværk kan blokere forbindelsen, så prøv dit eget net |
| `mslearn` beder om login | Tjek, at `"oauth": false` står i filen |
| Agenten bruger ikke serveren | Skriv i opgaven: "Brug mslearn til at finde svaret." Nogle gratis modeller er dårlige til at bruge værktøjer, så prøv en anden |
| Filen virker ikke efter en rettelse | Et komma for meget eller for lidt ødelægger filen. Se [Filen opencode.json](../start/opencode-json.md), eller pak zip-filen ud igen |
| Notesblok har gemt filen som `opencode.json.txt` | Vælg **Alle filer** under filtype, når du gemmer, og tjek filnavnet |

## Demoen med Havegrej

Se [Hvis noget går galt](../mcp/demo.md#hvis-noget-gar-galt) på siden med demoen.

## Samleopgaven

Se [Hvis noget går galt](../samleopgave/index.md#hvis-noget-gar-galt) i samleopgaven.

## Når intet virker

Pak zip-filen ud igen i en ny mappe, og start forfra. Se også [Fejlfinding](https://hellstern.github.io/laer-opencode/opslag/fejlfinding/) i Lær OpenCode.
