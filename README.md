# ChristmasWallpaper

Animerade skärmsläckare för tv:n.

| Scen | Fil | Öppna |
| --- | --- | --- |
| Nordpolen: en by strax före gryningen, med tomte, tomtemor, nissar, renar, norrsken, polarexpress och ett trettiotal slumpade händelser | `index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ |
| Skidorten: ett helt dygn på 24 minuter, med liftar, slalomtävling, fackeltåg, fyrverkeri, snökanoner och pistmaskiner | `ski-resort/index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/ski-resort/ |
| Nyårsafton: en nordisk hamnstad från 23:45 till småtimmarna på 21 och en halv minut, med folkfest, nedräkning, fyrverkeri, båtar och norrsken | `new-year/index.html` | https://magnustjerneld.github.io/ChristmasWallpaper/new-year/ |
| Racinghelgen: en Formel 1-söndag på Rivieran på 24 minuter, från förarparad och nationalsång till lopp med regn, depåstopp och säkerhetsbil, prispall, konsert och fyrverkeri | `grand-prix/index.html` + `assets/` | https://magnustjerneld.github.io/ChristmasWallpaper/grand-prix/ |

Nordpolen, Skidorten och Nyårsafton är en enda fil var. Racinghelgen hämtar sina delar ur mappen `assets/`, som alltså måste ligga bredvid. Inget har något byggsteg, och allt går att öppna direkt från disk, utan nätverk.

## Tillgångskatalogen

https://magnustjerneld.github.io/ChristmasWallpaper/assets/ visar 145 figurer, djur, fordon, båtar, saker och fyrverkerier från alla fyra scenerna, levande och i dag-, skymnings- eller nattljus. Under varje bild står kodraden som ritar den. Klicka på raden för att kopiera den.

En ny scen börjar med inställningarna (`LOOP`, `DAY`, `CLK`, `WINTER`, `HORIZON`, `size`), laddar `assets/engine.js` och sedan de filer den behöver. `grand-prix/index.html` är förlagan.

De tre äldre scenerna har kvar sina egna kopior och påverkas inte av ändringar i `assets/`. Racinghelgen gör det, så titta på den igen när något där ändras.

## Tangenter

### Nordpolen

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| N eller högerpil | Nästa händelse |
| T | Kör tåget |
| B | Bocken brinner (om inget annat händer på planen just då) |

### Skidorten, Nyårsafton och Racinghelgen

| Tangent | Gör |
| --- | --- |
| Klick, Enter eller F | Helskärm |
| Vänsterpil och högerpil | 15 sekunder bakåt eller framåt |
| Mellanslag | Paus |
| T | Visar eller döljer tidsmarkören |

Lägg till `?t=296` i adressen för att börja vid en viss sekund, eller `?speed=4` för att spela snabbare.

Racinghelgen kör samma lopp varje gång. `?race=42` ger ett annat lopp med en annan vinnare. Vilket positivt heltal som helst fungerar.

## Nyårsafton som nedräkning

Scenen börjar 23:45:00 och går i verklig tid fram till tolvslaget, som kommer exakt 15:00 in. Starta den alltså 23:45:00 på nyårsafton, så stämmer klockan.

## Publicering

Varje push till `main` publiceras till GitHub Pages via `.github/workflows/pages.yml`.

## Licens

[MIT](LICENSE). Fri att använda, ändra och sprida, så länge upphovsraden (Magnus Tjerneld) följer med.
