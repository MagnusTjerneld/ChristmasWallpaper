# ChristmasWallpaper

Animerade skärmsläckare för tv:n.

| Scen | Fil | Öppna |
| --- | --- | --- |
| Nordpolen: en by strax före gryningen, med tomte, tomtemor, nissar, renar, norrsken, polarexpress och ett trettiotal slumpade händelser | `index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ |
| Skidorten: ett helt dygn på 24 minuter, med liftar, slalomtävling, fackeltåg, fyrverkeri, snökanoner och pistmaskiner | `ski-resort/index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ski-resort/ |
| Nyårsafton: en nordisk hamnstad från 23:45 till småtimmarna på 21 och en halv minut, med folkfest, nedräkning, fyrverkeri, båtar och norrsken | `new-year/index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/new-year/ |

Varje scen är en enda fil, utan beroenden och utan byggsteg. Filerna går också att öppna direkt från disk, utan nätverk.

## Tangenter

### Nordpolen

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| N eller högerpil | Nästa händelse |
| T | Kör tåget |
| B | Bocken brinner (om inget annat händer på planen just då) |

### Skidorten och Nyårsafton

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| Vänsterpil och högerpil | 15 sekunder bakåt eller framåt |
| Mellanslag | Paus |
| T | Visar eller döljer tidsmarkören |

Lägg till `?t=296` i adressen för att börja vid en viss sekund, eller `?speed=4` för att spela snabbare.

## Nyårsafton som nedräkning

Scenen börjar 23:45:00 och går i verklig tid fram till tolvslaget, som kommer exakt 15:00 in. Starta den alltså 23:45:00 på nyårsafton, så stämmer klockan.

## Publicering

Varje push till `main` publiceras till GitHub Pages via `.github/workflows/pages.yml`.

## Licens

[MIT](LICENSE). Fri att använda, ändra och sprida, så länge upphovsraden (Magnus Tjerneld) följer med.
