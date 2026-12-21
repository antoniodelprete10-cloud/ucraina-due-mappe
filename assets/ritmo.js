/* Il ritmo delle conquiste russe: il drone guida la curva del territorio, il carro quella mensile */
(function(){
"use strict";
var host=document.querySelector("#ritmo");if(!host)return;
var R=window.Radar,B=window.MappaUA.base,F=R.fmt,TOT=603628;
var MESI=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],BR=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
var seg=function(n){return (n>0?"+":n<0?"−":"")+F(Math.abs(n))};
Promise.all([R.loadCSV(B+"data/controllo.csv"),R.loadCSV(B+"data/ritmo.csv")]).then(function(r){
  // i valori mensili valgono a fine mese
  var A=r[0].map(function(d){var q=d.mese.split("-"),y=+q[0],m=+q[1];return {t:q[2]?new Date(y,m-1,+q[2]):new Date(y,m,0),v:R.num(d.totale),d:R.num(d.variazione.replace("-","-")),n:q[2]?"24 febbraio 2022, l’invasione":MESI[m-1]+" "+y}});
  var C=r[1].map(function(d,i){var q=d.mese.split("-");return {i:i,m:BR[+q[1]-1],y:+q[0],n:MESI[+q[1]-1]+" "+q[0],v:R.num(d.saldo),nota:d.nota,prov:/provvisorio/.test(d.nota)}});
  var base=A[0].v,ult=A[A.length-1],picco=A.reduce(function(a,b){return b.v>a.v?b:a}),minimo=A.slice(5).reduce(function(a,b){return b.v<a.v?b:a});
  host.innerHTML='<div class="l-ctrl rt-c"><button class="av" id="rt-play">Avvia</button><button id="rt-a" aria-pressed="false">Dal 2022</button><button id="rt-b" aria-pressed="false">Ultimo anno</button></div><div class="scena rt" id="rt-s"><svg role="img"></svg><div class="rt-l" id="rt-l1" aria-live="off"></div><div class="rt-l" id="rt-l2" aria-live="off"></div></div><input type="range" id="rt-r" min="0" max="2000" step="1" value="0" aria-label="Posizione nel tempo"><div class="r-key"><span><i class="sw" style="background:#c43024"></i>Guadagno russo</span><span><i class="sw" style="background:#1354d9"></i>Guadagno ucraino</span><span><i class="sw" style="border:1.5px solid var(--ink-2);border-radius:50%"></i>Dato provvisorio</span></div>';
  var sc=host.querySelector("#rt-s"),svg=d3.select(sc).select("svg"),l1=host.querySelector("#rt-l1"),l2=host.querySelector("#rt-l2"),rg=host.querySelector("#rt-r"),pb=host.querySelector("#rt-play"),ba=host.querySelector("#rt-a"),bb=host.querySelector("#rt-b");
  svg.attr("aria-label","In alto il territorio ucraino controllato dai russi: "+F(picco.v)+" chilometri quadrati a marzo 2022, "+F(minimo.v)+" a "+minimo.n+", "+F(ult.v)+" a "+ult.n+". In basso il saldo mensile: "+C.map(function(d){return d.n+" "+seg(d.v)+(d.prov?" (provvisorio)":"")}).join(", "));
  var G={},p=0,corre=0,visto=false; // p: 0-1 drone, 1-2 carro
  function campiona(path,n){var L=path.getTotalLength(),o=[],i,q;for(i=0;i<=n;i++){q=path.getPointAtLength(L*i/n);o.push([q.x,q.y])}return o}
  function su(pt,x){var a=0,b=pt.length-1;while(b-a>1){var m=(a+b)>>1;pt[m][0]<=x?a=m:b=m}var k=(x-pt[a][0])/Math.max(.001,pt[b][0]-pt[a][0]);return pt[a][1]+(pt[b][1]-pt[a][1])*Math.max(0,Math.min(1,k))}
  function disegna(){
    var W=sc.clientWidth,st=W<520,ml=14,mr=st?14:20,h1=st?316:330,h2=st?330:320,H=h1+h2;svg.attr("width",W).attr("height",H);sc.style.height=H+"px";svg.selectAll("*").remove();
    var x=d3.scaleTime([A[0].t,new Date(2026,11,31)],[ml,W-mr]),y=d3.scaleLinear([0,175000],[h1-26,st?112:100]);
    var x2=d3.scaleLinear([0,C.length-1],[st?26:44,W-(st?30:52)]),y2=d3.scaleLinear([-330,640],[H-34,h1+(st?96:84)]);
    var df=svg.append("defs");
    df.html('<linearGradient id="rtc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1730"/><stop offset=".62" stop-color="#1d2c47"/><stop offset="1" stop-color="#3a3a42"/></linearGradient><linearGradient id="rtu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c43024" stop-opacity=".62"/><stop offset="1" stop-color="#5c1212" stop-opacity=".72"/></linearGradient><linearGradient id="rtt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2533"/><stop offset="1" stop-color="#0a0e16"/></linearGradient><pattern id="rth" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" stroke="#ff8d7c" stroke-opacity=".5" stroke-width="1.4"/></pattern>');
    df.append("clipPath").attr("id","rk1").append("rect").attr("y",0).attr("height",h1);df.append("clipPath").attr("id","rk2").append("rect").attr("y",h1).attr("height",h2);
    var li=d3.line().x(function(d){return x(d.t)}).y(function(d){return y(d.v)}).curve(d3.curveMonotoneX),ar=d3.area().x(function(d){return x(d.t)}).y0(y(0)).y1(function(d){return y(d.v)}).curve(d3.curveMonotoneX);
    df.append("clipPath").attr("id","rka").append("path").attr("d",ar(A));
    // ---- cielo e territorio
    svg.append("rect").attr("width",W).attr("height",h1).attr("fill","url(#rtc)");
    var gr=svg.append("g");[50000,100000,150000].forEach(function(v){gr.append("line").attr("x1",ml).attr("x2",W-mr).attr("y1",y(v)).attr("y2",y(v)).attr("stroke","#fff").attr("stroke-opacity",.13);});
    svg.append("path").attr("d",li(A)).attr("fill","none").attr("stroke","#fff").attr("stroke-opacity",.2).attr("stroke-width",1.2);
    var g1=svg.append("g").attr("clip-path","url(#rk1)"),gg=g1.append("g").attr("clip-path","url(#rka)"),iw=Math.max(W,620),ih=iw*1501/2100;
    gg.append("image").attr("href",B+"assets/sat-ucraina.webp").attr("x",W-iw).attr("y",y(0)-ih*.86).attr("width",iw).attr("height",ih).attr("preserveAspectRatio","none");
    gg.append("rect").attr("width",W).attr("height",h1).attr("fill","url(#rtu)");
    gg.append("rect").attr("x",0).attr("y",y(base)).attr("width",W).attr("height",y(0)-y(base)).attr("fill","#05070c").attr("fill-opacity",.5);
    gg.append("line").attr("x1",0).attr("x2",W).attr("y1",y(base)).attr("y2",y(base)).attr("stroke","#ffb3a7").attr("stroke-dasharray","4 4").attr("stroke-opacity",.8);
    g1.append("path").attr("d",li(A)).attr("fill","none").attr("stroke","#ff8d7c").attr("stroke-width",2.6);
    g1.append("text").attr("class","rt-n").attr("x",W-mr-6).attr("text-anchor","end").attr("y",(y(0)+y(base))/2+4).text(st?"Crimea e Donbass, già occupati nel 2022":"Crimea e parte del Donbass, occupate già prima del 24 febbraio 2022");
    [50000,100000,150000].forEach(function(v){svg.append("line").attr("x1",ml).attr("x2",W-mr).attr("y1",y(v)).attr("y2",y(v)).attr("stroke","#fff").attr("stroke-opacity",.1);svg.append("text").attr("class","rt-t rt-h").attr("x",v===150000?x(new Date(2024,st?9:6,1)):W-mr-7).attr("y",y(v)+(v===100000?14:-5)).attr("text-anchor",v===150000?"middle":"end").text(F(v/1000)+"mila"+(v===150000?" km²":""))});
    // assi e riquadro dell'ultimo anno
    var ax=svg.append("g");d3.range(2023,2027).forEach(function(a){var q=x(new Date(a,0,1));ax.append("line").attr("x1",q).attr("x2",q).attr("y1",y(0)).attr("y2",y(0)+5).attr("stroke","#fff").attr("stroke-opacity",.5);ax.append("text").attr("class","rt-t").attr("x",q+(x(new Date(a,6,1))-q)*(a===2026?1:1)).attr("y",y(0)+16).attr("text-anchor","middle").text(a)});ax.append("text").attr("class","rt-t").attr("x",x(new Date(2022,6,15))).attr("y",y(0)+16).attr("text-anchor","middle").text(2022);
    var xa=x(new Date(2025,11,1)),za=y(ult.v)-10;
    svg.append("path").attr("d","M"+xa+","+(h1-8)+"V"+za+"H"+(W-mr)+"V"+(h1-8)).attr("fill","none").attr("stroke","#ead9a6").attr("stroke-width",1.3);
    svg.append("path").attr("d","M"+xa+","+(h1-8)+"L0,"+h1+"H"+W+"L"+(W-mr)+","+(h1-8)+"Z").attr("fill","#ead9a6").attr("fill-opacity",.16);
    // ---- terreno mensile
    svg.append("rect").attr("y",h1).attr("width",W).attr("height",h2).attr("fill","url(#rtt)");svg.append("line").attr("x2",W).attr("y1",h1).attr("y2",h1).attr("stroke","#ead9a6").attr("stroke-opacity",.7);
    var P=C.map(function(d){return [x2(d.i),y2(d.v)]});P.unshift([0,P[0][1]-8]);P.push([W,P[P.length-1][1]]);
    var l3=d3.line().curve(d3.curveMonotoneX)(P),yz=y2(0);
    df.append("clipPath").attr("id","rks").append("rect").attr("y",h1).attr("width",W).attr("height",yz-h1);df.append("clipPath").attr("id","rkg").append("rect").attr("y",yz).attr("width",W).attr("height",H-yz);
    var a3=d3.area().x(function(d){return d[0]}).y0(yz).y1(function(d){return d[1]}).curve(d3.curveMonotoneX)(P);
    svg.append("path").attr("d",l3).attr("fill","none").attr("stroke","#fff").attr("stroke-opacity",.2).attr("stroke-width",1.2);
    var g2=svg.append("g").attr("clip-path","url(#rk2)"),su1=g2.append("g").attr("clip-path","url(#rks)"),gi=g2.append("g").attr("clip-path","url(#rkg)");
    su1.append("path").attr("d",a3).attr("fill","#c43024").attr("fill-opacity",.62);gi.append("path").attr("d",a3).attr("fill","#1354d9").attr("fill-opacity",.75);
    g2.append("path").attr("d",l3).attr("fill","none").attr("stroke","#ead9a6").attr("stroke-width",2.6);
    svg.append("line").attr("x2",W).attr("y1",yz).attr("y2",yz).attr("stroke","#fff").attr("stroke-width",1);
    var xk=st?x2(4)-6:x2(6.1);
    var gp=svg.append("g").selectAll("g").data(C).join("g");
    gp.append("line").attr("x1",function(d){return x2(d.i)}).attr("x2",function(d){return x2(d.i)}).attr("y1",yz).attr("y2",function(d){return y2(d.v)}).attr("stroke","#fff").attr("stroke-opacity",.35).attr("stroke-dasharray",function(d){return d.prov?"2 3":null});
    gp.append("circle").attr("cx",function(d){return x2(d.i)}).attr("cy",function(d){return y2(d.v)}).attr("r",3.4).attr("fill",function(d){return d.prov?"#05070c":"#fff"}).attr("stroke","#fff").attr("stroke-width",1.4);
    gp.append("text").attr("class","rt-v").attr("text-anchor","middle").attr("x",function(d){return x2(d.i)}).attr("y",function(d){return d.v<0?y2(d.v)+17:yz+(d.v>100?17:17)}).text(function(d){return st?seg(d.v).replace("+",""):seg(d.v)});
    gp.append("text").attr("class","rt-t").attr("text-anchor","middle").attr("x",function(d){return x2(d.i)}).attr("y",H-9).text(function(d){return st&&d.i%2?"":d.m+(d.i===0?" ’25":d.i===1&&!st?" ’26":"")});
    
    // ---- annotazioni, compaiono al passaggio
    var no=svg.append("g"),nota=function(q,px,py,tx,ty,righe,anc){var g=no.append("g").attr("class","rt-an").attr("data-q",q);g.append("circle").attr("cx",px).attr("cy",py).attr("r",4).attr("fill","#fff");g.append("path").attr("d","M"+px+","+py+"L"+tx+","+(ty+(Math.abs(ty-py)<20?(tx>px?4:-4):ty<py?righe.length*15-8:-14))).attr("stroke","#fff").attr("stroke-width",.75).attr("fill","none");righe.forEach(function(s,i){g.append("text").attr("x",tx).attr("y",ty+i*15).attr("text-anchor",anc||"start").attr("class",i?"":"b").text(s)})};
    var fx=function(d){return (x(d.t)-x(A[0].t))/(x(ult.t)-x(A[0].t))};
    var nv=A.filter(function(d){return d.n==="novembre 2022"})[0];
    nota(fx(picco)+(st?.24:.15),x(picco.t),y(picco.v),x(picco.t)+(st?20:34),st?y(picco.v)-10:y(picco.v)-14,st?["Marzo 2022, il picco","155mila km²"]:["Marzo 2022, il picco","155mila km², quasi il 26% dell’Ucraina"]);
    nota(fx(nv),x(nv.t),y(nv.v),x(nv.t)-(st?6:14),y(nv.v)+(st?34:36),st?["Novembre 2022","Ripresi 47mila km²"]:["Novembre 2022","Gli ucraini hanno ripreso 47mila km² in otto mesi"]);
    nota(1,x(ult.t),y(ult.v),xa-(st?6:14),y(ult.v)+(st?46:44),st?["+8.800 km²","in tre anni"]:["In tre anni +8.800 km²","l’1,5% dell’Ucraina"],"end");
    var ap=C[4];nota(1+(x2(4)+0)/W,x2(4),y2(ap.v),st?x2(5)+4:x2(5)+30,st?h1+118:h1+122,["Aprile, il primo saldo negativo","dall’incursione ucraina nel","Kursk dell’agosto 2024"]);
    // ---- mezzi
    var dw=st?84:118,cw=st?92:128;
    var gd=svg.append("g");gd.append("ellipse").attr("class","rt-el").attr("cx",-dw*.455).attr("cy",dw*.075).attr("rx",dw*.028).attr("ry",dw*.115).attr("fill","#dfe7f2").attr("fill-opacity",.34).attr("stroke","#fff").attr("stroke-opacity",.35).attr("stroke-width",.6);
    gd.append("image").attr("href",B+"assets/drone.webp").attr("width",dw).attr("x",-dw/2).attr("y",-dw*.25);
    var gc=svg.append("g");gc.append("ellipse").attr("cx",-cw*.07).attr("cy",0).attr("rx",cw*.36).attr("ry",3.4).attr("fill","#000").attr("fill-opacity",.45);gc.append("g").attr("class","rt-pol");gc.append("image").attr("href",B+"assets/carro.webp").attr("width",cw).attr("x",-cw*.44).attr("y",-cw*(G.rc||.42));
    var tp=function(d){return svg.append("path").attr("d",d).attr("visibility","hidden")},t1=tp(li(A)),t2=tp(l3),s1=campiona(t1.node(),900),s2=campiona(t2.node(),700);t1.remove();t2.remove();
    G={W:W,st:st,h1:h1,H:H,x:x,x2:x2,y:y,s1:s1,s2:s2,gd:gd,gc:gc,k1:svg.select("#rk1 rect"),k2:svg.select("#rk2 rect"),an:no.selectAll(".rt-an"),gp:gp,dw:dw,cw:cw,rc:G.rc,xa:x(A[0].t),xb:x(ult.t)};
    pinta(p);R.scheduleHeight()}
  function pend(s,x,d){return Math.atan2(su(s,x+d)-su(s,x-d),2*d)*180/Math.PI}
  function pinta(q){p=Math.max(0,Math.min(2,q));var a=Math.min(1,p),b=Math.max(0,p-1),X1=G.xa+(G.xb-G.xa)*a,X2=G.x2(0)+(G.x2(C.length-1)-G.x2(0))*b;
    G.k1.attr("width",a>=1?G.W:X1);G.k2.attr("width",b>0?(b>=1?G.W:X2):0);
    // il drone vola sopra la punta della curva; il carro poggia sul terreno
    var i1=Math.max(-24,Math.min(20,pend(G.s1,X1,G.W*.03)*.45)),yy=su(G.s1,X1),dx=Math.max(G.dw*.5,Math.min(G.W-G.dw*.5,X1+G.dw*.10));G.gd.attr("transform","translate("+dx.toFixed(1)+","+(yy-G.dw*.34).toFixed(1)+") rotate("+(i1+9).toFixed(1)+")");
    var i2=Math.max(-38,Math.min(38,pend(G.s2,X2,G.cw*.26))),cx=Math.max(G.cw*.44,Math.min(G.W-G.cw*.56,X2));G.gc.attr("opacity",1).attr("transform","translate("+cx.toFixed(1)+","+(su(G.s2,cx)+1).toFixed(1)+") rotate("+i2.toFixed(1)+")");
    G.an.each(function(){var v=+this.dataset.q;this.style.opacity=p>=v-.004?1:0});
    G.gp.style("opacity",function(d){return b>0&&G.x2(d.i)<=X2+2?1:b>0?.28:.4});
    var t=G.x.invert(X1),m=A.reduce(function(u,v){return Math.abs(v.t-t)<Math.abs(u.t-t)?v:u}),c=C[Math.round(b*(C.length-1))];
    l1.innerHTML="<span>"+m.n.charAt(0).toUpperCase()+m.n.slice(1)+"</span><b>"+F(Math.round(m.v/100)*100)+" <small>km²</small></b><span>in mano ai russi, il "+F(m.v/TOT*100,1)+"% dell’Ucraina</span>";
    l2.style.top=G.h1+"px";l2.innerHTML="<span>"+c.n.charAt(0).toUpperCase()+c.n.slice(1)+(c.prov?", fino al 17":"")+"</span><b>"+seg(c.v)+" <small>km²</small></b><span>"+(c.prov?"differenza, non pubblicata dall’Isw":c.v<0?"saldo netto a favore degli ucraini":"saldo netto a favore dei russi")+"</span>";
    rg.value=Math.round(p*1000);rg.setAttribute("aria-valuetext",p<=1?m.n+", "+F(m.v)+" chilometri quadrati":c.n+", saldo "+seg(c.v));ba.setAttribute("aria-pressed",p<=1);bb.setAttribute("aria-pressed",p>1)}
  var fine;
  function ferma(){cancelAnimationFrame(corre);corre=0;fine=null;pb.textContent=p>=2?"Rivedi":"Avvia";sc.classList.remove("va")}
  function vai(da,a,ms){ferma();if(R.reduced){pinta(a);ferma();return}var t0=performance.now();pb.textContent="Ferma";sc.classList.add("va");(function f(n){var k=Math.min(1,(n-t0)/ms),q=da+(a-da)*k;pinta(q);if(k<1)corre=requestAnimationFrame(f);else ferma()})(t0)}
  pb.onclick=function(){if(corre){ferma();return}var da=p>=2?0:p;vai(da,2,(2-da)*8000)};
  ba.onclick=function(){vai(0,1,8000)};bb.onclick=function(){vai(1.0001,2,8000)};
  rg.oninput=function(){var v=rg.value/1000;ferma();pinta(v)};
  var giu=false;function punta(e){var o=sc.getBoundingClientRect(),X=e.clientX-o.left,Y=e.clientY-o.top;ferma();pinta(Y<G.h1?Math.max(0,Math.min(1,(X-G.xa)/(G.xb-G.xa))):1+Math.max(.0001,Math.min(1,(X-G.x2(0))/(G.x2(C.length-1)-G.x2(0)))))}
  sc.addEventListener("pointerdown",function(e){giu=true;punta(e)});sc.addEventListener("pointermove",function(e){if(giu)punta(e)});addEventListener("pointerup",function(){giu=false});addEventListener("pointercancel",function(){giu=false});
  var im=new Image();im.onload=function(){G.rc=im.height/im.width*.985;var lw=0;new ResizeObserver(function(){if(sc.clientWidth!==lw){lw=sc.clientWidth;disegna()}}).observe(sc);
    if(R.reduced){p=2;disegna();ferma()}else{disegna();R.onFirstView(sc,function(){if(!visto){visto=true;vai(0,2,16000)}})}
    window.__ritmo={pinta:function(v){ferma();pinta(v)}}};im.src=B+"assets/carro.webp";
}).catch(function(e){R.fail("#ritmo",e)});
})();
