# Dine data

RAG og MCP handler om at give AI adgang til en virksomheds data. Derfor er det her, man skal være mest forsigtig.

## På kurset

Alle filer i kurset er opdigtede. Du må gerne bruge gratis tjenester, f.eks. en gratis Claude-konto og de gratis modeller i OpenCode.

!!! warning "Reglen på kurset"
    Behandl alt, hvad du lægger ind i en gratis AI-tjeneste, som om andre kan læse det. Læg aldrig dokumenter ind, der indeholder:

    - Personoplysninger, f.eks. navne, CPR-numre, adresser eller helbredsoplysninger
    - Kundedata eller oplysninger fra en virksomhed, du er i praktik hos
    - Adgangskoder, API-nøgler eller andre hemmeligheder

De gratis modeller i OpenCode har forskellige vilkår for, hvad der sker med dine data. Se [Modeller og dine data](https://hellstern.github.io/laer-opencode/start/modeller-og-data/) i Lær OpenCode.

## Hos en kunde

Hos en kunde er spørgsmålene om data en del af opgaven, ikke en detalje:

| Spørgsmål | Hvorfor det betyder noget |
| --- | --- |
| Hvor behandles data, og gemmes de? | Dokumenter og opslag sendes til modellen. Kunden skal vide, hvor de ender |
| Hvem må se svarene? | Er en løsning bygget på HR-dokumenter, må den ikke svare om løn til alle |
| Hvem ejer dokumenterne og systemerne? | Ejeren skal holde dem opdaterede og godkende adgangen |
| Er der en databehandleraftale? | Kræves, når en leverandør behandler personoplysninger for kunden |

!!! info "MCP gør det større"
    Med RAG ser AI'en de dokumenter, I har valgt. Med MCP kan den slå op i et helt system. Alt, hvad den slår op, sendes til modellen. Derfor skal adgangen være så smal som muligt. Det handler [Hvad må agenten?](../mcp/rettigheder.md) om.

Bruger du OpenCode, så læs [Filen opencode.json](opencode-json.md) først.

Næste side: [Hvad er RAG?](../rag/index.md).
