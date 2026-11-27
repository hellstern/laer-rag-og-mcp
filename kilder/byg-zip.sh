#!/bin/sh
# Bygger zip-filerne i docs/filer ud fra mapperne i kilder/. Kør fra repoets rod.
set -e
cd kilder
rm -f ../docs/filer/lyngholt-personalehaandbog.zip ../docs/filer/mcp-eksempel.zip
zip -qr ../docs/filer/lyngholt-personalehaandbog.zip lyngholt-personalehaandbog
zip -qr ../docs/filer/mcp-eksempel.zip mcp-eksempel
echo "ok"
