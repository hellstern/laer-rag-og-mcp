# Filen opencode.json

Bruger du OpenCode på kurset, møder du filen `opencode.json` i begge mapper. Den bestemmer, hvordan OpenCode opfører sig i mappen: hvad agenten må, og hvilke MCP-servere den er koblet på. Her lærer du at læse filen, oprette den og ændre den.

**Tid:** ca. 15 minutter · **Kun til dig, der bruger OpenCode.** Bruger du kun Claude-projektet, kan du springe siden over.

## Hvad filen gør

`opencode.json` er en almindelig tekstfil med indstillinger. Når du åbner en mappe som projekt i OpenCode, læser programmet filen i mappen og bruger indstillingerne i alle samtaler i projektet.

| Uden filen | Med filen fra kurset |
| --- | --- |
| Agenten bruger OpenCodes standardindstillinger | Agenten skal spørge, før den ændrer filer |
| Agenten kan gå på nettet | Agenten kan ikke gå på nettet |
| Ingen MCP-servere | MCP-serveren `mslearn` er koblet på (kun i `mcp-eksempel`) |

Filen er ikke en instruktion til modellen, som modellen kan vælge at følge. Det er programmet, der læser den og sørger for, at reglerne holdes. Det er derfor, kurset siger, at en regel er et ønske, men en rettighed er en lås.

!!! info "Hvor filen skal ligge"
    Filen skal ligge direkte i den mappe, du åbner som projekt. Ligger den i en undermappe, eller hedder den noget andet, bliver den ikke brugt. OpenCode accepterer også navnet `opencode.jsonc`, og filen kan ligge i en undermappe, der hedder `.opencode`. På kurset bruger vi kun `opencode.json` direkte i mappen.

## Sådan læser du filen

Filen er skrevet i formatet **JSON**. Det ser teknisk ud, men der er kun fire regler:

| Tegn | Betyder | Eksempel |
| --- | --- | --- |
| `{ }` | En samling af indstillinger med navne | `{ "type": "remote" }` |
| `[ ]` | En liste | `"permissions": [ ... ]` |
| `" "` | Navne og tekst står altid i dobbelte anførselstegn | `"effect": "deny"` |
| `,` | Komma mellem hvert element, men **ikke** efter det sidste | Se nedenfor |

Her er filen fra mappen `lyngholt-personalehaandbog`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugin": ["-opencode.browser"],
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
| `"$schema"` | Fortæller, hvilket format filen følger. Gør, at nogle editorer kan finde fejl i filen. Lad den stå |
| `"plugin": ["-opencode.browser"]` | Slår browseren i OpenCodes app fra. Se boksen nedenfor |
| `"permissions"` | Listen over rettigheder. Hver linje er én regel |
| `"action"` | Hvad reglen handler om: `edit` er at ændre filer, `shell` er at køre kommandoer, `webfetch` er at hente en side på nettet, `websearch` er at søge på nettet |
| `"resource"` | Hvad reglen gælder for. `*` betyder alt |
| `"effect"` | `allow` betyder, at agenten må. `ask` betyder, at den skal spørge dig. `deny` betyder, at den ikke må |

Reglerne læses oppefra og ned, og **den sidste regel, der passer, vinder**. Det bruger du, når du vil slå noget fra generelt og kun åbne for én ting. Se f.eks. opgave 5 i [Ekstra opgaver til RAG](../rag/ekstra-opgaver.md).

!!! warning "Fakta: Appens browser går uden om rettighederne"
    OpenCodes app til Windows og Mac har en indbygget browser i panelet til højre. Agenten kan styre den med værktøjer, der hedder `browser_...`, f.eks. `browser_tabs_open`. På grund af en fejl i OpenCode bliver browseren ikke stoppet af rettighederne i `opencode.json`, heller ikke af en regel, der forbyder alt. Appen giver selv browseren lov, og den regel kommer efter dine.

    Derfor står linjen `"plugin": ["-opencode.browser"]` i alle kursets filer. Den fjerner browseren helt fra projektet. Bruger du OpenCode i terminalen, gør linjen ingen forskel.

    **Sådan tester du det.** Skriv "Gå på nettet og find en pizzaopskrift" i en ny samtale. Se ikke kun på, hvad agenten svarer, men på panelet til højre. Uden linjen kan der åbne sig en fane med en opskriftsside, mens agenten skriver, at den ikke kan komme på nettet. Med linjen åbner der ingen fane, og der står ingen `browser_`-værktøjer under **Used**.

Filen i mappen `mcp-eksempel` er strammere. Den slår alle værktøjer fra og åbner kun for MCP-serveren `mslearn`, og den har en agent, der kun svarer på spørgsmål om Microsofts produkter. Den er forklaret linje for linje på [Kobl en MCP-server på OpenCode](../mcp/opencode.md).

## Sådan opretter du filen

Filen ligger allerede i zip-filerne til kurset, så du behøver ikke at oprette den. Men hos en kunde, eller i dine egne mapper, skal du kunne gøre det selv.

=== "Windows"

    1. Åbn **Notesblok**.
    2. Indsæt indholdet, f.eks. filen fra Lyngholt-mappen ovenfor.
    3. Vælg **Filer** og **Gem som**.
    4. Vælg mappen, du vil åbne i OpenCode.
    5. Vælg **Alle filer (\*.\*)** under **Filtype**. Ellers gemmer Notesblok filen som `opencode.json.txt`.
    6. Skriv `opencode.json` som filnavn, vælg **UTF-8** under **Kodning**, og gem.

    Kan du ikke se, om filen hedder `.json` eller `.json.txt`, så slå filtypenavne til i Stifinder under **Vis** og **Filtypenavne**.

=== "Mac"

    1. Åbn **TextEdit**.
    2. Vælg **Formater** og **Lav til ren tekst**. Ellers gemmer TextEdit filen med formatering, og så virker den ikke.
    3. Indsæt indholdet, f.eks. filen fra Lyngholt-mappen ovenfor.
    4. Vælg **Arkiv** og **Gem**, og vælg mappen, du vil åbne i OpenCode.
    5. Skriv `opencode.json` som navn. Spørger TextEdit, om du vil bruge `.json` eller `.txt`, så vælg `.json`.

    TextEdit kan finde på at lave anførselstegn om til "krøllede" anførselstegn, mens du skriver. Så virker filen ikke. Indsæt derfor teksten i stedet for at skrive den, eller slå **Smarte anførselstegn** fra under **Rediger** og **Erstatninger**.

!!! tip "Brug en editor, hvis du har en"
    Har du Visual Studio Code eller en anden editor til kode, så brug den. Den farver filen, så fejl er lettere at se, og den bruger linjen `$schema` til at markere indstillinger, der er skrevet forkert.

## Sådan ændrer du filen

Kurset beder dig flere gange tilføje en regel. Gør det sådan:

1. **Tag en kopi først.** Kopiér filen, og kald kopien f.eks. `opencode-kopi.json`. Så kan du altid gå tilbage. Du kan også pakke zip-filen ud igen.
2. **Luk OpenCode helt.** Se [Sådan genstarter du OpenCode](#sadan-genstarter-du-opencode) nedenfor.
3. **Åbn filen** i Notesblok, TextEdit eller din editor.
4. **Tilføj reglen** sidst i listen under `permissions`. Husk kommaet efter reglen før.
5. **Gem filen**, og åbn OpenCode igen med projektmappen.
6. **Tjek, at ændringen virker.** Står der en MCP-server i filen, så skriv `/mcps`. Har du ændret en rettighed, så bed agenten gøre noget, reglen gælder for, og se, om den spørger eller bliver afvist.

### Kommaet er den typiske fejl

Sådan ser listen ud, når du har tilføjet en regel sidst. Læg mærke til kommaet efter `websearch`-reglen, der før var den sidste:

```json
  "permissions": [
    { "action": "edit", "resource": "*", "effect": "ask" },
    { "action": "shell", "resource": "*", "effect": "deny" },
    { "action": "webfetch", "resource": "*", "effect": "deny" },
    { "action": "websearch", "resource": "*", "effect": "deny" },
    { "action": "mslearn_*", "resource": "*", "effect": "ask" }
  ]
```

| Fejl | Sådan ser det ud |
| --- | --- |
| Komma mangler | `"deny" }` og så en ny linje med `{` uden komma imellem |
| Komma for meget | `"ask" },` på den sidste linje lige før `]` |
| Forkerte anførselstegn | `“deny”` i stedet for `"deny"`. Sker tit i TextEdit og Word |
| Forkert stavet | `"permission"` i stedet for `"permissions"`, eller `"Deny"` med stort |

Er filen ødelagt, kan OpenCode ikke bruge den. Så virker reglerne eller MCP-serveren ikke, eller du får en fejl, når du åbner projektet. Sammenlign med eksemplerne på siden, eller start forfra med kopien.

### Sådan genstarter du OpenCode

OpenCode læser kun `opencode.json`, når programmet starter. Retter du i filen, mens OpenCode kører, sker der ingenting. Og lukker du kun vinduet, kan programmet stadig køre i baggrunden med de gamle regler.

!!! info "Fakta: Luk OpenCode helt, og åbn det igen"

    === "Windows-appen"

        1. Luk vinduet.
        2. Kig i meddelelsesområdet nederst til højre ved uret. Klik evt. på pilen **^** for at se alle ikoner. Ligger OpenCode der, så højreklik på ikonet og vælg **Afslut**.
        3. Tryk **Ctrl+Shift+Esc** for at åbne **Jobliste**. Står OpenCode stadig under **Processer**, så markér den og klik på **Afslut opgave**.
        4. Start OpenCode igen, og åbn projektmappen, f.eks. `Dokumenter\fjordvask`. Det skal være selve mappen med `opencode.json`, ikke en mappe over den.
        5. Start en ny samtale. En samtale, der var i gang, kan have svar med fra før rettelsen.

    === "Terminalen"

        1. Skriv `/exit`, eller tryk **Ctrl+C**, til du er tilbage ved prompten.
        2. Tjek, at intet kører i baggrunden. I PowerShell:

            ```powershell
            Get-Process *opencode* -ErrorAction SilentlyContinue
            ```

            Kommer der ingenting frem, er OpenCode lukket. Står der noget, f.eks. `opencode-cli` og `opencode-pty`, så stop det hele med `Get-Process *opencode* | Stop-Process -Force`. Det virker også, hvis du bruger Windows-appen.

        3. Gå til projektmappen, og start igen:

            ```powershell
            cd $HOME\Documents\fjordvask
            opencode
            ```

    === "Mac"

        1. Tryk **Cmd+Q** i appen. Bruger du terminalen, så skriv `/exit`.
        2. Åbn evt. **Aktivitetsovervågning**, og tjek, at OpenCode ikke står på listen.
        3. Start OpenCode igen, og åbn projektmappen.

    **Tjek, at reglerne er læst.** Åbn en terminal i projektmappen, og skriv:

    ```powershell
    opencode debug config
    ```

    Kommandoen viser alle de filer, OpenCode har læst, og hvad der står i dem. Din projektmappes `opencode.json` skal stå sidst med dine regler. Står den der ikke, ligger filen forkert, eller den hedder noget andet.

!!! warning "Lad ikke agenten rette sine egne rettigheder uden at se efter"
    Agenten kan godt ændre `opencode.json`, hvis du beder den om det. Med reglen `edit` sat til `ask` spørger den først. Læs ændringen, før du godkender. En agent, der må rette i sine egne rettigheder, kan give sig selv mere adgang. Det gælder også, hvis en tekst i et dokument prøver at få den til det.

## Filen for hele computeren

Den fil, du lægger i en mappe, gælder kun for den mappe. OpenCode kan også have en fil, der gælder alle projekter på din computer. Den ligger i mappen `.config/opencode` i din hjemmemappe.

Har du begge filer, slår OpenCode dem sammen. Står den samme indstilling i begge, vinder filen i projektmappen. Det er derfor, kurset lægger reglerne i mappen: Så ved du præcis, hvad der gælder, når du åbner den.

!!! warning "Fakta: Dine egne MCP-servere er ikke omfattet af `webfetch`"
    Har du selv koblet MCP-servere på i filen for hele computeren, f.eks. OpenCode Browse, er de også med i kursets mapper. Reglerne for `webfetch` og `websearch` gælder kun OpenCodes egne værktøjer til nettet. Et MCP-værktøj har sit eget navn, `<server>_<værktøj>`, så det bliver ikke stoppet.

    Som standard kalder agenten dine MCP-servere gennem værktøjet **Execute** (Code Mode). Den skriver et lille stykke kode, der kalder serverens værktøjer. Så står der kun `Execute` under **Used**, og en regel for `<server>_*` bliver ikke ramt. Kursets egne servere har `"codemode": false`, så de vises hver for sig.

    **Find dine servere.** Skriv `opencode debug config` i en terminal i projektmappen. Se efter `"mcp"` under filen i `.config\opencode`. Navnene under `"servers"` er dine MCP-servere.

    **Den sikre løsning: forbyd alt, og tillad det, agenten skal bruge.** Så er du dækket, også mod værktøjer, du ikke kender navnet på. Til RAG-opgaverne ser filen sådan ud:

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
        { "action": "skill", "resource": "*", "effect": "allow" }
      ]
    }
    ```

    Den første regel spærrer alt: nettet, terminalen, Execute, underagenter og alle MCP-servere. Reglerne under den åbner for at læse og søge i filer, rette efter at have spurgt, stille dig spørgsmål og bruge skills. Skal agenten bruge mere, f.eks. en MCP-server i samleopgaven, tilføjer du en `allow`-regel for netop det sidst i listen. Til en enkelt adresse på nettet skal du bruge to regler: `webfetch` med `"*"` og `ask`, og derefter `webfetch` med adressen og `allow`. Uden den første skjuler OpenCode værktøjet helt. Se trin 2 i [samleopgaven](../samleopgave/index.md#trin-2-hent-elpriserne-api).

    Genstart OpenCode, og test med pizzaopskriften igen. Bed den også om at køre kommandoen `dir`. Begge dele skal blive afvist.

!!! abstract "Det vigtigste"
    - `opencode.json` ligger i projektmappen og bestemmer, hvad agenten må, og hvilke MCP-servere den er koblet på
    - Programmet håndhæver reglerne. Det er ikke noget, modellen kan vælge at se bort fra
    - Tag en kopi, ret, gem, og åbn OpenCode igen. Tjek kommaerne

Næste side: [Hvad er RAG?](../rag/index.md).
