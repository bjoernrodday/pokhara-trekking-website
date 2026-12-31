// Enge Galerie: jedes Bild kommt in die gerade kürzeste Spalte, danach gleichen Tauschschritte die Spalten aus. Ohne JavaScript greifen CSS-Spalten.
(function(){
  var g=document.querySelector('.gal'); if(!g) return;
  var items=[].slice.call(g.children), last=0;
  function r(a){var i=a.querySelector('img');return i.getAttribute('height')/i.getAttribute('width')}
  function ram(a){return /\bRam\b/.test(a.querySelector('img').alt)}
  // Anfangs nur FIRST Fotos, "More photos" hängt je STEP weitere unten an. Vorhandene Fotos bleiben dabei an ihrem Platz.
  var FIRST=24,STEP=30,shown=items.length>FIRST+4?FIRST:items.length,btn=document.querySelector('.more'),c,h;
  function put(from){
    var n=c.length,i,j,k,l,base=c.map(function(a){return a.length});
    items.slice(from,shown).forEach(function(a){k=h.indexOf(Math.min.apply(null,h));c[k].push(a);h[k]+=r(a)});
    // Ausgleich: solange es die Spaltenhöhen angleicht, neue Fotos zwischen zwei Spalten tauschen oder verschieben
    for(var t=0;t<200;t++){
      var best=null;
      for(i=0;i<n;i++)for(j=0;j<n;j++){var d=h[i]-h[j];if(d<=0)continue;
        for(k=base[i];k<c[i].length;k++)for(l=base[j];l<=c[j].length;l++){var m=r(c[i][k])-(c[j][l]?r(c[j][l]):0),q=2*m*(d-m);if(m>0&&q>.001&&(!best||q>best[0]))best=[q,i,j,k,l,m]}}
      if(!best) break; i=best[1];j=best[2];k=best[3];l=best[4];var x=c[i][k],y=c[j][l];if(y)c[i][k]=y;else c[i].splice(k,1);c[j][l]=x;h[i]-=best[5];h[j]+=best[5];
    }
    // Zwei Fotos mit Ram nicht direkt untereinander: das zweite wandert ans Spaltenende
    c.forEach(function(a,s){for(var i=Math.max(1,base[s]);i<a.length-1;i++)if(ram(a[i])&&ram(a[i-1])){a.push(a.splice(i,1)[0]);break}});
    c.forEach(function(a,s){a.slice(base[s]).forEach(function(x){g.children[s].appendChild(x)})});
    if(btn) btn.hidden=shown>=items.length;
  }
  function lay(){
    var n=innerWidth>1700?7:innerWidth>1100?6:innerWidth>760?5:3; if(n===last) return; last=n;
    c=[];h=[];g.textContent='';g.style.setProperty('--n',n);
    for(var i=0;i<n;i++){c.push([]);h.push(0);var e=document.createElement('div');e.className='col';g.appendChild(e)}
    g.classList.add('on');put(0);
  }
  if(btn) btn.onclick=function(){var f=shown;shown=Math.min(items.length,shown+STEP);if(items.length-shown<5)shown=items.length;put(f);items[f].focus({preventScroll:true})};
  lay(); addEventListener('resize',lay);
  var d=document.querySelector('.big'); if(!d||!d.showModal) return;
  var im=d.querySelector('img'),cur=0,x0=null;
  function show(i){cur=(i+items.length)%items.length;im.src=items[cur].href;im.alt=items[cur].querySelector('img').alt}
  items.forEach(function(a,i){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();show(i);d.showModal()})});
  d.querySelector('.bx').onclick=function(){d.close()};d.querySelector('.bp').onclick=function(){show(cur-1)};d.querySelector('.bn').onclick=function(){show(cur+1)};
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  d.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  d.addEventListener('touchend',function(e){if(x0===null)return;var m=e.changedTouches[0].clientX-x0;if(Math.abs(m)>45)show(cur+(m<0?1:-1));x0=null});
})();
