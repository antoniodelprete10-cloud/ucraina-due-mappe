# genera le tre pagine per il Cms e l'anteprima unica (index.html) dagli stessi blocchi
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SAT='immagini satellitari Nasa e <a href="https://s2maps.eu">Sentinel-2 cloudless, Eox</a> (dati Copernicus 2016 modificati, CC BY 4.0)'
FIRMA=''
foot=lambda f:f'{FIRMA}<footer class="r-foot"><span>Fonte: {f}</span><span>Elaborazione Radar – QN</span></footer>'
P={
'due-mappe':('La guerra delle due mappe',f'''<main class="radar"><header><h1 class="r-title">La guerra delle due mappe</h1><p class="r-sub">L’Ucraina rivendicata da Putin e quella controllata dai suoi soldati. Scorri la pagina o usa i pulsanti</p></header>
<section class="viaggio" data-tappe="inizio claim reale film"></section>
<p class="r-note">Confini del controllo russo: stime DeepState al 21 dicembre 2026, aggiornate in ritardo nelle zone delle offensive ucraine</p>
{foot('<a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev); '+SAT)}</main>'''),
'ritmo':('Il ritmo delle conquiste russe',f'''<main class="radar"><header><h1 class="r-title">Nel 2026 l’avanzata russa si è quasi fermata</h1><p class="r-sub">In alto il territorio ucraino controllato dai russi dal 2022, in basso il saldo netto mese per mese dell’ultimo anno. Premi Avvia o trascina sul grafico</p></header>
<div id="ritmo"></div>
<p class="r-note">Le due curve non sono confrontabili: in alto le stime DeepState, Crimea compresa, in basso quelle dell’Institute for the Study of War (Isw), conquiste russe meno territori ripresi dagli ucraini. Da dicembre l’Isw ha cambiato metodo. Il saldo di dicembre, fino al 17, è un calcolo Radar sui totali Isw</p>
{foot('<a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev), elaborazione <a href="https://visua.no/en/charts/deepstate-monthly-change/">visua.no</a>; <a href="https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-17-2026">Isw</a>')}</main>'''),
'fronte':('Dentro il fronte',f'''<main class="radar"><header><h1 class="r-title">Dentro il fronte</h1><p class="r-sub">Tre dei punti più contesi, visti da vicino: Kupyansk, Lyman e Kostyantynivka. Scorri la pagina o usa i pulsanti</p></header>
<section class="viaggio" data-tappe="fronte kup lym kos"></section>
<p class="r-note">Confini DeepState al 21 dicembre 2026. I tre focus rielaborano le mappe Isw del 20 dicembre, con un’approssimazione di circa cento metri</p>
{foot('<a href="https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-20-2026">Isw</a>; <a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev); '+SAT)}</main>'''),
'regioni':('Chi comanda dove',f'''<main class="radar"><header><h1 class="r-title">Annesse sulla carta, non sul campo</h1><p class="r-sub">Quota di territorio controllata dai russi, secondo DeepState, nelle quattro regioni annesse nel 2022. Ogni quadratino vale l’1%</p></header>
<div class="griglie" id="griglie"></div>
<div class="r-key"><span><i class="sw sw--r"></i>Controllo russo</span><span><i class="sw sw--m"></i>Rivendicato da Mosca, non confermato</span><span><i class="sw sw--u"></i>Controllo ucraino o conteso</span></div>
<p class="r-note">Stime DeepState al 30 novembre 2026. Le quote di Mosca per Donetsk e Zaporizhzhia sono state dichiarate il 9 e il 10 dicembre</p>
{foot('<a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev), elaborazione <a href="https://visua.no/en/charts/deepstate-occupied-oblasts/">visua.no</a>. Dichiarazioni di Mosca: <a href="http://en.special.kremlin.ru/events/president/transcripts/81503">Cremlino</a>')}</main>'''),
'bluff':('Il bluff in numeri',f'''<main class="radar"><header><h1 class="r-title">Per Putin l’avanzata accelera, per gli analisti è quasi ferma</h1><p class="r-sub">Chilometri quadrati presi ogni anno in Ucraina: le cifre del Cremlino e il saldo netto stimato dall’Institute for the Study of War (Isw)</p></header>
<div class="r-chart" id="b-barre"></div>
<div class="r-key"><span><i class="sw sw--m"></i>Rivendicato da Putin</span><span><i class="sw" style="background:var(--blue)"></i>Stima Isw, saldo netto</span><span>×97: quante volte il dato di Putin supera quello dell’Isw</span></div>
<p class="r-note">L’Isw sottrae i territori ripresi dagli ucraini, Putin non precisa se il suo totale lo faccia</p>
{foot('<a href="https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-10-2026">Isw</a>. Dichiarazioni di Putin: <a href="http://en.special.kremlin.ru/events/president/transcripts/81516">Cremlino</a>')}</main>'''),
'rifornimenti':('La guerra dei rifornimenti',f'''<main class="radar"><header><h1 class="r-title">La guerra dei rifornimenti</h1><p class="r-sub">Ponti, strade e porti: come i due eserciti provano a tagliarsi le vie di comunicazione. Scorri la pagina o usa i pulsanti</p></header>
<section class="viaggio" data-tappe="ponti kerch corridoio porti"></section>
<p class="r-note">Situazione al 21 dicembre 2026. Molte notizie vengono dalle parti in guerra e non sono verificabili in modo indipendente</p>
{foot('<a href="https://www.criticalthreats.org/analysis/russian-offensive-campaign-assessment-december-20-2026">Isw</a>; <a href="https://www.usnews.com/news/world/articles/2026-12-21/rail-traffic-resumes-on-crimeas-kerch-bridge-a-day-after-ukrainian-attack-russian-official-says">Ap</a>; <a href="https://www.kyivpost.com/post/93386">Kyiv Post</a>; <a href="https://euromaidanpress.com/2026/12/11/day-after-russias-top-general-lists-bridge-strikes-to-putin-russia-fires-16-ballistic-missiles-in-under-an-hour-hits-kyivs-southern-bridge/">Euromaidan Press</a>; <a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev); '+SAT)}</main>'''),
'energia':('La guerra lontano dal fronte',f'''<main class="radar"><header><h1 class="r-title">La guerra lontano dal fronte</h1><p class="r-sub">Centrali, raffinerie e case: che cosa colpiscono missili e droni. Scorri la pagina o usa i pulsanti</p></header>
<section class="viaggio" data-tappe="gelo petrolio civili"></section>
<p class="r-note">Situazione al 21 dicembre 2026. Molte notizie vengono dalle parti in guerra e non sono verificabili in modo indipendente</p>
{foot('<a href="https://ukraine.ohchr.org/sites/default/files/2026-12/2026-12-09%20OHCHR%2045th%20periodic%20report%20on%20Ukraine%20ENG.pdf">Onu</a>; <a href="https://www.hrw.org/news/2026/12/17/ukraine-attacks-on-energy-infrastructure-threaten-essential-services">Human Rights Watch</a>; <a href="https://deepstrike.info/en/russian-oil-refineries">Deepstrike.info</a>; <a href="https://deepstatemap.live/en">DeepState</a> (collettivo ucraino vicino alla Difesa di Kiev); '+SAT)}</main>''')}
def pagina(tit,corpo,b,cms):
    c="<script>if(/[?&]cms/.test(location.search))document.documentElement.classList.add('cms')</script>" if cms else ''
    corpo=corpo.replace('<a href="','<a target="_blank" rel="noopener" href="')
    return f'''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><title>{tit}</title><meta name="claude:search" content="Dataviz giornalistica sull'Ucraina: mappa satellitare a scorrimento con territori rivendicati e controllati, ponti, centrali, porti e raffinerie, più due grafici su avanzate e regioni"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Newsreader:opsz,wght@6..72,400;6..72,700&display=swap">
<link rel="stylesheet" href="{b}assets/radar.css"><link rel="stylesheet" href="{b}assets/ucraina.css">{c}</head><body>
{corpo}
<script src="{b}assets/d3.min.js"></script><script src="{b}assets/radar.js"></script><script src="{b}assets/icone.js"></script><script src="{b}assets/mappa.js"></script><script src="{b}assets/viaggio.js"></script><script src="{b}assets/ritmo.js"></script><script src="{b}assets/grafici.js"></script>
</body></html>'''
for k,(t,c) in P.items():
    os.makedirs(k,exist_ok=True); open(k+'/index.html','w').write(pagina(t+' – Radar QN',c,'../',True))
os.makedirs('tutti',exist_ok=True)
open('tutti/index.html','w').write(pagina('Ucraina, la guerra delle due mappe','<main data-altezza>'+''.join(c for _,c in P.values()).replace('<main','<section').replace('</main>','</section>')+'</main>','../',True))

# pagina indice con anteprime e codici per il Cms
import html
B='https://antoniodelprete10-cloud.github.io/ucraina-due-mappe/'
import json
ALT=json.load(open('data/altezze.json'))
S1=open('assets/embed.min.js').read().strip();S2=open('assets/embed-scorri.js').read().strip()
MAPPE=('due-mappe','fronte','rifornimenti','energia')
def snippet(k):
    m=k in MAPPE
    s=f'<iframe src="{B}{k}/{"?cms" if m else ""}" width="100%" height="{ALT[k]}" frameborder="0" scrolling="no" title="{P[k][0]}"></iframe>\n<script>\n{S1}\n</script>'
    return s+(f'\n<script>\n{S2}\n</script>' if m else '')
def scheda(k):
    return f'''<section class="sc"><h2>{P[k][0]}</h2><p><a href="{k}/">{B}{k}/</a></p><iframe src="{k}/{"?cms" if k in MAPPE else ""}" height="{ALT[k]}" loading="lazy" title="Anteprima: {P[k][0]}"></iframe><textarea readonly rows="5" aria-label="Codice per il Cms: {P[k][0]}">{html.escape(snippet(k))}</textarea><button>Copia il codice</button></section>'''
open('index.html','w').write(f'''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ucraina, la guerra delle due mappe – codici Radar QN</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;600;700&family=Newsreader:opsz,wght@6..72,700&display=swap">
<style>body{{font:15px/1.5 'Libre Franklin',Arial,sans-serif;max-width:792px;margin:0 auto;padding:24px 16px;background:#f7f8f9;color:#1a1a1a}}h1,h2{{font-family:Newsreader,Georgia,serif;line-height:1.1}}a{{color:#1f4fd1;overflow-wrap:anywhere}}.sc{{margin:44px 0;border-top:1px solid #d7d8da;padding-top:12px}}iframe{{width:100%;border:0}}textarea{{width:100%;box-sizing:border-box;font:12px/1.4 monospace;margin-top:12px}}button{{font:600 14px 'Libre Franklin',Arial,sans-serif;background:#1f4fd1;color:#fff;border:0;border-radius:2px;padding:11px 16px;cursor:pointer}}</style></head><body>
<h1>Ucraina, la guerra delle due mappe</h1><p>Anteprime e codici per il Cms. <a href="tutti/">I sette grafici in una sola pagina</a></p>
{"".join(scheda(k) for k in P)}
<script>document.querySelectorAll('button').forEach(function(b){{b.onclick=function(){{var t=b.previousElementSibling;t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(function(){{document.execCommand('copy')}});b.textContent='Copiato'}}}});
addEventListener('message',function(e){{var d=e.data;if(e.origin!==location.origin||!d||d.sentinel!=='radar-qn'||d.type!=='height')return;document.querySelectorAll('iframe').forEach(function(f){{if(f.contentWindow===e.source)f.style.height=Math.ceil(d.height)+'px'}})}})</script></body></html>''')
