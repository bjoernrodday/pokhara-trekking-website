// Enge Galerie: jedes Bild kommt in die gerade kürzeste Spalte, danach gleichen Tauschschritte die Spalten aus. Ohne JavaScript greifen CSS-Spalten.
(function(){
  var g=document.querySelector('.gal'); if(!g) return;
  var items=[].slice.call(g.children), last=0;
  function r(a){var i=a.querySelector('img');return i.getAttribute('height')/i.getAttribute('width')}
  function ram(a){return /\bRam\b/.test(a.querySelector('img').alt)}
  function lay(){
    var n=innerWidth>1700?7:innerWidth>1100?6:innerWidth>760?5:3; if(n===last) return; last=n;
    var c=[],h=[],i,j,k,l; for(i=0;i<n;i++){c.push([]);h.push(0)}
    items.forEach(function(a){k=h.indexOf(Math.min.apply(null,h));c[k].push(a);h[k]+=r(a)});
    for(var t=0;t<60;t++){
      i=h.indexOf(Math.max.apply(null,h));j=h.indexOf(Math.min.apply(null,h));var d=h[i]-h[j],best=null;
      for(k=0;k<c[i].length;k++)for(l=0;l<c[j].length;l++){var m=r(c[i][k])-r(c[j][l]),q=Math.abs(d-2*m);if(m>0&&q<d-.02&&(!best||q<best[0]))best=[q,k,l,m]}
      if(!best) break; var x=c[i][best[1]];c[i][best[1]]=c[j][best[2]];c[j][best[2]]=x;h[i]-=best[3];h[j]+=best[3];
    }
    // Zwei Fotos mit Ram nicht direkt untereinander: das zweite wandert ans Spaltenende
    c.forEach(function(a){for(var i=1;i<a.length-1;i++)if(ram(a[i])&&ram(a[i-1])){a.push(a.splice(i,1)[0]);break}});
    g.textContent='';g.style.setProperty('--n',n);
    c.forEach(function(a){var e=document.createElement('div');e.className='col';a.forEach(function(x){e.appendChild(x)});g.appendChild(e)});g.classList.add('on');
  }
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
