# Ucraina, la guerra delle due mappe – dataviz Radar QN

Pagina indice con anteprime e codici per il CMS: https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/

| Dataviz | Indirizzo |
|---|---|
| La guerra delle due mappe | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/due-mappe/ |
| Il ritmo delle conquiste russe | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/ritmo/ |
| Dentro il fronte | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/fronte/ |
| Chi comanda dove | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/regioni/ |
| Il bluff in numeri | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/bluff/ |
| La guerra dei rifornimenti | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/rifornimenti/ |
| La guerra lontano dal fronte | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/energia/ |
| Tutti i grafici in una pagina | https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/tutti/ |

## Struttura
- `assets/` – stile, script, icone, modelli e immagini satellitari di base
- `data/` – CSV sorgente (separatore `;`, virgola decimale), tracciati delle mappe e `verifica-dati.csv` con fonte, link e solidità di ogni dato
- una cartella per dataviz con `index.html`
- `build.py` – rigenera tutte le pagine: i testi si cambiano lì, i dati nei CSV

## Fonti
Le fonti con i link sono sotto ciascun grafico. Dati aggiornati al 21 dicembre 2026
- Controllo del territorio: DeepState, archivio [cyterat/deepstate-map-data](https://github.com/cyterat/deepstate-map-data) (GPL-3.0), visua.no, Russia Matters
- Saldi mensili e focus sul fronte: Institute for the Study of War. I tre focus sono rielaborazioni Radar delle mappe Isw del 20 dicembre 2026
- Immagini satellitari: Nasa, Blue Marble; Sentinel-2 cloudless di Eox (dati Copernicus Sentinel 2016 modificati, CC BY 4.0)

## Snippet per il CMS
Ogni iframe va seguito dallo script di `assets/embed.min.js`, inline e intero. Le quattro mappe a scorrimento hanno anche quello di `assets/embed-scorri.js`. I codici completi sono nella pagina indice
