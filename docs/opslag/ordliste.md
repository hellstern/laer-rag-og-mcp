# Ordliste

| Begreb | Forklaring |
| --- | --- |
| **API** | En måde, programmer taler sammen på. Et program spørger på en adresse og får data tilbage i et fast format. Mange MCP-servere er bygget oven på et API |
| **Code Mode** | OpenCodes standardmåde at bruge MCP-servere på. Agenten skriver et lille stykke kode, der kalder serverens værktøjer, og kører det med værktøjet **Execute**. Slås fra pr. server med `"codemode": false`, så værktøjerne vises hver for sig |
| **Connector** | Claudes navn for en kobling via MCP |
| **Elicitation** | Når en MCP-server stopper og beder brugeren om at bekræfte noget eller udfylde en lille formular. Må aldrig bruges til adgangskoder |
| **Eval** | En test med et spørgsmål og et forventet svar, skrevet før testen køres |
| **Fjern server** | En MCP-server, der ligger på nettet og bruges af mange. Kræver ofte login. I `opencode.json` `"type": "remote"` |
| **Host** | Det AI-program, der bruger MCP-servere, f.eks. OpenCode eller Claude |
| **Indbygget browser** | Browseren i panelet i OpenCodes app. Agenten styrer den med værktøjer, der hedder `browser_...`. Går i øjeblikket uden om rettighederne og slås fra med `"plugin": ["-opencode.browser"]` |
| **Kontekst** | Alt det, modellen får med, når den skal svare: instruktioner, samtalen og dokumenter |
| **Lokal server** | En MCP-server, der kører på din egen computer med dine rettigheder. I `opencode.json` `"type": "local"` |
| **MCP** | Model Context Protocol. En åben standard for at koble AI på systemer og data |
| **MCP Apps** | En udvidelse af MCP, hvor en server kan vise et interaktivt skærmbillede i samtalen, f.eks. et kort eller en formular |
| **MCP Registry** | Det officielle katalog over offentlige MCP-servere. Viser, hvor en server findes, men tjekker ikke koden |
| **MCP-klient** | En forbindelse i programmet til én MCP-server. I daglig tale bruges ordet også om selve programmet |
| **MCP-server** | Stikket på systemets side. Fortæller AI'en, hvilke værktøjer systemet har |
| **OAuth** | En måde at logge ind på, hvor du godkender adgangen hos tjenesten selv, uden at give AI'en din adgangskode |
| **Projektviden** | Dokumenter, et Claude-projekt bruger i alle samtaler i projektet |
| **Prompt (MCP)** | En færdig skabelon, som en MCP-server tilbyder. Brugeren vælger den selv, ofte med `/` |
| **Prompt injection** | Tekst i et dokument eller i data, der prøver at give AI'en ordrer |
| **RAG** | Retrieval-augmented generation. Svar ud fra egne dokumenter, med opslag |
| **Ressource** | Data fra en MCP-server, der kun kan læses, f.eks. et dokument. Programmet eller brugeren vælger, hvad der kommer med |
| **Rettighed** | En regel i programmet, der bestemmer, hvad agenten må. I OpenCode `allow`, `ask` eller `deny`. Den sikre måde er at forbyde alt først og derefter tillade det nødvendige |
| **Skill** | En mappe med en SKILL.md, der beskriver, hvordan en bestemt opgave løses. Agenten henter den, når opgaven passer til dens description |
| **Tilladelsesliste** | Rettigheder, der forbyder alt og kun tillader det, der står på listen. Nye værktøjer er forbudt, indtil nogen giver lov |
| **Værktøj** | Noget, AI'en kan bede programmet om at gøre, f.eks. søge, læse eller oprette. Modellen vælger selv, hvornår det bruges |
