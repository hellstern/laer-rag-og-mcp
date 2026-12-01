# Når dokumenterne er problemet

I øvelserne har du set, at de fleste fejl ikke kom fra AI'en, men fra dokumenterne: en gammel håndbog, der ikke er slettet, og et nyhedsbrev, der siger noget andet end håndbogen. Sådan er det også hos kunderne.

## Fem typiske problemer

| Problem | Hos Lyngholt | Hvad du anbefaler kunden |
| --- | --- | --- |
| **Gamle versioner** | Håndbogen fra 2024 ligger stadig på intranettet | Kun den gældende version må være med. Den gamle arkiveres |
| **Dokumenter, der er uenige** | Nyhedsbrevet ændrer reglen for én afdeling | Ændringer skrives ind i håndbogen, ikke kun i et nyhedsbrev |
| **Ingen ejer** | Den gamle håndbog har ikke en navngiven ejer | Hvert dokument har en ejer og en dato for næste gennemgang |
| **Huller** | Intet om hunde, parkering eller cykler | Spørgsmål, løsningen ikke kan svare på, samles og sendes til ejeren |
| **Følsomt indhold** | Ingen her, men lønsedler ligger tit i samme mappe | Kun dokumenter, alle brugerne må se, kommer med |

## Spørgsmål til kunden, før du bygger

1. Hvilke dokumenter skal løsningen svare ud fra, og hvilke skal ikke med?
2. Hvem ejer hvert dokument, og hvem holder det opdateret?
3. Hvor ofte ændres de, og hvordan kommer en ny version ind i løsningen?
4. Hvem må bruge løsningen, og må de alle se alt i dokumenterne?
5. Hvad skal løsningen gøre, når dokumenterne ikke svarer?

!!! abstract "Prototype eller drift?"
    En prototype i et Claude-projekt eller i OpenCode viser, at idéen virker på kundens egne dokumenter. I drift skal der også være styr på adgang, opdatering af dokumenterne, log over svar, og hvem der retter, når noget er forkert. Det er IT's og dokumentejerens opgave, men konsulenten skal kunne pege på det.

!!! example "Øvelse: Skriv tre linjer til Birgitte"
    Birgitte Holm, HR-chef hos Lyngholt, spørger: "Kan vi sætte det her i drift efter sommerferien?" Skriv tre linjer, du ville svare hende, ud fra det, du har set i øvelserne. Nævn mindst ét problem i dokumenterne og ét tal fra dine evals.

## Det har du lært i del 2

- RAG betyder svar ud fra kundens egne dokumenter, med kilde
- En prototype kan bygges på et kvarter i et Claude-projekt eller i OpenCode
- Evals med forventede svar skrevet på forhånd viser, om løsningen holder
- Fejlen ligger ofte i dokumenterne, og det er kundens ansvar at have styr på dem

Vil du prøve mere, så tag [Ekstra opgaver til RAG](ekstra-opgaver.md).

Næste del: [Hvad er MCP?](../mcp/index.md).
