/* Il bluff in numeri + Chi comanda dove */
(function(){
"use strict";
var R=window.Radar,U=window.MappaUA,F=R.fmt;
// ---------- rivendicato contro calcolato, anno per anno ----------
var box=document.querySelector("#b-barre");
if(box)R.loadCSV(U.base+"data/bluff.csv").then(function(r){
  var D=r.map(function(d){var o={anno:d.anno,isw:R.num(d.isw),mosca:R.num(d.mosca),nota:d.nota};o.v=o.mosca/o.isw;return o}),tip=R.tooltip(box),svg=d3.select(box).append("svg").attr("role","img").attr("aria-label",D.map(function(d){return d.anno+": Putin "+F(d.mosca)+" chilometri quadrati, Isw "+F(d.isw)}).join("; "));
  R.responsive(box,function(w,fase){svg.selectAll("*").remove();var st=w<520,hb=st?44:50,passo=hb+44,rx=st?62:96,x=d3.scaleLinear([0,8100],[0,w-rx]),H=passo*D.length-6;svg.attr("width",w).attr("height",H);
    var g=svg.selectAll("g").data(D).join("g").attr("class","mark").attr("transform",function(_,i){return "translate(0,"+(i*passo+24)+")"});
    g.append("text").attr("class","series-label").attr("y",-9).text(function(d){return d.anno+(d.nota?", fino al 10 dicembre":"")});
    var cresce=function(s,k,h,y){R.enter(s,fase,function(q){q.attr("d",R.barPathH(1,y,0,h,2))},function(q){if(q.attrTween)q.attrTween("d",function(d){return function(t){return R.barPathH(1,y,x(d[k])*t,h,2)}});else q.attr("d",function(d){return R.barPathH(1,y,x(d[k]),h,2)})})};
    cresce(g.append("path").style("fill","var(--red)").style("fill-opacity",.1).style("stroke","var(--red)").style("stroke-width",1.5).style("stroke-dasharray","5 4"),"mosca",hb,0);
    cresce(g.append("path").style("fill","var(--blue)"),"isw",hb-14,7);
    g.append("text").attr("y",hb/2).attr("dy",".35em").attr("x",function(d){return x(d.isw)>90?12:x(d.isw)+10}).style("font-size","14px").style("font-weight",700).style("fill",function(d){return x(d.isw)>90?"#fff":"var(--ink)"}).text(function(d){return (d.anno==="2024"?"Isw ":"")+F(d.isw)});
    g.append("text").attr("y",-9).attr("x",function(d){return x(d.mosca)}).attr("text-anchor","end").style("font-size","14px").style("font-weight",700).style("fill","var(--red)").text(function(d){return (d.anno==="2024"?"Putin ":"")+F(d.mosca)});
    g.append("text").attr("x",w).attr("text-anchor","end").attr("y",hb/2+1).attr("dy",".35em").style("font-size",function(d){return d.v>10?(st?"25px":"34px"):(st?"17px":"20px")}).style("font-weight",700).style("letter-spacing","-.03em").style("fill",function(d){return d.v>10?"var(--red)":"var(--ink-2)"}).text(function(d){return "×"+F(d.v,d.v>10?0:1)});
    g.append("rect").attr("class","hit").attr("width",w).attr("height",passo-8).attr("y",-24).on("pointerenter pointerdown",function(ev,d){g.classed("is-dimmed",function(q){return q!==d});tip.show(R.tipHTML({title:d.anno,value:F(d.mosca-d.isw),unit:"km² di differenza",rows:[["Putin",F(d.mosca)],["Isw, saldo netto",F(d.isw,2)]],note:d.nota||null}),w*.4,D.indexOf(d)*passo+70)}).on("pointerleave",function(){g.classed("is-dimmed",false);tip.hide()})});
  R.dismissOutside(box,tip.hide);
}).catch(function(e){R.fail("#b-barre",e)});
// ---------- cento quadratini per regione ----------
var gr=document.querySelector("#griglie");
if(gr)R.loadCSV(U.base+"data/regioni.csv").then(function(D){
  D.forEach(function(d){d.v=R.num(d.controllo);d.m=R.num(d.mosca);var q=document.createElement("div");q.className="reg";
    // le celle partono dal basso a destra: la quota parziale di una cella è resa con la larghezza
    var s="";for(var i=0;i<100;i++){var col=9-Math.floor(i/10),riga=9-i%10,x=col*10,y=riga*10,pieno=Math.max(0,Math.min(1,d.v-i)),dice=d.m!=null&&i<d.m&&pieno<1;
      s+='<rect x="'+x+'" y="'+y+'" width="8.6" height="8.6" fill="#3f8bed"/>';
      if(dice)s+='<rect x="'+x+'" y="'+y+'" width="8.6" height="8.6" fill="#05070c"/><rect x="'+(x+.5)+'" y="'+(y+.5)+'" width="7.6" height="7.6" fill="#e6363333" stroke="#ff7f7b" stroke-width=".9" stroke-dasharray="2 1.4"/>';
      if(pieno)s+='<rect class="cr" style="--i:'+i+'" x="'+(x+8.6*(1-pieno)).toFixed(2)+'" y="'+y+'" width="'+(8.6*pieno).toFixed(2)+'" height="8.6" fill="#e63633"/>'}
    q.innerHTML="<h3>"+d.regione+'</h3><div class="scena"><svg viewBox="0 0 98.600 98.600" role="img" aria-label="'+d.regione+": i russi controllano il "+F(d.v,1)+'%">'+s+'</svg></div><div class="v">'+F(d.v,1)+"%</div><p>"+(d.m!=null?"Per Mosca <b>"+F(d.m)+"%</b>":d.nota)+"</p>";gr.appendChild(q)});
  R.scheduleHeight();
}).catch(function(e){R.fail("#griglie",e)});
})();
