# Lær RAG og MCP

**Et praktisk kursus i, hvordan AI får adgang til en virksomheds dokumenter og systemer. Skrevet til dig, der ikke er udvikler.**

En sprogmodel ved kun det, den har lært. Den kender ikke kundens personalehåndbog, prisliste eller ordresystem. Skal den svare på spørgsmål om virksomheden eller gøre noget i dens systemer, skal den have adgang. Der er to måder at give den adgang på:

| | RAG | MCP |
| --- | --- | --- |
| **Giver adgang til** | Dokumenter: håndbøger, politikker, vejledninger | Systemer: ordresystem, kalender, dokumentation, databaser |
| **Agenten kan** | Læse og citere | Slå op og, hvis den får lov, handle |
| **Spørgsmålet til kunden** | Hvilke dokumenter, og hvem holder dem opdateret? | Hvilke systemer må den læse i, og hvilke må den skrive i? |

[Start her](start/index.md){ .md-button .md-button--primary }
[Gå direkte til RAG](rag/index.md){ .md-button }
[Gå direkte til MCP](mcp/index.md){ .md-button }

## Hvad du kan efter kurset

- Forklare RAG og MCP for en direktør, uden fagord
- Bygge en lille RAG-løsning i et Claude-projekt eller i OpenCode og vise, hvor svaret står
- Teste svarene med evals, hvor det forventede svar er skrevet på forhånd
- Se, hvornår fejlen ligger i dokumenterne og ikke i AI'en
- Koble en MCP-server på OpenCode og styre, hvad agenten må med den
- Stille de rigtige spørgsmål til kundens IT, før der bliver lovet en kobling
- Bygge en agent, der bruger dokumenter, en API, en MCP-server og en skill på én gang

## Kursets opbygning

<div class="grid" markdown>

<div class="kort" markdown>
[1. Kom i gang](start/index.md)

Forskellen på RAG og MCP, casen og dine data. Ca. 15 minutter.
</div>

<div class="kort" markdown>
[2. RAG](rag/index.md)

Svar ud fra virksomhedens egne dokumenter. Prøv det i Claude eller OpenCode, og test svarene. Ca. 1½ time.
</div>

<div class="kort" markdown>
[3. MCP](mcp/index.md)

Kobl AI'en til et system. Prøv det i OpenCode, styr rettighederne, og forbered samtalen med IT. Ca. 1½ time.
</div>

<div class="kort" markdown>
[4. Samleopgaver](samleopgave/index.md)

RAG, API, MCP og en skill i én opgave. [Fjordvask](samleopgave/index.md): en agent, der lægger morgendagens plan for et vaskeri. [Solskin](samleopgave/solskin.md): en agent med to subagenter, der svarer gæsterne på en campingplads. Ca. 2 timer for Fjordvask og 2½ time for Solskin.
</div>

<div class="kort" markdown>
[5. Opslag](opslag/index.md)

Ordliste, fejlfinding og kilder.
</div>

</div>

Del 2 og 3 kan tages hver for sig. Begge bruger den samme opdigtede virksomhed, [Lyngholt Tæpper](start/casen.md), som du måske kender fra [Lær OpenCode](https://hellstern.github.io/laer-opencode/).

!!! tip "Det skal du bruge"
    - En gratis konto hos [Claude](https://claude.ai) til øvelserne i et Claude-projekt
    - [OpenCode](https://opencode.ai/download) til øvelserne i OpenCode. Har du ikke brugt det før, så start med [Installér OpenCode](https://hellstern.github.io/laer-opencode/start/installer/) i Lær OpenCode

    Du kan nøjes med det ene af de to i del 2. Del 3 bruger OpenCode.

!!! warning "Inden du går i gang"
    Skriv aldrig personoplysninger, kundedata eller fortrolige oplysninger ind i en gratis AI-tjeneste. Læs [Dine data](start/data.md), før du arbejder med rigtige dokumenter.

!!! info "Om kurset"
    Kurset er skrevet af Azanta til deltagerne på vores AI-forløb. Øvelserne i OpenCode bygger på den officielle dokumentation på [opencode.ai/docs](https://opencode.ai/docs/) og er skrevet til OpenCode 2. Programmerne ændrer sig hurtigt, så knapper og menuer kan se lidt anderledes ud i din version.
