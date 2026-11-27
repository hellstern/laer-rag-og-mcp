# Hvad er MCP?

**MCP** står for Model Context Protocol. Det er en åben standard for, hvordan en AI kobles til systemer og data. Tænk på det som en fælles stikkontakt: Et system, der har et MCP-stik, kan bruges af alle AI-værktøjer, der forstår MCP.

![Til venstre AI-værktøjer som Claude, OpenCode og Copilot. I midten MCP som fælles stik. Til højre MCP-servere for systemer som dokumentation, kalender og ordresystem. Hver server tilbyder værktøjer. AI'en beder om et værktøj, og programmet udfører det.](../billeder/mcp-stik.svg)

## De tre dele

| Del | Hvad det er | Eksempel |
| --- | --- | --- |
| **MCP-klient** | Det AI-program, du bruger | OpenCode, Claude, Copilot |
| **MCP-server** | Stikket på systemets side. Fortæller, hvilke værktøjer systemet har | Microsoft Learn-serveren, en server til et ordresystem |
| **Værktøjer** | Det, serveren kan gøre for AI'en | "Søg i dokumentationen", "slå en ordre op", "opret en sag" |

Når du stiller et spørgsmål, kan AI'en se, hvilke værktøjer der findes. Har den brug for et, beder den om det. Programmet udfører værktøjet og giver svaret tilbage til AI'en. Modellen udfører altså aldrig selv noget. Den beder om det.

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

På næste side kobler du en rigtig MCP-server på OpenCode: Microsofts egen server til Microsoft Learn. Den søger i Microsofts officielle dokumentation, f.eks. om Excel, Teams og Outlook. Den er gratis, kræver ikke login og kan kun læse. Derfor er den god at øve på.

Næste side: [Kobl en MCP-server på OpenCode](opencode.md).
