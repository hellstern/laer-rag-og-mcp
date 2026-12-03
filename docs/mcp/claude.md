# MCP i Claude

I Claude hedder MCP-koblinger **connectors**. En connector er en MCP-server, som Claude kan bruge i dine samtaler, f.eks. til Google Drive, Slack eller en kalender.

## To slags connectors

| Slags | Hvad det er |
| --- | --- |
| **Connectors fra kataloget** | Færdige koblinger til kendte tjenester. Du vælger dem i en liste og logger ind |
| **Egne connectors** | Du indsætter adressen på en MCP-server selv. Bruges til servere, der ikke er i kataloget |

Du finder connectors i Claudes indstillinger, eller via **+** i en samtale. Menuerne flytter sig af og til, så søg efter "Connectors", hvis du ikke kan finde dem. Hvilke muligheder du har, afhænger af dit abonnement. På Team- og Enterprise-planer er det typisk en administrator, der vælger, hvilke connectors medarbejderne må bruge.

## Det samme princip som i OpenCode

| | OpenCode | Claude |
| --- | --- | --- |
| **Koblingen** | `mcp` i `opencode.json` | Connectors i indstillingerne |
| **Login** | `oauth` i filen, eller ingen | Du logger ind på tjenesten, når du tilføjer den |
| **Styr, hvad den må** | `permissions` med `allow`, `ask` og `deny` | Du kan vælge, at Claude skal spørge, før den bruger et værktøj. Administratorer kan begrænse værktøjer for hele organisationen |
| **Hvad den kan se** | Det, serveren giver adgang til | Det samme, du selv har adgang til i tjenesten |

!!! warning "Claude arver dine rettigheder"
    Kobler du Claude på din mail eller dit drev, kan Claude se det, du kan se. Det er praktisk, men det betyder også, at et forkert svar eller en prompt injection kan ramme alt, du har adgang til. Brug kun connectors til tjenester, hvor du ved, hvad Claude kan komme til.

## Det næste: MCP Apps

Indtil nu har MCP-servere svaret med tekst. Med **MCP Apps** kan en server også sende et lille interaktivt skærmbillede ind i samtalen: et kort, du kan klikke på, en formular med alle valgmuligheder på én gang, et dashboard, der opdaterer sig selv, eller en tegning, der bliver til, mens du taler med AI'en.

| Uden MCP Apps | Med MCP Apps |
| --- | --- |
| AI'en skriver salget pr. region som en liste | Du får et kort i chatten og klikker på en region for at se mere |
| AI'en stiller ti spørgsmål ét ad gangen | Du får en formular med alle felterne og udfylder den |
| Du åbner en PDF i et andet program | PDF'en vises i samtalen, hvor du kan bladre og zoome |

Skærmbilledet kører i en lukket boks i programmet. Det kan ikke se resten af siden, dine cookies eller dine andre samtaler. Det kan bede serveren om data, men kun gennem programmet.

MCP Apps er en udvidelse af MCP, så ikke alle programmer understøtter det. Claude, Claude Desktop, Copilot i VS Code og Microsoft 365 Copilot gør. Se [MCP Apps](https://modelcontextprotocol.io/extensions/apps/overview) for en opdateret liste og eksempler.

!!! info "Kun til demonstration på kurset"
    Du skal ikke koble connectors på dine private konti for kursets skyld. Øvelserne i OpenCode viser det samme uden at give adgang til dine egne data.

Næste side: [MCP hos kunden](hos-kunden.md).
