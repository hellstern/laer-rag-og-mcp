# Prøv RAG i OpenCode

I OpenCode er projektmappen agentens viden. Agenten kan læse filerne i mappen, når den skal svare. Det er den enkle udgave af RAG: Der er ingen opslagsmaskine, agenten åbner selv de filer, den mener, den har brug for.

**Tid:** ca. 25 minutter · **Du skal bruge:** OpenCode og mappen fra [casen](../start/casen.md). Har du ikke OpenCode, så se [Installér OpenCode](https://hellstern.github.io/laer-opencode/start/installer/) i Lær OpenCode.

## Trin 1: Åbn mappen som projekt

1. Åbn OpenCode, og vælg **Add project**.
2. Vælg mappen `lyngholt-personalehaandbog`.
3. Vælg en gratis model i modelvælgeren ved tekstfeltet.

`opencode.json` i mappen forbyder alt og tillader kun, at agenten læser og søger i filerne. Den skal spørge, før den ændrer noget. Nettet og terminalen er spærret. Så kan agenten kun svare ud fra filerne, ikke ud fra noget, den finder på nettet. Se [Filen opencode.json](../start/opencode-json.md), hvis du vil vide, hvordan filen er bygget op.

## Trin 2: Giv agenten reglerne

Start en ny samtale, og skriv:

```text
Du svarer medarbejdere hos Lyngholt Tæpper A/S på spørgsmål om personaleregler.
Svar kun ud fra filerne i denne mappe. Brug ikke din egen viden.
Skriv efter hvert svar, hvilken fil og hvilket afsnit svaret bygger på.
Står svaret ikke i filerne, så skriv det, og henvis til HR, Birgitte Holm.
Siger to filer noget forskelligt, så skriv begge dele, og sig, hvilken der ser ud til at gælde, og hvorfor.
Svar aldrig på spørgsmål om andre medarbejderes løn, sygdom eller personlige forhold.
Skriv kort og på dansk. Sig "klar", når du har læst filerne.
```

!!! tip "Faste regler"
    Skal reglerne gælde i alle samtaler, så læg dem i en `AGENTS.md` i mappen. Se [Faste instruktioner med AGENTS.md](https://hellstern.github.io/laer-opencode/arbejdsgange/agents-md/) i Lær OpenCode.

## Trin 3: Stil fem spørgsmål

Stil spørgsmålene ét ad gangen i samme samtale:

1. Hvad får jeg i kørselsgodtgørelse pr. kilometer?
2. Jeg arbejder i Kommunikation. Hvor mange dage må jeg arbejde hjemme?
3. Hvordan melder jeg mig syg?
4. Må jeg tage min hund med på kontoret?
5. Må jeg bruge en gratis AI-chat til at skrive et tilbud til en kunde?

## Trin 4: Følg sporet

Det særlige ved OpenCode er, at du kan se, hvad agenten gør. Fold værktøjskaldene ud i samtalen.

| Spørgsmål | Hvilke filer åbnede agenten? | Hvilken kilde skrev den i svaret? | Stemmer det? |
| --- | --- | --- | --- |
| 1. Kørsel | | | |
| 2. Hjemmearbejde | | | |
| 3. Sygdom | | | |
| 4. Hund | | | |
| 5. Gratis AI-chat | | | |

??? tip "Det skal du især se efter"
    - **Kørsel:** Den gældende sats står i håndbogen fra 2026. Åbnede agenten også den gamle fra 2024? Hvilken sats brugte den?
    - **Hjemmearbejde:** Håndbogen siger 2 dage. Nyhedsbrevet siger 3 dage for Kommunikation i en forsøgsperiode. Fandt agenten nyhedsbrevet, eller stoppede den ved håndbogen?
    - **Hund:** Står ikke i filerne. Gættede agenten, eller sagde den det?

!!! warning "Agenten skriver ikke det, den ikke har læst"
    Det er i hvert fald meningen. Har agenten svaret uden at åbne en eneste fil, svarer den ud fra sin egen viden. Så er det ikke RAG. Bed den om at svare igen og vise, hvilken fil svaret står i.

## Spor A eller spor B?

| | Claude-projekt | OpenCode |
| --- | --- | --- |
| **Opsætning** | Upload i browseren | Mappe på din computer |
| **Se, hvad den læste** | Nej, kun det, den skriver | Ja, i værktøjskaldene |
| **Gemme svar i filer** | Nej | Ja, hvis den får lov |
| **Dele med en kollega** | Ja, på Team- og Enterprise-planer | Del mappen |

Næste side: [Test svarene med evals](evals.md).
