# MCP hos kunden

Når en kunde siger "kan den ikke bare slå det op i vores system?", er svaret ofte ja, med MCP. Men det er sjældent "bare". En kobling til et rigtigt system kræver IT, tid og beslutninger om, hvad AI'en må. Som konsulent skal du kunne forklare det og sætte en pris på det.

## Findes der en MCP-server?

| Situation | Hvad det betyder |
| --- | --- |
| **Leverandøren har en færdig MCP-server** | Hurtigst. Men tjek, hvilke værktøjer den har, og om den kan begrænses til kun at læse |
| **Systemet har et API, men ingen MCP-server** | En server skal bygges oven på API'et. Det er udviklerarbejde |
| **Systemet har hverken API eller MCP** | Dyrt eller umuligt. Ofte er RAG på et udtræk et bedre første skridt |

## Find og vurdér en server

**Hvor leder du?**

| Sted | Hvad det er |
| --- | --- |
| **Leverandøren selv** | Start altid her. En server fra leverandøren følger med, når systemet ændres |
| [MCP Registry](https://registry.modelcontextprotocol.io/) | Det officielle katalog over offentlige MCP-servere. Det er stadig en prøveudgave |
| [Listen over MCP-servere](https://github.com/modelcontextprotocol/servers) | Eksempelservere fra folkene bag MCP og links til mange andre |

!!! warning "Med i kataloget er ikke det samme som sikker"
    MCP Registry gemmer kun oplysninger om, hvor en server ligger, ikke selve koden. Kataloget tjekker, at navnet tilhører den, der har lagt serveren op, f.eks. en bestemt GitHub-konto eller et bestemt domæne. Men det scanner ikke koden for sikkerhedsfejl. Det overlades til andre.

**Tjekliste, før du foreslår en server til en kunde**

- [ ] Hvem står bag? Leverandøren selv, et kendt firma eller en ukendt person?
- [ ] Bliver den vedligeholdt? Se, hvornår den sidst er opdateret. En arkiveret server får ingen sikkerhedsrettelser
- [ ] Hvilke værktøjer har den? Kun læse, eller også skrive og handle? Kan de slås fra enkeltvis?
- [ ] Lokal eller fjern? En lokal server kører med brugerens rettigheder på deres computer. En fjern server får kundens data sendt over nettet
- [ ] Hvilket login? Får serveren kun de rettigheder, den skal bruge, eller adgang til alt?
- [ ] Kan versionen låses, så den ikke ændrer sig uden varsel?

!!! example "Eksempel: En arkiveret server"
    I listen over MCP-servere ligger en mappe med arkiverede servere, f.eks. EverArt, der laver billeder. De var engang eksempler fra folkene bag MCP, men bliver ikke længere vedligeholdt. Arkivet skriver selv, at der ikke gives nogen sikkerhedsgarantier. Sådan en server skal ikke ind hos en kunde, selv om den stadig kan installeres.

## Spørgsmål til kundens IT

Lov aldrig en kobling, før IT har svaret på disse spørgsmål:

1. **Adgang:** Hvilke systemer må AI'en læse fra, og hvilke må den skrive i?
2. **Login:** Logger AI'en ind som den enkelte medarbejder, eller med en fælles konto? Hvem kan den så se data for?
3. **Data:** Hvilke data sendes til modellen, når den slår op? Er der personoplysninger?
4. **Log:** Bliver det logget, hvad AI'en slog op og gjorde? Hvem læser loggen?
5. **Sluk:** Hvem kan slukke koblingen, hvis noget går galt?
6. **Drift:** Hvem retter fejl, når systemet eller serveren ændres?
7. **Mindste rettighed:** Får koblingen kun de rettigheder, den skal bruge, f.eks. "læs ordrer", eller får den adgang til alt i systemet? Jo bredere adgang, jo mere kan gå galt, hvis login eller agent bliver misbrugt.

## Hvad driver prisen?

En kobling via MCP er ikke en fast pris. Disse ting gør den dyrere eller billigere:

| Billigere | Dyrere |
| --- | --- |
| Der findes en færdig MCP-server | Serveren skal bygges |
| Kun læseadgang | AI'en skal kunne skrive eller handle |
| Én fælles, begrænset konto | Login pr. medarbejder |
| Rettigheder til præcis den opgave | Brede rettigheder, der skal begrænses bagefter |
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
