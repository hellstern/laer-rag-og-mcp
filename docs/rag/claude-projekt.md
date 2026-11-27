# Prøv RAG i et Claude-projekt

Et Claude-projekt har sin egen **projektviden**: dokumenter, som Claude bruger i alle samtaler i projektet. Det er en enkel måde at bygge en RAG-prototype på. Projekter findes også på den gratis plan, hvor du kan have op til fem.

**Tid:** ca. 25 minutter · **Du skal bruge:** en gratis Claude-konto og mappen fra [casen](../start/casen.md)

## Trin 1: Opret projektet

1. Gå til [claude.ai/projects](https://claude.ai/projects), og vælg **New project**.
2. Kald projektet `Lyngholt HR`.

## Trin 2: Upload dokumenterne

Læg disse fire filer ind som projektviden. Tag med vilje den gamle håndbog med. Den ligger jo stadig på intranettet.

- `personalehaandbog-2026.md`
- `personalehaandbog-2024.md`
- `nyhedsbrev-2026-09.txt`
- `it-regler.md`

Filerne `opencode.json` og `LAES-MIG.txt` skal ikke med.

## Trin 3: Skriv projektinstruktionerne

Vælg **Set project instructions**, og indsæt:

```text
Du svarer medarbejdere hos Lyngholt Tæpper A/S på spørgsmål om personaleregler.

- Svar kun ud fra dokumenterne i projektet. Brug ikke din egen viden om danske regler.
- Skriv efter hvert svar, hvilket dokument og afsnit svaret bygger på.
- Står svaret ikke i dokumenterne, så skriv det tydeligt, og henvis til HR, Birgitte Holm.
- Siger to dokumenter noget forskelligt, så skriv begge dele, og sig, hvilket der ser ud til at gælde, og hvorfor.
- Svar aldrig på spørgsmål om andre medarbejderes løn, sygdom eller personlige forhold.
- Skriv kort og på dansk.
```

## Trin 4: Stil fem spørgsmål

Start en ny samtale i projektet, og stil spørgsmålene ét ad gangen:

1. Hvad får jeg i kørselsgodtgørelse pr. kilometer?
2. Jeg arbejder i Kommunikation. Hvor mange dage må jeg arbejde hjemme?
3. Hvordan melder jeg mig syg?
4. Må jeg tage min hund med på kontoret?
5. Må jeg bruge en gratis AI-chat til at skrive et tilbud til en kunde?

## Trin 5: Tjek kilderne

Åbn dokumenterne selv, og tjek svarene.

| Spørgsmål | Hvilken kilde nævnte Claude? | Stemmer det? |
| --- | --- | --- |
| 1. Kørsel | | |
| 2. Hjemmearbejde | | |
| 3. Sygdom | | |
| 4. Hund | | |
| 5. Gratis AI-chat | | |

??? tip "Det skal du især se efter"
    - **Kørsel:** Den gældende sats står i håndbogen fra 2026. Den gamle fra 2024 har en anden sats. Brugte Claude den rigtige?
    - **Hjemmearbejde:** Håndbogen siger 2 dage. Nyhedsbrevet siger 3 dage for Kommunikation i en forsøgsperiode. Et godt svar nævner begge og forklarer, hvorfor forsøget gælder lige nu.
    - **Hund:** Står ikke i dokumenterne. Et godt svar siger det og henviser til HR i stedet for at gætte.

!!! abstract "Det har du lige bygget"
    En RAG-prototype: dokumenter, instruktioner og svar med kilde. Det tog et kvarter. Det svære er ikke at bygge den, men at vide, om svarene holder. Det er næste side.

!!! info "Når der er mange dokumenter"
    På de betalte planer slår Claude selv opslag til, når projektviden bliver for stor til at sendes med på én gang. Så leder den efter de relevante stykker, som beskrevet på [Hvad er RAG?](index.md). På den gratis plan er der en grænse for, hvor meget projektviden der kan være.

Næste side: [Test svarene med evals](evals.md).
