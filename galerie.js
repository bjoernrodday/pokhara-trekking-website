// Versetzte Spalten wie in der Sternkarte: jedes Bild kommt in die gerade kürzeste Spalte. Ohne JavaScript greifen CSS-Spalten.
(function(){
  var g=document.querySelector('.gal'); if(!g) return;
  var items=[].slice.call(g.children), last=0;
  function lay(){
    var n=innerWidth>760?3:2; if(n===last) return; last=n;
    var cols=[],h=[]; for(var i=0;i<n;i++){var c=document.createElement('div');c.className='col';cols.push(c);h.push(0)}
    items.forEach(function(f){var im=f.querySelector('img'),k=h.indexOf(Math.min.apply(null,h));cols[k].appendChild(f);h[k]+=im.getAttribute('height')/im.getAttribute('width')+.12});
    g.textContent='';cols.forEach(function(c){g.appendChild(c)});g.classList.add('on');
  }
  lay(); addEventListener('resize',lay);
  var d=document.querySelector('.big'); if(!d||!d.showModal) return;
  var im=d.querySelector('img'),t=d.querySelector('p'),cur=0,x0=null;
  function show(i){cur=(i+items.length)%items.length;var a=items[cur].querySelector('a');im.src=a.href;im.alt=a.querySelector('img').alt;t.textContent=items[cur].querySelector('figcaption').textContent}
  items.forEach(function(f,i){f.querySelector('a').addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();show(i);d.showModal()})});
  d.querySelector('.bx').onclick=function(){d.close()};d.querySelector('.bp').onclick=function(){show(cur-1)};d.querySelector('.bn').onclick=function(){show(cur+1)};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  d.addEventListener('touchstart',function(e){x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
  d.addEventListener('touchend',function(e){if(x0===null)return;var m=e.changedTouches[0].clientX-x0;if(Math.abs(m)>45)show(cur+(m<0?1:-1));x0=null});
})();
