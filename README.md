# ChristmasWallpaper

Animerade skärmsläckare för tv:n.

| Scen | Fil | Öppna |
| --- | --- | --- |
| Nordpolen: en by strax före gryningen, med tomte, tomtemor, nissar, renar, norrsken, polarexpress och ett trettiotal slumpade händelser | `index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ |
| Skidorten: ett helt dygn på 24 minuter, med liftar, slalomtävling, fackeltåg, fyrverkeri, snökanoner och pistmaskiner | `ski-resort/index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ski-resort/ |

Varje scen är en enda fil, utan beroenden och utan byggsteg. Filerna går också att öppna direkt från disk, utan nätverk.

## Tangenter

### Nordpolen

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| N eller högerpil | Nästa händelse |
| T | Kör tåget |
| B | Bocken brinner (om inget annat händer på planen just då) |

### Skidorten

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| Vänsterpil och högerpil | 15 sekunder bakåt eller framåt |
| Mellanslag | Paus |
| T | Visar eller döljer tidsmarkören |

Lägg till `?t=296` i adressen för att börja vid en viss sekund, eller `?speed=4` för att spela snabbare.

## Publicering

Varje push till `main` publiceras till GitHub Pages via `.github/workflows/pages.yml`.

## Licens

[MIT](LICENSE). Fri att använda, ändra och sprida, så länge upphovsraden (Magnus Tjerneld) följer med.
