#!/bin/sh
# Bygger zip-filerne i docs/filer ud fra mapperne i kilder/. Kør fra repoets rod.
set -e
cd kilder
rm -f ../docs/filer/lyngholt-personalehaandbog.zip ../docs/filer/mcp-eksempel.zip ../docs/filer/mcp-demo-havegrej.zip ../docs/filer/samleopgave-fjordvask.zip ../docs/filer/samleopgave-solskin.zip
zip -qr ../docs/filer/lyngholt-personalehaandbog.zip lyngholt-personalehaandbog
zip -qr ../docs/filer/mcp-eksempel.zip mcp-eksempel
zip -qr ../docs/filer/samleopgave-fjordvask.zip fjordvask -x "fjordvask/dagsplaner/*" "fjordvask/.opencode/*"
zip -qr ../docs/filer/samleopgave-solskin.zip solskin -x "solskin/udkast/*" "solskin/refusioner/*" "solskin/.opencode/skills/indbakke/SKILL.md" "solskin/.opencode/agents/*"
zip -qr ../docs/filer/mcp-demo-havegrej.zip mcp-demo-havegrej -x "mcp-demo-havegrej/udbakke/*" "mcp-demo-havegrej/.playwright-mcp/*"
echo "ok"
