# Ekstra opgaver til MCP

Fire opgaver til dig, der vil prøve mere. De tre første bruger Microsoft Learn MCP-serveren fra [Kobl en MCP-server på OpenCode](opencode.md). Den sidste er en skriveøvelse, som du kan lave uden computer.

**Tid:** ca. 20 minutter pr. opgave · **Du skal bruge:** OpenCode og mapperne `mcp-eksempel` og `lyngholt-personalehaandbog`

!!! tip "Når du har rettet i opencode.json"
    Gem filen, luk OpenCode helt, og åbn det igen. Ellers bruger OpenCode stadig den gamle opsætning. Se [Sådan genstarter du OpenCode](../start/opencode-json.md#sadan-genstarter-du-opencode). Virker filen ikke efter en rettelse, så se [Fejlfinding](../opslag/fejlfinding.md), eller pak zip-filen ud igen.

## Opgave 1: Hvad kan serveren?

Før du giver en agent adgang til en MCP-server, skal du vide, hvilke værktøjer den har. Det er det første spørgsmål på [Hvad må agenten?](rettigheder.md).

1. Åbn mappen `mcp-eksempel` i OpenCode, og start en ny samtale.
2. Skriv:

    ```text
    Hvilke værktøjer har du fra MCP-serveren mslearn? Skriv for hvert værktøj navnet, hvad det gør, og om det kan ændre noget, eller kun kan læse.
    ```

3. Udfyld tabellen ud fra svaret:

| Værktøj | Hvad gør det? | Læse, skrive eller handle? |
| --- | --- | --- |
| | | |
| | | |
| | | |

4. Bed nu agenten bruge hvert værktøj én gang, f.eks.: `Find et kodeeksempel på et Power Automate-flow, der sender en mail, når der kommer en ny fil i SharePoint.` Fold værktøjskaldene ud, og se, hvilket værktøj den valgte.

??? tip "Løsning"
    Serveren har tre værktøjer, og alle kan kun læse:

    | Værktøj | Hvad gør det? |
    | --- | --- |
    | `mslearn_microsoft_docs_search` | Søger i Microsofts dokumentation og giver korte uddrag |
    | `mslearn_microsoft_code_sample_search` | Søger efter kodeeksempler i dokumentationen |
    | `mslearn_microsoft_docs_fetch` | Henter en hel side fra dokumentationen |

    Navnet foran, `mslearn_`, er det navn, du gav serveren i `opencode.json`. Agentens beskrivelse kan afvige lidt fra tabellen. Den læser beskrivelsen fra serveren og genfortæller den.

!!! abstract "Pointen"
    Agenten kan selv fortælle, hvilke værktøjer den har. Men det er serverens beskrivelse, den genfortæller. Hos en kunde skal du have værktøjslisten fra leverandøren eller IT, ikke kun fra agenten.

## Opgave 2: Søg, men hent ikke hele siden

Værktøjet `microsoft_docs_fetch` henter hele sider. Det giver mere tekst til modellen, og alt, den henter, sendes til modellen. Her slår du det fra og ser, hvad det betyder for svaret.

1. Åbn mappen `mcp-eksempel` i OpenCode, og stil spørgsmålet i en ny samtale:

    ```text
    Hvordan laver jeg en pivottabel i Excel, der viser salg pr. måned? Brug mslearn, og skriv trinene og linket til kilden.
    ```

2. Notér, hvilke værktøjer agenten brugte, og hvor langt og præcist svaret var.
3. Åbn `opencode.json`, og tilføj denne regel sidst i listen under `permissions`. Husk kommaet efter reglen før:

    ```json
    { "action": "mslearn_microsoft_docs_fetch", "resource": "*", "effect": "deny" }
    ```

4. Gem, luk OpenCode helt, åbn det igen, og stil det samme spørgsmål i en ny samtale.

| | Med fetch | Uden fetch |
| --- | --- | --- |
| Hvilke værktøjer brugte agenten? | | |
| Var trinene præcise nok til at følge? | | |
| Var der et link til kilden? | | |

5. Fjern reglen igen bagefter, og gem.

??? tip "Det skal du se efter"
    Uden `fetch` kan agenten kun se korte uddrag fra søgningen. Til et enkelt spørgsmål er det ofte nok. Til en lang vejledning kan der mangle trin, og så udfylder modellen hullerne selv. Prøv at følge trinene i Excel. Holder de?

!!! abstract "Pointen"
    At slå et værktøj fra er en afvejning: mindre data til modellen, men også mindre at svare ud fra. Hos en kunde kan det være rigtigt at lade agenten søge i et system, men ikke hente hele sager med personoplysninger.

## Opgave 3: RAG og MCP sammen

På [Hvad er MCP?](index.md) stod der, at en løsning kan bruge begge: RAG til politikkerne og MCP til resten. Her bygger du det. Håndbogen siger, **hvad** medarbejderen skal. Microsoft Learn siger, **hvordan**.

1. Åbn `opencode.json` i mappen `lyngholt-personalehaandbog`, og erstat hele indholdet med:

    ```json
    {
      "$schema": "https://opencode.ai/config.json",
      "plugin": ["-opencode.browser"],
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
        { "action": "*", "resource": "*", "effect": "deny" },
        { "action": "read", "resource": "*", "effect": "allow" },
        { "action": "glob", "resource": "*", "effect": "allow" },
        { "action": "grep", "resource": "*", "effect": "allow" },
        { "action": "edit", "resource": "*", "effect": "ask" },
        { "action": "question", "resource": "*", "effect": "allow" },
        { "action": "skill", "resource": "*", "effect": "allow" },
        { "action": "mslearn_*", "resource": "*", "effect": "allow" }
      ]
    }
    ```

    Rettighederne er de samme som i mappen, plus den sidste regel, der giver lov til værktøjerne fra `mslearn`.

2. Gem, luk OpenCode helt, åbn mappen igen, og tjek med `/mcps`, at `mslearn` er forbundet.
3. Start en ny samtale, og skriv:

    ```text
    Du svarer medarbejdere hos Lyngholt Tæpper A/S.
    Lyngholts egne regler finder du kun i filerne i denne mappe.
    Brug mslearn til at forklare, hvordan man gør i Microsoft-programmerne.
    Skriv efter hvert svar, hvad der kom fra Lyngholts filer, og hvad der kom fra mslearn, med fil og afsnit eller link.
    ```

4. Stil spørgsmålene ét ad gangen:
    1. `Jeg arbejder hjemme i morgen. Hvad skal jeg huske i forhold til Teams, og hvordan sætter jeg min status, så kollegerne kan se, at jeg arbejder hjemme?`
    2. `Hvordan sætter jeg totrinsbekræftelse op på min Microsoft-konto, og hvornår skal det være gjort?`
    3. `Hvordan beder jeg om en ekstra skærm til hjemmearbejde?`

| Spørgsmål | Fra Lyngholts filer | Fra mslearn | Blandede den de to sammen? |
| --- | --- | --- | --- |
| 1. Teams | | | |
| 2. Totrinsbekræftelse | | | |
| 3. Skærm | | | |

5. Sæt `opencode.json` tilbage bagefter. Du kan pakke zip-filen ud igen.

??? tip "Det skal du se efter"
    1. **Teams:** Fra håndbogen (2026, afsnit 2): Du skal være på Teams i kernetiden, kl. 9.30-14.30 mandag til torsdag. Fra mslearn: hvordan man sætter en statusbesked i Teams.
    2. **Totrinsbekræftelse:** Fra IT-reglerne og nyhedsbrevet: påkrævet uden for kontoret, og IT lukker for login uden fra 1. november. Fra mslearn: hvordan man sætter det op. Men Lyngholt kan have valgt en anden metode end Microsofts standard. Et godt svar siger, at man skal spørge IT-servicedesk ved tvivl.
    3. **Skærm:** Kun fra håndbogen (afsnit 6): formularen "Udstyr til hjemmet" på intranettet. Her skal agenten **ikke** bruge mslearn. Gjorde den det alligevel?

!!! abstract "Pointen"
    Med to kilder skal svaret holde dem adskilt. Kunden skal kunne se, hvad der er virksomhedens egen regel, og hvad der er en generel vejledning fra Microsoft. Blander agenten dem, kan en generel vejledning ligne en intern regel.

## Opgave 4: Sæt rettigheder på en ordreserver

Lyngholt overvejer at koble kundeservice på ordresystemet. Leverandøren har en MCP-server, som i `opencode.json` får navnet `ordre`. Den har disse værktøjer:

| Værktøj | Hvad det gør |
| --- | --- |
| `soeg_ordre` | Søger efter ordrer ud fra ordrenummer eller kundenavn |
| `hent_ordre` | Viser én ordre med varer, pris og leveringsdato |
| `hent_kunde` | Viser en kundes navn, adresse, telefon og mail |
| `opret_kladde` | Opretter en kladde til en ny ordre. En medarbejder skal godkende den i systemet |
| `annuller_ordre` | Annullerer en ordre |
| `send_mail_til_kunde` | Sender en mail til kunden fra kundeservice |
| `giv_refusion` | Betaler et beløb tilbage til kunden |

Kundeservice vil bruge agenten til at svare på "hvor er min ordre?" og til at lave ordrekladder ud fra kundernes mails.

1. Giv hvert værktøj en af tre rettigheder: `allow`, `ask` eller `deny`. Skriv en begrundelse på én linje.

| Værktøj | Rettighed | Begrundelse |
| --- | --- | --- |
| `soeg_ordre` | | |
| `hent_ordre` | | |
| `hent_kunde` | | |
| `opret_kladde` | | |
| `annuller_ordre` | | |
| `send_mail_til_kunde` | | |
| `giv_refusion` | | |

2. Skriv reglerne, som de skal stå under `permissions` i `opencode.json`. Husk, at værktøjerne hedder `ordre_` foran, og at den sidste regel, der passer, vinder.
3. Leverandøren tilføjer næste år et nyt værktøj, `slet_kunde`. Hvad sker der med det i din opsætning?

??? tip "Forslag"
    | Værktøj | Rettighed | Begrundelse |
    | --- | --- | --- |
    | `soeg_ordre` | `allow` | Læser kun, og det er det, kundeservice skal bruge |
    | `hent_ordre` | `allow` | Læser kun. Nødvendigt for at svare på "hvor er min ordre?" |
    | `hent_kunde` | `ask` | Personoplysninger. Skal kun bruges, når det er nødvendigt |
    | `opret_kladde` | `ask` | Skriver, men en medarbejder godkender kladden bagefter |
    | `annuller_ordre` | `deny` | Kan ikke altid fortrydes, og der er ikke brug for det |
    | `send_mail_til_kunde` | `deny` | Agenten kan skrive et udkast i samtalen. Et menneske sender |
    | `giv_refusion` | `deny` | Koster penge og kan ikke fortrydes |

    ```json
    { "action": "ordre_*", "resource": "*", "effect": "deny" },
    { "action": "ordre_soeg_ordre", "resource": "*", "effect": "allow" },
    { "action": "ordre_hent_ordre", "resource": "*", "effect": "allow" },
    { "action": "ordre_hent_kunde", "resource": "*", "effect": "ask" },
    { "action": "ordre_opret_kladde", "resource": "*", "effect": "ask" }
    ```

    Den første regel slår alt fra serveren fra. De næste åbner kun for det, kundeservice har brug for. Derfor er `slet_kunde` automatisk slået fra, når det kommer. Havde du i stedet skrevet en `deny` for hvert farligt værktøj, ville et nyt værktøj være tilladt, indtil nogen opdagede det.

    Du kan med god grund vælge `deny` for `hent_kunde`, hvis kundeservice kan svare uden kundens adresse og telefon. Det vigtige er, at du kan begrunde valget.

!!! abstract "Pointen"
    Start med at slå alt fra, og åbn kun for det, der er brug for. Det er den samme regel som for adgang i al anden IT, og den er let at forklare for kundens IT-afdeling.

Næste del: [Opslag](../opslag/index.md).
