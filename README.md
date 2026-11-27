# Lær RAG og MCP

Et dansk kursus i, hvordan AI får adgang til en virksomheds dokumenter (RAG) og systemer (MCP), skrevet til deltagere, der ikke er udviklere. Lavet af [Azanta](https://azanta.ai) til deltagerne på vores AI-forløb.

**Læs kurset her: https://hellstern.github.io/laer-rag-og-mcp/**

## Om repoet

Hjemmesiden er bygget med MkDocs Material. Hver gang der pushes til `main`, bygger en GitHub Action siden og lægger den på GitHub Pages.

- `mkdocs.yml`: menu og opsætning
- `docs/`: alle sider i Markdown
- `docs/stylesheets/azanta.css`: Azanta-farver
- `docs/filer/`: filer til download
- `kilder/`: kildefilerne bag zip-filerne i `docs/filer/`

Se siden lokalt:

```
pip install mkdocs-material
mkdocs serve
```

Byg zip-filerne igen efter en ændring i `kilder/`:

```
sh kilder/byg-zip.sh
```

## Kilder

Øvelserne i OpenCode bygger på den officielle dokumentation på https://opencode.ai/docs/ (OpenCode 2, november 2026), især siden om MCP-servere. Øvelserne i Claude bygger på Anthropics hjælpesider på https://support.claude.com. Kurset hænger sammen med [Lær OpenCode](https://hellstern.github.io/laer-opencode/), som bruger den samme opdigtede virksomhed.
