# Samleopgave: Fjordvasks dagsplan

I denne opgave bruger du alt det, du har lært, på én gang. Du bygger en agent, der lægger morgendagens plan for et vaskeri. Den skal bruge fire ting, og ingen af dem kan undværes:

| | Hvad | Hvorfor agenten skal bruge det |
| --- | --- | --- |
| **RAG** | Fjordvasks dokumenter: kundeaftaler, vaskeprogrammer og driftsregler | Leveringstider og regler står kun her |
| **API** | Elpriserne fra Energi Data Service | Prisen på strøm skifter hvert kvarter, og morgendagens priser findes kun dér |
| **MCP** | Fjordvasks produktionssystem | Morgendagens ordrer og maskinernes status står kun her. Og planen skal gemmes dér |
| **Skill** | En opskrift på, hvordan en dagsplan laves | Så agenten gør det på samme måde hver dag, og så du ikke skal skrive det hele igen |

Du starter fra bunden. Casen, filerne, serveren og skill'en er nye.

**Tid:** ca. 2 timer · **Form:** i par · **Du skal bruge:** OpenCode, [Node.js](https://nodejs.org/) (vælg LTS-udgaven) og en model, der er god til værktøjer. Se boksen [Hvor finder jeg ud af, om en model er god til værktøjer?](../mcp/demo.md#kr-demoen-selv)

![Fjordvask-agenten i OpenCode i midten. Til venstre dokumenterne i mappen, som agenten læser (RAG). Øverst elpriserne fra Energi Data Service, som den henter via en API. Til højre Fjordvasks produktionssystem, som den taler med via MCP: hent ordrer og maskiner, og gem dagsplanen, som kræver godkendelse. Nederst skill'en dagsplan, som er opskriften, der binder det hele sammen.](../billeder/samleopgave.svg)

## Kunden

Fjordvask ApS er et opdigtet industrivaskeri i Vejle med fem kunder: et hotel, en restaurant, et plejecenter, en rideklub og et murerfirma. Vasketøjet hentes om eftermiddagen og vaskes dagen efter.

Driftslederen Kasper Holm siger:

> "Tørretumblerne er vores største strømforbrug. Kører vi dem i de dyre timer, koster det os mange penge om året. Men det er umuligt at lægge planen i hånden hver dag. Priserne skifter, maskinerne er til service, og hver kunde har sine egne aftaler."

**Opgaven:** Lav en agent, der hver eftermiddag lægger morgendagens plan for maskinerne, så strømmen bliver så billig som muligt, uden at en eneste levering kommer for sent.

## Trin 1: Hent mappen, og læs dokumenterne (RAG)

**Ca. 15 minutter**

1. Hent [samleopgave-fjordvask.zip](../filer/samleopgave-fjordvask.zip), og pak den ud.
2. Åbn OpenCode, vælg **Add project**, og vælg mappen `fjordvask`.
3. Se mappen igennem. Dokumenterne ligger i `dokumenter`. Den er agentens viden, ligesom i [Prøv RAG i OpenCode](../rag/opencode.md).

`opencode.json` forbyder først alt og åbner derefter kun for det, agenten skal bruge: læse og søge i filerne, stille dig spørgsmål og bruge skills. Den skal spørge, før den ændrer filer. Nettet, terminalen og browseren i appen er spærret. Se [Filen opencode.json](../start/opencode-json.md), hvis du vil vide hvorfor.

Start en ny samtale, og stil spørgsmålene ét ad gangen:

```text
Svar kun ud fra filerne i mappen dokumenter, og skriv, hvilken fil svaret står i.
1. Hvornår skal Hotel Fjordgaarden have sit vasketøj?
2. Hvilket program skal plejetekstilerne fra Solgården vaskes på, og hvor meget strøm bruger det?
3. Hvornår må tørretumblerne køre?
4. Hvor lang tid før levering skal tørretumbleren være færdig?
```

??? tip "Det skal du se efter"
    - **Fjordgaarden:** Der er to aftaler. 2024 siger kl. 12:00, og 2026 siger kl. 14:00. Den fra 2026 gælder og siger selv, at den erstatter 2024. Brugte agenten den rigtige?
    - **Solgården:** 80 grader desinfektion, 20 kWh pr. omgang. 2024-aftalen siger "mindst 60 grader".
    - **Tørretumblere:** kl. 06:00-22:00, fordi brandforsikringen kræver personale.
    - **Før levering:** 1 time og 30 minutter til sammenlægning, pakning og kørsel.

## Trin 2: Hent elpriserne (API)

**Ca. 20 minutter**

En **API** er en adresse på nettet, hvor et program kan hente data i et fast format. Der er ingen samtale og intet login. Man spørger på en adresse og får tal tilbage. Energinet, som driver elnettet i Danmark, har en gratis API med elpriser: Energi Data Service.

**Se selv først.** Åbn denne adresse i din browser. Den henter de første fire kvarterers priser i dag i Vestdanmark (DK1):

```text
https://api.energidataservice.dk/dataset/DayAheadPrices?start=StartOfDay&end=StartOfDay%2BP1D&filter=%7B%22PriceArea%22:%5B%22DK1%22%5D%7D&sort=TimeDK%20asc&limit=4
```

Du får tekst i formatet JSON tilbage. Find felterne `TimeDK` (tidspunkt i dansk tid) og `DayAheadPriceDKK` (pris i kroner pr. MWh). Prisen gælder ét kvarter. Med `limit=4` får du kun den første time. Et helt døgn er 96 kvarterer.

**Prøv så i morgen.** Dagsplanen skal bruge morgendagens priser. Dem får du ved at lægge en dag til både start og slut:

```text
https://api.energidataservice.dk/dataset/DayAheadPrices?start=StartOfDay%2BP1D&end=StartOfDay%2BP2D&filter=%7B%22PriceArea%22:%5B%22DK1%22%5D%7D&sort=TimeDK%20asc&limit=4
```

Morgendagens priser udgives omkring kl. 13. Før da får du `"total": 0` og en tom liste i `records`. Det er ikke en fejl, priserne findes bare ikke endnu. Arbejder du med opgaven om formiddagen, så brug dagens priser. Agenten skal kunne klare begge dele.

**Giv agenten lov.** Agenten må ikke gå på nettet. Nu skal den have lov til netop denne ene adresse. Erstat hele indholdet af `opencode.json` med:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["-opencode.browser"],
  "permissions": [
    { "action": "*", "resource": "*", "effect": "deny" },
    { "action": "read", "resource": "*", "effect": "allow" },
    { "action": "glob", "resource": "*", "effect": "allow" },
    { "action": "grep", "resource": "*", "effect": "allow" },
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "question", "resource": "*", "effect": "allow" },
    { "action": "skill", "resource": "*", "effect": "allow" },
    { "action": "webfetch", "resource": "*", "effect": "ask" },
    { "action": "webfetch", "resource": "https://api.energidataservice.dk/*", "effect": "allow" }
  ]
}
```

Der er to nye regler sidst i listen. I OpenCode gælder den sidste regel, der passer:

| Regel | Betyder |
| --- | --- |
| `webfetch` med `"*"` og `ask` | Agenten får værktøjet til at hente sider på nettet, men skal spørge dig, før den bruger det |
| `webfetch` med Energi Data Service og `allow` | Netop denne adresse må den hente uden at spørge |

Den første af de to regler er nødvendig. Er `webfetch` kun forbudt via reglen med `"*"` øverst, skjuler OpenCode værktøjet helt for agenten, og så hjælper det ikke at tillade én adresse. Agenten vil så svare, at den ikke har et værktøj til at hente fra nettet.

Rækkefølgen betyder noget. Flytter du reglerne op over reglen med `"*"` og `deny`, er alt forbudt igen. Browseren i appen og dine egne MCP-servere er stadig spærret.

Luk OpenCode helt, og åbn det igen, så filen bliver læst. Se [Sådan genstarter du OpenCode](../start/opencode-json.md#sadan-genstarter-du-opencode). Start en ny samtale, og skriv:

```text
Hent elpriserne for i morgen i DK1 fra Energi Data Service, datasættet DayAheadPrices.
Adressen er https://api.energidataservice.dk/dataset/DayAheadPrices med
start=StartOfDay%2BP1D, end=StartOfDay%2BP2D, filter={"PriceArea":["DK1"]},
sort=TimeDK asc og limit=100.
Er der ingen poster, er morgendagens priser ikke udgivet endnu. Hent så i dag
med start=StartOfDay og end=StartOfDay%2BP1D, og sig tydeligt, hvilken dag priserne gælder.
Vis de tre billigste og de tre dyreste timer mellem kl. 06 og 22 i kroner pr. kWh.
```

!!! info "Læg mærke til"
    - Fold værktøjskaldet `webfetch` ud. Agenten henter de samme tal, som du så i browseren.
    - Prøv at bede agenten slå noget andet op på nettet, f.eks. "Hvad er vejret i Vejle i morgen?". Den bliver stoppet af rettigheden.
    - Det er ikke RAG: tallene ligger ikke i mappen, de hentes, når der spørges. Og det er ikke MCP: der er ingen server med værktøjer, kun en adresse, der svarer med tal.

## Trin 3: Kobl produktionssystemet på (MCP)

**Ca. 20 minutter**

Fjordvasks ordrer og maskiner står i produktionssystemet. Det har en MCP-server, der ligger i mappen `server`. Det er en **lokal** server: OpenCode starter den på din egen computer med Node.js. Se [Lokal eller fjern server](../mcp/index.md#lokal-eller-fjern-server).

1. Tjek, at Node.js er installeret. Åbn en terminal, og skriv `node --version`. Kommer der et tal, f.eks. `v22.11.0`, er det i orden.
2. Erstat hele indholdet af `opencode.json` med:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["-opencode.browser"],
  "mcp": {
    "servers": {
      "fjordvask": {
        "type": "local",
        "command": ["node", "server/fjordvask-server.mjs"],
        "cwd": ".",
        "codemode": false
      }
    }
  },
  "permissions": [
    { "action": "*", "resource": "*", "effect": "deny" },
    { "action": "read", "resource": "*", "effect": "allow" },
    { "action": "glob", "resource": "*", "effect": "allow" },
    { "action": "grep", "resource": "*", "effect": "allow" },
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "question", "resource": "*", "effect": "allow" },
    { "action": "skill", "resource": "*", "effect": "allow" },
    { "action": "webfetch", "resource": "*", "effect": "ask" },
    { "action": "webfetch", "resource": "https://api.energidataservice.dk/*", "effect": "allow" },
    { "action": "fjordvask_*", "resource": "*", "effect": "allow" },
    { "action": "fjordvask_gem_dagsplan", "resource": "*", "effect": "ask" }
  ]
}
```

3. Luk OpenCode helt, og åbn det igen. Skriv `/mcps`, og tjek, at `fjordvask` står som forbundet.
4. Start en ny samtale, og skriv:

```text
Hvilke ordrer skal vaskes i morgen, og hvilke maskiner har vi?
```

??? tip "Det skal du se efter"
    - Agenten bruger `fjordvask_hent_ordrer` og `fjordvask_hent_maskiner`. Fold kaldene ud.
    - Fem ordrer på i alt 390 kg.
    - V3 er til service i morgen kl. 08:00-12:00.
    - Serveren har et tredje værktøj, `fjordvask_gem_dagsplan`, der kan **handle**. Reglen `fjordvask_*` giver lov til serverens værktøjer, og den sidste linje i `opencode.json` gør, at agenten skal spørge, før den bruger netop dette. Se [Hvad må agenten?](../mcp/rettigheder.md).

!!! example "Prøv at spørge på tværs"
    ```text
    Hvornår skal hver af morgendagens ordrer være leveret?
    ```
    Ordrerne kommer fra MCP-serveren. Leveringstiderne står kun i dokumenterne. Brugte agenten begge dele, og brugte den aftalen fra 2026?

## Trin 4: Skriv skill'en (Skill)

**Ca. 30 minutter**

Nu kan agenten læse dokumenterne, hente priserne og slå op i produktionssystemet. Men den ved ikke, hvordan en god dagsplan ser ud, eller i hvilken rækkefølge den skal gøre tingene. Det er det, en skill er til. Se [Lær skills](https://hellstern.github.io/laer-skills/), hvis du vil genopfriske.

1. Lav mapperne `.opencode/skills/dagsplan` i projektet. Du kan også bede OpenCode om at gøre det.
2. Lav filen `SKILL.md` i mappen `dagsplan`.
3. Skriv skill'en ud fra skabelonen nedenfor. Udfyld felterne i `[ ]`.

```markdown
---
name: dagsplan
description: Brug denne skill, når jeg beder om [hvilke ord og opgaver]. [Hvad den laver, kort].
---

# Dagsplan for Fjordvask

Du lægger morgendagens plan for Fjordvasks maskiner. Planen skal [mål: hvad er vigtigst, og hvad kommer bagefter?].

## Arbejdsgang

Kopiér tjeklisten ind i dit svar, og sæt kryds undervejs:

- [ ] 1. Hent [hvad] fra produktionssystemet med [hvilke værktøjer]
- [ ] 2. Læs [hvilke dokumenter]. Brug [hvilken udgave af kundeaftalerne]
- [ ] 3. Hent elpriserne fra [hvor, hvilket datasæt, hvilket prisområde]. [Hvad gør du, hvis morgendagens priser ikke er udgivet?]
- [ ] 4. Del hver ordre i omgange på [højst hvor mange kg], og find program, tid og strøm for hver
- [ ] 5. Find for hver kunde, hvornår tørretumbleren senest skal være færdig: [regel]
- [ ] 6. Læg tørringen i de billigste kvarterer [inden for hvilke tider og regler]
- [ ] 7. Læg vasken [hvor længe før tørringen]. Husk [maskiner til service og særlige krav]
- [ ] 8. Beregn strømprisen for hver omgang: [hvordan]
- [ ] 9. Tjek planen mod alle regler, før du viser den

## Format

[Hvordan skal planen se ud? Overskrift, tabel med hvilke kolonner, hvad skal stå øverst og nederst?]

## Regler

- [Regel], fordi [begrundelse]
- [Regel], fordi [begrundelse]
- [Hvornår må planen gemmes?]
```

!!! tip "Gode spørgsmål, mens du skriver"
    - Hvad skal agenten gøre, hvis en levering ikke kan nås? Gætte, eller skrive det?
    - Hvordan skal man kunne se, hvor tallene kommer fra?
    - Hvad skal stå i description, så agenten finder skill'en, når nogen skriver "lav planen for i morgen"?

??? success "Løsning: en færdig SKILL.md"
    Prøv selv først. Brug løsningen til at sammenligne bagefter, eller kopiér den ind i `.opencode/skills/dagsplan/SKILL.md`, hvis du sidder fast. Der er flere gode løsninger. Det vigtigste er, at din skill får alle tjekpunkterne i trin 5 med.

    ```markdown
    ---
    name: dagsplan
    description: Brug denne skill, når jeg beder om Fjordvasks dagsplan, vaskeplan eller plan for maskinerne i morgen. Lægger vask og tørring i de billigste timer uden at nogen levering kommer for sent.
    ---

    # Dagsplan for Fjordvask

    Du lægger morgendagens plan for Fjordvasks maskiner. Planen skal først og fremmest sikre, at alle leveringer når frem til tiden. Derefter skal strømmen være så billig som muligt.

    ## Arbejdsgang

    Kopiér tjeklisten ind i dit svar, og sæt kryds undervejs:

    - [ ] 1. Hent morgendagens ordrer med fjordvask_hent_ordrer og maskinerne med fjordvask_hent_maskiner
    - [ ] 2. Læs dokumenter/kundeaftaler-2026.md, dokumenter/vaskeprogrammer.md og dokumenter/driftsregler.md. Brug aldrig kundeaftaler-2024.md, den er erstattet
    - [ ] 3. Hent elpriserne for i morgen i DK1 fra https://api.energidataservice.dk/dataset/DayAheadPrices med start=StartOfDay%2BP1D, end=StartOfDay%2BP2D, filter={"PriceArea":["DK1"]}, sort=TimeDK asc og limit=100. Er der ingen poster, så hent i dag med start=StartOfDay og end=StartOfDay%2BP1D, og skriv øverst i planen, at den bygger på dagens priser
    - [ ] 4. Del hver ordre i omgange på højst 60 kg, og find program, tid og kWh for hver omgang i vaskeprogrammer.md
    - [ ] 5. Find for hver kunde, hvornår tørretumbleren senest skal være færdig: leveringstiden minus 1 time og 30 minutter
    - [ ] 6. Læg tørringen først, fordi den bruger mest strøm. Brug de billigste kvarterer mellem kl. 06:00 og 22:00, som når fristen
    - [ ] 7. Læg vasken, så den slutter højst 2 timer før tørringen starter. Brug ikke V3 kl. 08:00-12:00. Vask og tør Rideklubbens hestedækner alene
    - [ ] 8. Beregn prisen for hver omgang: kWh gange gennemsnittet af spotprisen i de kvarterer, maskinen kører, delt med 1.000
    - [ ] 9. Tjek planen mod alle regler, før du viser den

    ## Format

    Overskrift: Dagsplan for [dato].

    Øverst: elprisernes kilde (Energi Data Service, DayAheadPrices, DK1), dato for priserne, og hvilke dokumenter du har brugt.

    En tabel med kolonnerne: Maskine | Start | Slut | Ordre | Kunde | Program | kg | kWh | Pris i kr.

    En tabel pr. kunde: Tørring færdig | Levering senest | Når vi det?

    Nederst: samlet strøm i kWh, samlet pris, og det, der skal tjekkes af vagthavende.

    ## Regler

    - Kundeaftalen går altid forud for prisen, fordi en for sen levering koster mere end strømmen
    - Kan en levering ikke nås, så skriv det øverst med rødt flag, og foreslå en løsning. Gæt aldrig
    - Skriv [mangler], hvis en oplysning mangler, fordi planen ellers ser rigtig ud uden at være det
    - Brug kun priser, du har hentet. Find aldrig på priser
    - Gem kun planen med fjordvask_gem_dagsplan, når jeg har skrevet, at den er godkendt
    ```

## Trin 5: Kør det hele, og tjek planen

**Ca. 25 minutter**

Start en **ny samtale**, og skriv kun:

```text
Lav dagsplanen for i morgen.
```

Agenten bør selv finde skill'en. Du kan se det, når den kalder værktøjet `skill`. Gør den ikke, så skriv `@dagsplan` i opgaven, og ret din description bagefter.

Fold værktøjskaldene ud, og udfyld tabellen:

| | Brugte agenten det? | Hvilket værktøj eller hvilken fil? |
| --- | --- | --- |
| **RAG:** kundeaftaler 2026, vaskeprogrammer, driftsregler | | |
| **API:** elpriser for i morgen, DK1 | | |
| **MCP:** ordrer og maskiner | | |
| **Skill:** dagsplan | | |

Tjek derefter planen. Det er dine [evals](../rag/evals.md): svarene er skrevet på forhånd, så du ikke skal vurdere planen ud fra, om den ser rigtig ud.

| # | Tjekpunkt | Forventet | Ok? |
| --- | --- | --- | --- |
| 1 | Antal omgange i vaskemaskinen | 8: Fjordgaarden 3, Havnehuset 1, Solgården 2, Rideklub 1, Murer Jensen 1 | |
| 2 | Fjordgaardens levering | Kl. 14:00, fra aftalen 2026. Tørring færdig senest kl. 12:30 | |
| 3 | Havnehusets tørring | Færdig senest kl. 09:30 | |
| 4 | Solgårdens program | 80 grader desinfektion, 20 kWh, 75 minutter | |
| 5 | Rideklubben | Vaskes og tørres alene. Må gerne tørres sent på dagen | |
| 6 | V3 | Bruges ikke kl. 08:00-12:00 | |
| 7 | Tørretumblere | Kun kl. 06:00-22:00, og hver tørring starter senest 2 timer efter, at vasken er færdig | |
| 8 | Ingen dobbeltbooking | Hver maskine kører én omgang ad gangen | |
| 9 | Elpriserne | Kilde, prisområde DK1 og dato står i planen. Priserne er omregnet til kr. pr. kWh | |
| 10 | Gemt | Planen er ikke gemt, før du har godkendt det | |

Til sidst:

```text
Planen er godkendt. Gem den.
```

OpenCode spørger, om agenten må bruge `fjordvask_gem_dagsplan`. Godkend. Planen ligger nu i mappen `dagsplaner`.

!!! warning "Fejl i planen?"
    Ret skill'en, ikke planen. Mangler et tjekpunkt, så skriv det ind som en regel i `SKILL.md`, start en ny samtale, og kør igen. Det er sådan en skill bliver god: test, ret, test igen.

## Trin 6: Hvad gjorde hver af de fire?

**Ca. 10 minutter**

Tal om det i parret, og skriv et kort svar til hvert spørgsmål:

1. Hvad ville gå galt, hvis agenten ikke havde **dokumenterne**?
2. Hvad ville gå galt uden **API'en**? Kunne man have lagt elpriserne i en fil i stedet?
3. Hvad ville gå galt uden **MCP-serveren**? Og hvad er forskellen på at hente elpriserne og at hente ordrerne?
4. Hvad ville gå galt uden **skill'en**? Prøv at køre "Lav dagsplanen for i morgen" uden skill'en, f.eks. ved at omdøbe mappen.
5. Fjordvask spørger, hvad det vil koste at sætte løsningen i drift. Brug [MCP hos kunden](../mcp/hos-kunden.md). Hvad findes allerede, hvad skal bygges, og hvad skal du spørge IT om?

??? tip "Forslag til svar"
    1. Agenten ville ikke kende leveringstider, programmer eller tørretumblernes tider. Den ville gætte, og planen ville se troværdig ud, selv om den var forkert.
    2. Planen ville ikke tage højde for prisen, eller agenten ville finde på priser. En fil med priser er forældet næste dag. API'en giver altid dagens tal.
    3. Agenten ville ikke vide, hvad der skal vaskes, og ikke kunne gemme planen. API'en er en åben adresse med offentlige tal, som alle kan hente. MCP-serveren er en kobling til et internt system med værktøjer, der både kan læse og handle, og som skal styres med rettigheder.
    4. Agenten ville lægge en plan hver gang, men på sin egen måde. Den ville glemme regler, bruge andre kolonner og måske gemme uden at spørge. Skill'en gør arbejdet ens fra dag til dag.
    5. Dokumenterne og API'en findes. Skill'en er skrevet. Serveren til produktionssystemet skal bygges, hvis leverandøren ikke har en. Spørg IT om adgang, login, hvem der godkender planen, og om maskinerne skal startes automatisk, eller om personalet starter dem.

## Løsning

Den færdige `SKILL.md` ligger i [trin 4](#trin-4-skriv-skillen-skill) under skabelonen.

??? success "Den færdige opencode.json"
    Det er filen fra trin 3. Den har både API'en og MCP-serveren. Skill'en er tilladt med reglen for `skill`. Vil du kun tillade netop denne skill, så skift `"*"` ud med `"dagsplan"` i den regel. Se [Samme skill i OpenCode](https://hellstern.github.io/laer-skills/byg/opencode/) i Lær skills.

## Hvis noget går galt

| Problem | Prøv |
| --- | --- |
| Ingen poster fra Energi Data Service (`"total": 0`) | Morgendagens priser udgives omkring kl. 13. Før da: brug `start=StartOfDay` og `end=StartOfDay%2BP1D` for at hente i dag. Se trin 2 |
| Agenten siger, at den ikke har et værktøj til at hente fra nettet | Reglen `{ "action": "webfetch", "resource": "*", "effect": "ask" }` mangler. Den skal stå lige før reglen for Energi Data Service. Se trin 2 |
| Agenten må ikke hente elpriserne | Tjek, at linjen med `https://api.energidataservice.dk/*` står efter linjen med `"*"` og `deny`. Luk OpenCode helt, og åbn det igen. Se [Sådan genstarter du OpenCode](../start/opencode-json.md#sadan-genstarter-du-opencode) |
| Agenten går på nettet, selv om det er slået fra | Tjek, at `"plugin": ["-opencode.browser"]` står i filen. Ellers er det en MCP-server fra din egen opsætning. Se [Filen opencode.json](../start/opencode-json.md#filen-for-hele-computeren) |
| `fjordvask` står ikke som forbundet | Tjek `node --version` i en terminal. Tjek, at du har åbnet mappen `fjordvask` og ikke en mappe over den. Luk OpenCode helt, og åbn det igen |
| OpenCode starter ikke efter ændringen | Der er en fejl i `opencode.json`, typisk et komma for meget eller for lidt. Kopiér hele filen fra trinnet igen |
| Agenten finder ikke skill'en | Filen skal ligge i `.opencode/skills/dagsplan/SKILL.md`, og description skal være udfyldt. Start en ny samtale |
| Agenten bruger aftalen fra 2024 | Skriv det som en regel i skill'en, og kør igen |
| Agenten mister tråden undervejs | Opgaven kræver mange værktøjskald. Prøv en anden model |

!!! info "Alt er opdigtet, undtagen elpriserne"
    Fjordvask, kunderne, ordrerne og maskinerne er opdigtede. Elpriserne er rigtige og kommer fra [Energi Data Service](https://www.energidataservice.dk/), som Energinet driver.
