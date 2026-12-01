# MCP hos kunden

Når en kunde siger "kan den ikke bare slå det op i vores system?", er svaret ofte ja, med MCP. Men det er sjældent "bare". En kobling til et rigtigt system kræver IT, tid og beslutninger om, hvad AI'en må. Som konsulent skal du kunne forklare det og sætte en pris på det.

## Findes der en MCP-server?

| Situation | Hvad det betyder |
| --- | --- |
| **Leverandøren har en færdig MCP-server** | Hurtigst. Men tjek, hvilke værktøjer den har, og om den kan begrænses til kun at læse |
| **Systemet har et API, men ingen MCP-server** | En server skal bygges oven på API'et. Det er udviklerarbejde |
| **Systemet har hverken API eller MCP** | Dyrt eller umuligt. Ofte er RAG på et udtræk et bedre første skridt |

## Spørgsmål til kundens IT

Lov aldrig en kobling, før IT har svaret på disse spørgsmål:

1. **Adgang:** Hvilke systemer må AI'en læse fra, og hvilke må den skrive i?
2. **Login:** Logger AI'en ind som den enkelte medarbejder, eller med en fælles konto? Hvem kan den så se data for?
3. **Data:** Hvilke data sendes til modellen, når den slår op? Er der personoplysninger?
4. **Log:** Bliver det logget, hvad AI'en slog op og gjorde? Hvem læser loggen?
5. **Sluk:** Hvem kan slukke koblingen, hvis noget går galt?
6. **Drift:** Hvem retter fejl, når systemet eller serveren ændres?

## Hvad driver prisen?

En kobling via MCP er ikke en fast pris. Disse ting gør den dyrere eller billigere:

| Billigere | Dyrere |
| --- | --- |
| Der findes en færdig MCP-server | Serveren skal bygges |
| Kun læseadgang | AI'en skal kunne skrive eller handle |
| Én fælles, begrænset konto | Login pr. medarbejder |
| Ingen personoplysninger | Personoplysninger, der kræver ekstra sikring |
| Ét system | Flere systemer, der skal spille sammen |
| IT er klar og har tid | IT skal først afklare sikkerhed og drift |

!!! abstract "Sådan foreslår du det"
    Del det op i faser. **Fase 1** er en løsning uden kobling, f.eks. RAG på dokumenterne med et menneske, der godkender. **Fase 2** er læseadgang til ét system via MCP, når fase 1 har vist sin værdi, og IT har svaret på spørgsmålene. Skriveadgang kommer først, når loggen viser, at læseadgangen virker.

!!! example "Øvelse: Tre linjer til kunden"
    Birgitte Holm, HR-chef hos Lyngholt, spørger: "Kan løsningen ikke også slå op i vores lønsystem, så den kan svare på, hvor mange feriedage jeg har tilbage?"

    Skriv tre linjer til hende:

    1. Hvad det ville kræve
    2. Hvilke to spørgsmål du ville stille IT først
    3. Hvad du foreslår som første skridt

??? tip "Forslag"
    1. Det kræver en kobling til lønsystemet, enten via leverandørens MCP-server eller en, der skal bygges. Løsningen skal logge ind som den enkelte medarbejder, så man kun ser sine egne feriedage.
    2. Har lønsystemets leverandør en MCP-server eller et API? Kan adgangen begrænses til kun at læse feriesaldo for den, der spørger?
    3. Start med håndbogen via RAG, og lad løsningen henvise til lønsystemet for saldoen. Tag koblingen som fase 2, når IT har svaret.

## Det har du lært i del 3

- MCP er en fælles standard for at koble AI på systemer
- En MCP-server tilbyder værktøjer. AI'en beder om dem, og programmet udfører dem
- MCP bestemmer ikke, hvad AI'en må. Det gør rettigheder og godkendelse
- En kobling hos en kunde kræver svar fra IT, før den kan prissættes og loves

Vil du prøve mere, så tag [Ekstra opgaver til MCP](ekstra-opgaver.md).
