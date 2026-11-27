# Hvad er RAG?

**RAG** betyder, at AI'en svarer ud fra virksomhedens egne dokumenter i stedet for kun ud fra det, modellen har lært. Forkortelsen står for retrieval-augmented generation. På dansk: svar med opslag.

![RAG i tre trin. 1: Et spørgsmål kommer ind. 2: Løsningen finder de relevante stykker i dokumenterne. 3: Modellen får spørgsmålet og stykkerne og skriver et svar med henvisning til, hvor det står.](../billeder/rag-flow.svg)

## Sådan virker det

1. **Spørgsmålet kommer ind.** F.eks. "Hvad får jeg for kørsel i egen bil?"
2. **Opslaget.** Løsningen finder de stykker af dokumenterne, der passer til spørgsmålet. Her: afsnittet om kørsel i personalehåndbogen.
3. **Svaret.** Modellen får spørgsmålet og stykkerne og skriver et svar ud fra dem. Et godt svar viser, hvilket dokument og afsnit det bygger på.

Når der kun er få dokumenter, behøver løsningen ikke at lede. Så kan alle dokumenterne lægges ind til modellen på én gang. Det er den enkle udgave af RAG, og det er den, du prøver på kurset. Med tusindvis af sider skal løsningen først finde de rigtige stykker, ellers bliver det for dyrt og for langsomt. Princippet er det samme.

## Hvad RAG løser, og hvad det ikke løser

| RAG løser | RAG løser ikke |
| --- | --- |
| Modellen kan svare på noget, den ikke er trænet på | Er dokumenterne gamle, uklare eller uenige, bliver svaret det også |
| Svaret kan vise, hvor det står | Modellen kan stadig digte, især når dokumenterne ikke svarer |
| Dokumenterne kan opdateres, uden at modellen ændres | Nogen skal eje dokumenterne og holde dem opdaterede |
| | Den, der må se løsningen, kan se alt i dokumenterne |

!!! abstract "Det vigtigste"
    En RAG-løsning er aldrig bedre end dokumenterne. Konsulentens første spørgsmål er derfor ikke "hvilken AI?", men "hvilke dokumenter, og hvem ejer dem?".

## Tre måder at bygge det på

| Måde | Hvor | Til |
| --- | --- | --- |
| **Projekt med projektviden** | F.eks. et Claude-projekt | Hurtig prototype. Du uploader dokumenterne og skriver instruktioner |
| **Agent med en mappe** | F.eks. OpenCode | Prototype, hvor agenten læser filerne i en mappe og kan skrive svar til en fil |
| **Færdig løsning i drift** | Bygget af IT eller en leverandør | Mange dokumenter, mange brugere, adgangsstyring, log og opdatering |

De to første kan du bygge selv på en time. Den tredje kræver IT. Som konsulent skal du kunne vise de to første og forklare, hvad der skal til for at komme fra prototype til drift.

## Prøv det

Vælg ét af de to spor. De bruger de samme dokumenter og de samme spørgsmål, så du kan sammenligne bagefter.

<div class="grid" markdown>

<div class="kort" markdown>
[Spor A: Claude-projekt](claude-projekt.md)

Upload håndbogen som projektviden, og stil spørgsmål. Ca. 25 minutter.
</div>

<div class="kort" markdown>
[Spor B: OpenCode](opencode.md)

Læg håndbogen i en mappe, og lad agenten svare ud fra filerne. Ca. 25 minutter.
</div>

</div>

Bagefter tester du svarene i [Test svarene med evals](evals.md).
