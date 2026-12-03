# Hvad er MCP?

**MCP** står for Model Context Protocol. Det er en åben standard for, hvordan en AI kobles til systemer og data. Tænk på det som et USB-C-stik til AI. Før USB-C havde hvert apparat sit eget stik. Nu passer det samme kabel til computeren, telefonen og skærmen. På samme måde kan et system, der har et MCP-stik, bruges af alle AI-programmer, der forstår MCP.

![Til venstre AI-værktøjer som Claude, OpenCode og Copilot. I midten MCP som fælles stik. Til højre MCP-servere for systemer som dokumentation, kalender og ordresystem. Hver server tilbyder værktøjer. AI'en beder om et værktøj, og programmet udfører det.](../billeder/mcp-stik.svg)

## De fire dele

| Del | Hvad det er | Eksempel |
| --- | --- | --- |
| **Host** | Det AI-program, du bruger. Det styrer forbindelserne og spørger dig om lov | OpenCode, Claude, Copilot |
| **MCP-klient** | En forbindelse inde i programmet. Programmet laver én klient for hver server, det er koblet på | Ét program med tre servere har tre klienter |
| **MCP-server** | Stikket på systemets side. Fortæller, hvad systemet kan tilbyde | Microsoft Learn-serveren, en server til et ordresystem |
| **Det, serveren tilbyder** | Mest værktøjer, men også data og færdige skabeloner. Se [Hvad kan en server tilbyde?](server-tilbyder.md) | "Søg i dokumentationen", "slå en ordre op", "opret en sag" |

I daglig tale siger mange "MCP-klient" om selve programmet. Det er ikke helt forkert, men det er godt at kende forskellen, når du læser dokumentation eller taler med IT.

Når du stiller et spørgsmål, kan AI'en se, hvilke værktøjer der findes. Har den brug for et, beder den om det. Programmet udfører værktøjet og giver svaret tilbage til AI'en. Modellen udfører altså aldrig selv noget. Den beder om det.

## Lokal eller fjern server

| | Lokal server | Fjern server |
| --- | --- | --- |
| **Hvor kører den?** | På din egen computer. Programmet starter den selv | På nettet, hos den, der har lavet den |
| **Hvem bruger den?** | Kun dit program | Mange brugere på én gang |
| **Login** | Som regel intet. Den kører med dine rettigheder | Ofte login, så serveren ved, hvem du er |
| **I opencode.json** | `"type": "local"` og en `command`, der starter den | `"type": "remote"` og en `url` |
| **I kurset** | Havegrejs ordresystem i [demoen](demo.md) | Microsoft Learn-serveren |

!!! warning "En lokal server kører med dine rettigheder"
    En lokal server er et program, der kører på din computer. Den kan det samme som dig: læse dine filer og gå på nettet. Læs derfor altid `command` i `opencode.json`, før du starter en server, du har fundet på nettet. Står der noget, du ikke forstår, så lad være.

## Hvad kan MCP bruges til?

| Opgave | Med MCP |
| --- | --- |
| Kundeservice skal svare på "hvor er min pakke?" | Agenten slår ordren op og tjekker fragtfirmaet. Se [demoen](demo.md) |
| Sælgeren skal forberede et kundemøde | Agenten henter kundens ordrer fra ERP, seneste mails og mødet i kalenderen |
| Bogholderen skal finde bilag, der mangler | Agenten sammenligner posteringer i økonomisystemet med bilagsmappen |
| Lederen vil se salget pr. måned | Agenten spørger databasen og laver en tabel i chatten |
| Marketing skal lave et opslag | Agenten henter tekst fra hjemmesiden og laver et udkast i designprogrammet |

## Hvorfor det betyder noget

**Før MCP** skulle hver kobling mellem et AI-værktøj og et system bygges særskilt. Fem AI-værktøjer og ti systemer gav 50 koblinger.

**Med MCP** bygger systemet ét MCP-stik, og alle AI-værktøjer, der forstår MCP, kan bruge det. Det gør koblinger billigere og hurtigere at lave.

MCP blev lanceret af Anthropic i november 2024. I december 2025 blev standarden givet til Agentic AI Foundation under Linux Foundation, så den styres neutralt. Den bruges i dag af bl.a. Claude, ChatGPT, Copilot, Gemini og OpenCode.

## Hvad MCP ikke gør

!!! warning "MCP bestemmer ikke, hvad AI'en må"
    MCP er et stik, ikke en sikkerhedsvagt. Har serveren et værktøj, der kan slette en ordre, kan AI'en bede om at bruge det. Hvad AI'en **må**, skal stadig styres med rettigheder, godkendelse og log. Det er [Hvad må agenten?](rettigheder.md) om.

| MCP giver | MCP giver ikke |
| --- | --- |
| En fælles måde at koble AI på et system | Styr på, hvem der må hvad |
| Aktuelle data, når spørgsmålet kommer | Garanti for, at data er rigtige |
| Mulighed for at handle i systemet | Beskyttelse mod prompt injection i de data, den henter |

## MCP og RAG

| | RAG | MCP |
| --- | --- | --- |
| **Kilden** | Dokumenter, der er lagt ind på forhånd | Et system, der spørges, når spørgsmålet kommer |
| **Data** | Ændrer sig sjældent | Kan ændre sig hvert minut |
| **Kan handle** | Nej | Ja, hvis serveren har værktøjer til det, og agenten får lov |

En løsning kan sagtens bruge begge: RAG til politikkerne og MCP til de aktuelle data.

## Prøv det

Næste side forklarer, hvad en server kan tilbyde. Derefter kobler du en rigtig MCP-server på OpenCode: Microsofts egen server til Microsoft Learn. Den søger i Microsofts officielle dokumentation, f.eks. om Excel, Teams og Outlook. Den er gratis, kræver ikke login og kan kun læse. Derfor er den god at øve på.

Næste side: [Hvad kan en server tilbyde?](server-tilbyder.md).
