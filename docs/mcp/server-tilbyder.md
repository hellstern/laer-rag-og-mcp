# Hvad kan en server tilbyde?

En MCP-server kan tilbyde tre slags ting. Forskellen ligger i, **hvem der bestemmer**, hvornår de bruges. Det er det vigtigste at forstå, når du skal vurdere, hvad en server må.

| | Hvad det er | Hvem bestemmer | Eksempel hos Havegrej |
| --- | --- | --- | --- |
| **Værktøjer** (tools) | Handlinger: slå op, opret, send | **Modellen.** Den vælger selv, hvornår et værktøj skal bruges | `find_ordrer`, `send_kundemail` |
| **Ressourcer** (resources) | Data, der kun kan læses: en fil, et skema, en liste | **Programmet.** Det, eller du, vælger, hvad der skal med som baggrund | Listen over ordrestatusser, FAQ'en om levering |
| **Prompts** | Færdige skabeloner til en bestemt opgave | **Dig.** Du vælger dem selv, ofte med `/` | `/besvar-pakkemail` med ordrenummeret som input |

## Værktøjer: modellen bestemmer

Værktøjer er det, de fleste MCP-servere tilbyder, og det er dem, du har prøvet i kurset. Hvert værktøj har et navn, en beskrivelse og en liste over, hvad det skal have med, f.eks. et ordrenummer. Modellen læser beskrivelsen og beslutter selv, om og hvornår værktøjet skal bruges.

Fordi modellen bestemmer, skal programmet give dig kontrollen tilbage. Det er [Hvad må agenten?](rettigheder.md) om.

## Ressourcer: programmet bestemmer

En ressource er data, som serveren stiller til rådighed, f.eks. et dokument eller beskrivelsen af en database. Ressourcer kan kun læses. Programmet, eller du, vælger, hvilke der skal med som baggrund til modellen.

Ressourcer minder om [RAG](../rag/index.md): data, der lægges ved, før modellen svarer. Forskellen er, at de hentes fra systemet, når de skal bruges, og derfor altid er de nyeste.

## Prompts: du bestemmer

En prompt er en færdig skabelon, som serveren tilbyder, f.eks. "Besvar en pakkemail". Du vælger den selv, typisk ved at skrive `/` og vælge fra en liste, og udfylder de felter, den beder om. Prompts minder om de [skills](https://hellstern.github.io/laer-skills/), du kender fra forløbet: en fast måde at løse en bestemt opgave på.

!!! note "Ikke alle programmer bruger alle tre"
    Værktøjer virker i alle programmer, der forstår MCP. Ressourcer og prompts vises forskelligt, og nogle programmer bruger dem slet ikke. Tjek dokumentationen for det program, kunden bruger.

## Flere servere sammen

Den rigtige styrke kommer, når flere servere arbejder sammen. I [demoen](demo.md) bruger agenten to servere til én opgave:

1. **Ordresystemet** (værktøj, læse): Hvilke ordrer er sendt for over fem dage siden og stadig ikke leveret?
2. **Browseren** (værktøjer, handle i browseren): Hvad siger fragtfirmaet om hver pakke?
3. **Ordresystemet** (værktøj, handle): Send en mail til kunden. Her stopper rettigheden agenten og spørger dig.

Med en prompt fra serveren kunne hele forløbet startes med én kommando, f.eks. `/tjek-forsinkede-pakker`, og med en ressource kunne FAQ'en om levering komme med som baggrund, så mailene følger Havegrejs egne regler.

!!! example "Øvelse: Sortér"
    Hvilken slags er hver af disse? Værktøj, ressource eller prompt?

    1. "Opret en sag i helpdesk-systemet"
    2. Personalehåndbogen fra Lyngholt
    3. "/ugerapport" med en uge som input
    4. "Slå medarbejderens feriesaldo op"
    5. Listen over kundekategorier i CRM

??? tip "Løsning"
    1. Værktøj, der handler. Modellen bestemmer, så den bør kræve godkendelse
    2. Ressource. Data, der kun læses
    3. Prompt. Du vælger den selv
    4. Værktøj, der læser. Men det er personoplysninger, så det skal kun vise den, der spørger
    5. Ressource. Fast data, der kan lægges ved som baggrund

Næste side: [Kobl en MCP-server på OpenCode](opencode.md).
