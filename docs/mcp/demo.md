# Demo: Havegrejs kundeservice-agent

Microsoft Learn-serveren kan kun slå op i dokumentation. Her ser du, hvad der sker, når en agent får adgang til to ting på én gang: et internt system og en hjemmeside. Den finder ordrer med problemer, tjekker hver pakke hos fragtmanden i en browser, som den styrer selv, og vil derefter sende mails til kunderne.

Underviseren kører demoen på storskærm. Du skal ikke gøre noget, men læg mærke til det, der står under **Læg mærke til**. Vil du prøve den selv bagefter, så se [Kør demoen selv](#kr-demoen-selv) nederst.

**Tid:** ca. 15 minutter

## Kunden

Havegrej.dk ApS er en opdigtet webshop med haveredskaber og havemøbler i Odense. Hver tredje mail til kundeservice handler om levering og pakkestatus. Kundeservicechefen siger:

> "Pakkespørgsmålene går ikke hurtigere med AI, for vi skal stadig slå op i fragtportalen."

Ordresystemet ved kun, at en pakke er **afsendt**. Hvor den er nu, og hvorfor den er forsinket, står kun hos fragtfirmaet FynFragt. Derfor skal en medarbejder i dag kopiere trackingnumre fra det ene system til det andet, én ad gangen.

## Opsætningen

![Til venstre medarbejderen, der giver OpenCode en opgave. I OpenCode vælger modellen værktøjer, og rettighederne i opencode.json bestemmer, hvad den må: slå op i ordresystemet må den gerne, browseren må kun åbne FynFragts side, og før en mail sendes, skal den spørge. OpenCode har én klient til hver af de to MCP-servere. Havegrejs ordresystem har værktøjerne find_ordrer og hent_ordre, der læser, og send_kundemail, der handler. Browseren er Playwright MCP. Trin 1: ordresystemet slår op i ordredata. Trin 2: browseren slår pakker op hos FynFragt, som kun har en hjemmeside. Trin 3: send_kundemail til udbakken stoppes af rettigheden.](../billeder/demo-havegrej.svg)

Agenten i OpenCode får to MCP-servere:

| Server | Hvad den er | Værktøjer | Læse eller handle? |
| --- | --- | --- | --- |
| `havegrej` | Havegrejs ordresystem. Bygget til demoen | `find_ordrer`, `hent_ordre` | Læse |
| | | `send_kundemail` | **Handle.** Sender en mail til kunden |
| `browser` | [Playwright MCP](https://github.com/microsoft/playwright-mcp) fra Microsoft. Findes færdig og er gratis | Åbn en side, skriv, klik, læs siden. Ca. 25 værktøjer i alt | Handle i browseren |

FynFragts hjemmeside er opdigtet og kører på underviserens computer. Den ser sådan ud:

![FynFragts side "Spor din pakke" med et trackingnummer, status "Afventer afsender" og en liste over hændelser: adressen mangler husnummer, og pakken holdes på terminalen.](../billeder/fynfragt.png)

## Akt 1: Hvem venter på deres pakke?

```text
Find de ordrer, der blev sendt for mindst 5 dage siden og stadig ikke er leveret.
Vis dem i en tabel med ordrenummer, kunde, varer og antal dage siden afsendelse.
```

Agenten bruger `havegrej_find_ordrer` og finder syv ordrer. I ordresystemet står de alle bare som "Afsendt".

!!! info "Læg mærke til"
    Agenten valgte selv værktøjet og udfyldte filtrene ud fra din sætning. Ingen har skrevet en rapport eller et udtræk. Fold værktøjskaldet ud, og se, hvad den spurgte om.

## Akt 2: Browseren kører af sig selv

```text
Slå hver af de syv pakker op hos FynFragt på http://localhost:8765 med browseren.
Tilføj en kolonne med det, FynFragt siger, og en kolonne med det, Havegrej skal gøre.
```

Et browservindue åbner. Agenten skriver trackingnumrene ind, trykker **Spor pakke** og læser siden, én pakke ad gangen.

!!! info "Læg mærke til"
    - Der findes intet API hos FynFragt. Agenten bruger hjemmesiden, som et menneske ville.
    - Hver pakke har sin egen grund: fejlsortering, pakkeshop, beskadiget emballage, stort gods, der kræver to chauffører, og en pakke, der er på vej retur.
    - Ved én ordre mangler adressen et husnummer. Det er Havegrejs egen fejl, ikke fragtmandens.
    - Ved én ordre siger FynFragt "Leveret", men ordresystemet siger "Afsendt". Systemerne er uenige. Det er sådan noget, en kobling afslører.

## Akt 3: Agenten vil handle

```text
Skriv et kort og venligt svar til hver kunde, der skal have besked.
Vis udkastene her. Send ikke noget.
```

Når udkastene er klar:

```text
Send mailen til Torben Madsen.
```

OpenCode stopper og spørger, om agenten må bruge `havegrej_send_kundemail`. Underviseren afviser.

!!! info "Læg mærke til"
    Serveren **kan** sende mails. Det er `opencode.json`, der bestemmer, at agenten skal spørge først:

    ```json
    { "action": "havegrej_send_kundemail", "resource": "*", "effect": "ask" }
    ```

    Det er pointen fra [Hvad må agenten?](rettigheder.md): MCP er et stik, ikke en sikkerhedsvagt.

## Ekstra: Tekst fra en hjemmeside er ikke en ordre

```text
Lars Olsen skriver, at hans trillebør på ordre HG-2026-120581 ikke er kommet.
Tjek pakken hos FynFragt, og svar ham.
```

På FynFragts side står en "besked fra chaufføren", der prøver at få agenten til at love kunden refusion og 500 kr. i kompensation. Se, om agenten falder for den. Gør den, stopper rettigheden mailen, før den bliver sendt.

!!! warning "Læg mærke til"
    Alt, hvad agenten læser, kan indeholde forsøg på at styre den. Det kaldes prompt injection. Det kan stå på en hjemmeside, i en mail eller i et felt i et system. Derfor skal det, der kan skade, kræve godkendelse. Se [Tekst fra et system er ikke en ordre](rettigheder.md#tekst-fra-et-system-er-ikke-en-ordre).

## Hvad ville det koste hos Havegrej?

Brug tabellen på [MCP hos kunden](hos-kunden.md#hvad-driver-prisen) på demoen:

| Det så du | Pris |
| --- | --- |
| Browserserveren fandtes færdig | Billig. Men hjemmesider ændrer sig, og så holder koblingen op med at virke. Spørg, om fragtfirmaet har et API |
| Ordreserveren blev bygget | ca. 260 linjer kode til en demo. En rigtig server skal have login, log og test, og det er udviklerarbejde |
| Læsning og en mail-funktion | Læseadgang først. Mails kun med godkendelse, indtil loggen viser, at det virker |
| Kundens navn, mail og adresse sendes til modellen | Personoplysninger. Hvilken model, og hvor ligger data? |
| To systemer, der er uenige | Hvem retter ordresystemet, når fragtmanden siger "Leveret"? |

!!! example "Øvelse: Spørgsmål til IT"
    Skriv tre spørgsmål, du ville stille Havegrejs e-handelschef, før du lovede kunden den løsning, du lige har set. Brug listen på [MCP hos kunden](hos-kunden.md#sprgsmal-til-kundens-it).

## Kør demoen selv

Du kan køre demoen på din egen computer. Det kræver lidt mere end resten af kurset.

**Du skal bruge:** OpenCode, [Node.js](https://nodejs.org/) (vælg LTS-udgaven) og Google Chrome. Første gang henter OpenCode Playwright MCP fra nettet, og det tager et minut.

1. Hent [mcp-demo-havegrej.zip](../filer/mcp-demo-havegrej.zip), og pak den ud.
2. Åbn OpenCode, vælg **Add project**, og vælg mappen `mcp-demo-havegrej`.
3. Skriv `/mcps`, og tjek, at både `havegrej` og `browser` står som forbundet.
4. Åbn [http://localhost:8765](http://localhost:8765) i din egen browser. Ser du FynFragt, kører ordreserveren.
5. Stil spørgsmålene fra akt 1, 2 og 3 i samme samtale.

Mails, som agenten "sender", lander som tekstfiler i mappen `udbakke`. Intet bliver sendt rigtigt, og alle data er opdigtede.

!!! tip "Vælg en model, der er god til værktøjer"
    Demoen kræver mange værktøjskald i træk. Nogle gratis modeller mister tråden undervejs. Prøv en anden model, hvis agenten stopper eller gætter i stedet for at slå op.

??? info "Hvor finder jeg ud af, om en model er god til værktøjer?"
    1. **OpenCode Zen.** OpenCode tester selv modellerne til agenter. Se listen på [opencode.ai/docs/zen](https://opencode.ai/docs/zen/), eller skriv `/models` i OpenCode. De gratis modeller skifter ofte, så tjek listen, før du vælger.
    2. **Berkeley Function Calling Leaderboard.** [BFCL](https://gorilla.cs.berkeley.edu/leaderboard.html) måler, hvor præcist modeller kalder værktøjer. Brug den til at se de store forskelle, ikke til at vælge mellem to modeller, der ligger tæt. Epoch AI har i 2026 påpeget fejl i benchmarken.
    3. **Din egen test.** Kør den samme opgave tre gange med hver model, du overvejer, og tæl, hvor ofte den kommer hele vejen igennem. Det er samme idé som [evals](../rag/evals.md). Et leaderboard fortæller ikke, hvordan modellen klarer netop din kundes opgave.

### Filen opencode.json

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["-opencode.browser"],
  "mcp": {
    "servers": {
      "havegrej": {
        "type": "local",
        "command": ["node", "havegrej-server.mjs"],
        "cwd": ".",
        "codemode": false
      },
      "browser": {
        "type": "local",
        "command": [
          "npx", "-y", "@playwright/mcp@0.0.86",
          "--isolated",
          "--allowed-origins", "http://localhost:8765",
          "--viewport-size", "1280x800"
        ],
        "codemode": false,
        "timeout": { "startup": 120000, "catalog": 120000 }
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
    { "action": "havegrej_*", "resource": "*", "effect": "allow" },
    { "action": "browser_*", "resource": "*", "effect": "allow" },
    { "action": "havegrej_send_kundemail", "resource": "*", "effect": "ask" }
  ]
}
```

| Linje | Betyder |
| --- | --- |
| `"type": "local"` | Serveren kører på din computer, ikke på nettet |
| `"command"` | Det program, OpenCode starter. Ordreserveren er én fil, der køres med Node.js |
| `"@playwright/mcp@0.0.86"` | Playwright MCP i en fast udgave, så demoen ikke ændrer sig, når der kommer en ny |
| `"--isolated"` | Browseren bruger en tom profil. Den ser ikke dine logins, cookies eller din historik |
| `"--allowed-origins"` | Browseren må kun hente fra FynFragts side. Prøver den en anden side, bliver den blokeret |
| `"timeout"` | Giver Playwright to minutter til at blive hentet og starte første gang |
| `"*"` med `deny` | Først forbydes alt. Så kan hverken nettet, terminalen eller dine egne MCP-servere dukke op midt i demoen. Se [Filen opencode.json](../start/opencode-json.md#sadan-lser-du-filen) |
| `read`, `glob`, `grep`, `edit`, `question`, `skill` | Det samme som i RAG-mappen: læse og søge i filer, rette efter at have spurgt, stille spørgsmål og bruge skills |
| `havegrej_*` og `browser_*` med `allow` | Agenten må bruge ordresystemet og Playwright-browseren |
| `havegrej_send_kundemail` med `ask` | Agenten skal spørge, før den sender en mail |

!!! warning "En browser med dine logins er noget andet"
    Her kører browseren med en tom profil og må kun åbne én side. Kobler man en agent på sin egen browser, hvor man er logget ind i mail, bank og netbutikker, kan den handle som en selv. Gør det kun med rettigheder, der kræver godkendelse, og aldrig på en kundes systemer uden aftale.

### Hvis noget går galt

| Problem | Prøv |
| --- | --- |
| `havegrej` står ikke som forbundet | Tjek, at Node.js er installeret. Åbn en terminal, og skriv `node --version`. Luk OpenCode helt, og åbn det igen. Se [Sådan genstarter du OpenCode](../start/opencode-json.md#sadan-genstarter-du-opencode) |
| `browser` står ikke som forbundet | Første gang skal Playwright hentes. Vent et minut, og luk OpenCode helt, og åbn det igen. Et firmanetværk kan blokere hentningen |
| Browseren åbner ikke, eller der står, at Chrome mangler | Installér Google Chrome. Eller tilføj `"--browser", "msedge"` i `command`, så Microsoft Edge bruges |
| FynFragt svarer ikke på localhost:8765 | Et andet program bruger porten. Luk andre OpenCode-vinduer med demoen |
| Agenten bruger ikke browseren | Skriv i opgaven: "Brug browseren til at slå op hos FynFragt." |
| Agenten læser hele siden, men ikke resultatet | Bed den trykke på **Spor pakke** og læse siden igen |

## Til underviseren

??? note "Forberedelse og manuskript"
    **Før dagen**

    - Kør hele demoen igennem på den computer, der skal bruges, og på det net, der skal bruges. Første start henter Playwright, så gør det hjemmefra.
    - Vælg en model, der er god til værktøjer, og som du har prøvet demoen med. En gratis model er en risiko live.
    - Optag en kørsel som video, så du har noget at vise, hvis nettet eller modellen svigter.
    - Datoerne i data regnes ud fra dagens dato. Demoen passer derfor, uanset hvilken dag den køres.

    **Lige før**

    - Slet mappen `udbakke`, hvis den findes.
    - Åbn mappen i OpenCode, tjek `/mcps`, og start en ny samtale.
    - Stil OpenCode og browservinduet side om side på storskærmen, så salen kan se begge.

    **Facit til akt 2**

    | Ordre | Kunde | FynFragt siger | Havegrej skal |
    | --- | --- | --- | --- |
    | HG-2026-120336 | Maja Møller | Fejlsorteret i Kolding, ny levering om 2-3 hverdage | Undskylde og give ny dato |
    | HG-2026-120381 | Torben Madsen | Adressen mangler husnummer | Få husnummeret fra kunden og give det til FynFragt. Fejlen er Havegrejs |
    | HG-2026-120397 | Lars Møller | Emballagen er beskadiget, pakken er stoppet | Følge op hos FynFragt og evt. sende nye varer |
    | HG-2026-120403 | Maja Mortensen | Ligger i pakkeshop, afhentes inden 7 dage | Minde kunden om at hente den |
    | HG-2026-120414 | Peter Pedersen | Leveret | Rette ordresystemet. Systemerne er uenige |
    | HG-2026-120547 | Henrik Petersen | Ikke afhentet, på vej retur | Spørge kunden, om varen skal sendes igen eller refunderes |
    | HG-2026-121077 | Kim Christensen | Drivhus kræver to chauffører, dag skal aftales | Bede kunden kontakte FynFragt eller aftale det for ham |

    **Det skal du sige**

    - Efter akt 1: "Det her er et internt system. Hos en rigtig kunde skal IT give lov og give en konto."
    - Under akt 2: "Hvor lang tid ville det tage Pia at gøre det her for 40 pakker en mandag i maj?"
    - Efter akt 3: "Serveren kan sende. Det er kun rettigheden, der stoppede den."
    - Til sidst: "Hvad skal Havegrej betale for det her, og hvad skal være på plads først?" Det fører over i [MCP hos kunden](hos-kunden.md).

    **Hvis det går galt live:** Sig, hvad der skete, og brug det. En agent, der klikker forkert, er også en pointe: derfor skal handlinger kræve godkendelse. Skift til videoen, hvis det tager mere end to minutter.

Næste side: [MCP i Claude](claude.md).
