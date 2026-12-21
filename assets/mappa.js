/* Motore della mappa satellitare: base Nasa inclusa + tessere Sentinel-2 dal vivo quando il sito le consente */
(function(){
"use strict";
var B=(document.currentScript.src.replace(/assets\/mappa\.js.*$/,""));
var X=function(lon){return (lon+180)/360},Y=function(lat){return .5-Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))/(2*Math.PI)};
var BASI=[{src:"assets/sat-est.webp",w:4,s:24,e:84,n:72},{src:"assets/sat-ucraina.webp",w:21,s:43,e:42,n:53}];
var K=1e4, OX=X(20), OY=Y(66); // unità locali per i tracciati
function traccia(anelli,chiudi){var p=new Path2D();anelli.forEach(function(r){r.forEach(function(q,i){var x=(X(q[0])-OX)*K,y=(Y(q[1])-OY)*K;i?p.lineTo(x,y):p.moveTo(x,y)});if(chiudi)p.closePath()});return p}
var geo=fetch(B+"data/geo.json").then(function(r){return r.json()}).then(function(g){
  var poly=function(a){return traccia([].concat.apply([],a),true)};
  return {claim:poly(g.claim),occ:poly(g.occ),ukr:poly(g.ukr),front:traccia(g.front),reg:traccia(g.reg),bord:traccia(g.bord),dnepr:traccia(g.dnepr),strada:traccia(g.strada)}
});
var immagini=Promise.all(BASI.map(function(b){return new Promise(function(ok,no){var i=new Image();i.onload=function(){b.img=i;ok(b)};i.onerror=function(){no(new Error("Immagine satellitare non caricata"))};i.src=B+b.src})}));
// tessere: si spengono da sole se il sito che ospita la pagina non le permette
var T={ok:null,err:0,cache:{},n:0};
function tessera(z,x,y,cb){var k=z+"/"+y+"/"+x,t=T.cache[k];if(t)return t;if(T.ok===false||T.n>7)return null;
  t=T.cache[k]={img:new Image(),pronta:0};T.n++;
  t.img.onload=function(){T.n--;T.ok=true;t.pronta=performance.now();cb()};
  t.img.onerror=function(){T.n--;if(!T.ok&&++T.err>2)T.ok=false;cb()};
  t.img.src="https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/"+k+".jpg";return t}
function Mappa(cv,g){
  var c=cv.getContext("2d"),W,H,D,M={cam:{x:.58,y:.34,z:5},A:{},linee:[]},attesa=0;
  M.misura=function(){W=cv.clientWidth;H=cv.clientHeight;D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;M.W=W;M.H=H};
  M.scala=function(){return 256*Math.pow(2,M.cam.z)};
  M.pt=function(lon,lat){var s=M.scala();return [(X(lon)-M.cam.x)*s+W/2,(Y(lat)-M.cam.y)*s+M.cy()]};
  M.cy=function(){return H*(M.centro||.42)};
  var tratteggio;
  function hatch(){if(tratteggio)return tratteggio;var q=document.createElement("canvas"),n=9*D;q.width=q.height=n;var h=q.getContext("2d");h.strokeStyle="#ff8d7c";h.lineWidth=1.15*D;h.beginPath();h.moveTo(-1,n+1);h.lineTo(n+1,-1);h.moveTo(-1,1);h.lineTo(1,-1);h.moveTo(n-1,n+1);h.lineTo(n+1,n-1);h.stroke();return tratteggio=c.createPattern(q,"repeat")}
  var rg;function righe(){if(rg)return rg;var q=document.createElement("canvas"),n=14*D;q.width=q.height=n;var h=q.getContext("2d");h.fillStyle="rgba(196,48,36,.66)";h.fillRect(0,0,n,n);h.strokeStyle="rgba(234,217,166,.85)";h.lineWidth=4.2*D;h.beginPath();[-n,0,n].forEach(function(o){h.moveTo(o-3,n+3);h.lineTo(o+n+3,-3)});h.stroke();return rg=c.createPattern(q,"repeat")}
  function dentro(){var s=M.scala()/K;c.translate((OX-M.cam.x)*M.scala()+W/2,(OY-M.cam.y)*M.scala()+M.cy());c.scale(s,s);return s}
  M.disegna=function(){
    var s=M.scala(),A=M.A,cy=M.cy();c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.fillStyle="#05070c";c.fillRect(0,0,W,H);c.imageSmoothingQuality="high";
    BASI.forEach(function(b,i){var x0=(X(b.w)-M.cam.x)*s+W/2,x1=(X(b.e)-M.cam.x)*s+W/2,y0=(Y(b.n)-M.cam.y)*s+cy,y1=(Y(b.s)-M.cam.y)*s+cy;c.drawImage(b.img,x0,y0,x1-x0,y1-y0)});
    // tessere Sentinel-2
    if(T.ok!==false&&M.tessere!==false){var z=Math.max(4,Math.min(13,Math.round(M.cam.z+(D>1?.6:.1)))),n=Math.pow(2,z),q=s/n,xa=Math.floor((M.cam.x-W/2/s)*n),xb=Math.floor((M.cam.x+W/2/s)*n),ya=Math.floor((M.cam.y-cy/s)*n),yb=Math.floor((M.cam.y+(H-cy)/s)*n),ora=performance.now(),sfuma=false;
      for(var x=xa;x<=xb;x++)for(var y=ya;y<=yb;y++){var t=M.ferma?tessera(z,x,y,ridisegna):T.cache[z+"/"+y+"/"+x];
        if(!t||!t.pronta){for(var u=1;u<4;u++){var pz=z-u,f=Math.pow(2,u),tt=T.cache[pz+"/"+Math.floor(y/f)+"/"+Math.floor(x/f)];if(tt&&tt.pronta){c.drawImage(tt.img,(x%f)*256/f,(y%f)*256/f,256/f,256/f,(x/n-M.cam.x)*s+W/2,(y/n-M.cam.y)*s+cy,q+.6,q+.6);break}}continue}
        var a=Math.min(1,(ora-t.pronta)/350);if(a<1)sfuma=true;c.globalAlpha=a;c.drawImage(t.img,(x/n-M.cam.x)*s+W/2,(y/n-M.cam.y)*s+cy,q+.6,q+.6)}
      c.globalAlpha=1;if(sfuma)ridisegna()}
    c.fillStyle="rgba(5,7,12,"+(A.velo||0)+")";c.fillRect(0,0,W,H);
    c.save();var k=dentro();c.lineJoin="round";
    var lin=function(p,col,w,a,dash){if(!(a>0))return;c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w/k;c.setLineDash(dash?dash.map(function(d){return d/k}):[]);c.stroke(p);c.setLineDash([])};
    lin(g.bord,"#c9d2de",.8,.45);lin(g.reg,"#fff",.6,.28);lin(g.dnepr,"#76b7f7",A.fiume||1.4,A.fiume?.95:.5);
    if(A.claim>0){c.globalAlpha=A.claim;c.fillStyle="rgba(209,69,47,.16)";c.fill(g.claim);var h=hatch(),m=new DOMMatrix().scale(1/k/D);h.setTransform(m);c.fillStyle=h;c.fill(g.claim);lin(g.claim,"#ffb3a7",1.3,A.claim,[5,4])}
    if(A.occ>0){c.save();c.globalAlpha=A.occ;c.globalCompositeOperation="source-over";c.fillStyle="rgba(196,48,36,.62)";c.fill(M.film||g.occ);c.restore();if(M.film){c.globalAlpha=A.occ;c.fillStyle="rgba(5,7,12,.42)";c.fill(M.film0)}lin(M.film||g.occ,"#ff8d7c",1,A.occ*.8)}
    lin(g.ukr,"#fff",1.2,.75);
    if(A.strada>0){lin(g.strada,"#05070c",7,A.strada*.6);lin(g.strada,"#ead9a6",3.4,A.strada);lin(g.strada,"#14130f",1.2,A.strada,[7,7])}
    if(A.foc>0&&M.foc){var f=M.foc;c.globalAlpha=A.foc;
      var h2=righe(),m2=new DOMMatrix().scale(1/k/D);h2.setTransform(m2);
      c.fillStyle="rgba(63,139,237,.34)";c.fill(f.kiev,"evenodd");c.fillStyle="rgba(196,48,36,.66)";c.fill(f.russi,"evenodd");c.fillStyle="rgba(234,217,166,.6)";c.fill(f.dice,"evenodd");c.fillStyle=h2;c.fill(f.infil,"evenodd");c.fillStyle="rgba(5,7,12,.30)";c.fill(f.casa,"evenodd");
      lin(f.kiev,"#b3dcfd",1.1,A.foc*.9);lin(f.dice,"#f5e9c4",1.2,A.foc,[5,3]);lin(f.infil,"#ffd9d2",1,A.foc*.9,[3,3]);lin(f.russi,"#ff8d7c",1.3,A.foc)}
    if(A.quad>0&&M.quad)lin(M.quad,"#ead9a6",2,A.quad);
    if(A.front>0&&!M.film){lin(g.front,"#ff5b46",9,A.front*.28);lin(g.front,"#fff",2.2,A.front)}
    c.restore();
    c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.lineWidth=1;
    M.linee.forEach(function(l){c.globalAlpha=l.a;c.strokeStyle="#ead9a6";c.beginPath();c.moveTo(l.x,l.y);c.lineTo(l.u,l.v);c.stroke();c.fillStyle="#ead9a6";c.beginPath();c.arc(l.x,l.y,3.4,0,7);c.fill()});
    // nomi delle città
    c.textBaseline="middle";c.lineJoin="round";(M.nomi||[]).forEach(function(n){if(!(n.a>0))return;var p=M.pt(n.lon,n.lat);if(p[0]<4||p[0]>W-4||p[1]<4||p[1]>H)return;c.globalAlpha=n.a;c.font=(n.g?"600 ":"500 ")+(W<520?11:12.5)+"px 'Libre Franklin',Arial,sans-serif";c.textAlign=n.t||"left";var dd=n.d||7,dx=n.t==="right"?-dd:n.t==="center"?0:dd,lw=c.measureText(n.n).width,sx=n.solo?p[0]-lw/2:n.t==="right"?p[0]+dx-lw:p[0]+dx;if(sx<4||sx+lw>W-4)return;if(!n.solo&&dd<10){c.fillStyle="#fff";c.beginPath();c.arc(p[0],p[1],2.4,0,7);c.fill()}c.strokeStyle="rgba(5,7,12,.85)";c.lineWidth=3;c.strokeText(n.n,p[0]+(n.solo?0:dx),p[1]+(n.dy||0));c.fillStyle=n.solo?"#c9d2de":"#fff";c.fillText(n.n,p[0]+(n.solo?0:dx),p[1]+(n.dy||0))});
    c.globalAlpha=1;
    if(M.dopo)M.dopo(c,W,H);
  };
  function ridisegna(){if(attesa)return;attesa=requestAnimationFrame(function(){attesa=0;M.disegna()})}
  M.ridisegna=ridisegna;M.misura();return M;
}
window.MappaUA={anelli:function(a){return traccia(a,true)},traccia:function(a){return traccia([].concat.apply([],a),true)},X:X,Y:Y,pronta:Promise.all([geo,immagini]).then(function(r){return r[0]}),crea:Mappa,base:B,vive:function(){return T.ok===true}};
})();
