# Kom i gang: dokumenter eller systemer?

En AI-løsning hos en kunde skal næsten altid bruge noget, modellen ikke kender i forvejen. Det første spørgsmål er derfor: Skal den kunne **læse noget**, eller skal den kunne **slå op og gøre noget**?

![Modellen i midten. Til venstre RAG: dokumenter, som modellen læser og citerer. Til højre MCP: systemer, som modellen slår op i og måske handler i. Rettigheder og godkendelse styrer begge dele.](../billeder/rag-og-mcp.svg)

## RAG: svar ud fra dokumenterne

**RAG** står for retrieval-augmented generation. På dansk: svar med opslag. Når der kommer et spørgsmål, finder løsningen de relevante stykker i virksomhedens dokumenter og giver dem til modellen sammen med spørgsmålet. Modellen svarer ud fra dem og kan vise, hvor svaret står.

Eksempel: En medarbejder spørger, hvor mange dage hun må arbejde hjemme. Svaret kommer fra personalehåndbogen, med henvisning til afsnittet.

## MCP: adgang til systemerne

**MCP** står for Model Context Protocol. Det er en åben standard for, hvordan en AI kobles til et system. En **MCP-server** er stikket på systemets side. Den fortæller AI'en, hvilke værktøjer systemet har, f.eks. "søg i dokumentationen" eller "slå en ordre op". AI'en beder om at bruge et værktøj, og programmet omkring den udfører det.

Eksempel: En medarbejder spørger, hvor hans ordre er. AI'en slår ordren op i ordresystemet via en MCP-server og svarer ud fra de aktuelle data.

## Hvornår bruger man hvad?

| Situation | Brug | Hvorfor |
| --- | --- | --- |
| Svaret står i en håndbog, en politik eller en vejledning | RAG | Dokumenterne ændrer sig sjældent, og svaret skal kunne findes i dem |
| Svaret afhænger af data, der ændrer sig hele tiden | MCP | Data skal hentes, når spørgsmålet kommer, ikke kopieres ind på forhånd |
| AI'en skal gøre noget, f.eks. oprette en sag | MCP, med godkendelse | Kun et system kan udføre handlingen. Og nogen skal bestemme, hvad den må |
| Både og | RAG og MCP | F.eks. en returpolitik fra håndbogen og ordrens status fra systemet |

!!! abstract "Hvad du skal tage med"
    RAG og MCP løser ikke det samme. RAG giver viden. MCP giver adgang. Ingen af dem bestemmer, hvad AI'en **må**. Det skal stadig designes med rettigheder, godkendelse og log.

!!! example "Tjek dig selv"
    Placér de tre ønsker. RAG, MCP eller begge?

    1. "Medarbejderne skal kunne spørge om reglerne for kørsel."
    2. "Sælgerne skal kunne se, hvor meget en kunde har købt i år."
    3. "Når en kunde spørger om levering, skal svaret bygge på både leveringsbetingelserne og ordrens status."

??? tip "Forslag"
    1 er RAG: reglerne står i et dokument. 2 er MCP: tallet ligger i et system og ændrer sig. 3 er begge: betingelserne står i et dokument, og status ligger i et system.

Næste side: [Casen: Lyngholt Tæpper](casen.md).
