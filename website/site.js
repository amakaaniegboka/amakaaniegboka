
(function(){
  /* work index preview */
  var rows=document.querySelectorAll('.row[data-pv]');
  var pvs=document.querySelectorAll('.pv');
  function show(id){
    rows.forEach(function(r){r.classList.toggle('on',r.dataset.pv===id)});
    pvs.forEach(function(p){p.classList.toggle('on',p.id===id)});
  }
  rows.forEach(function(r){
    r.addEventListener('mouseenter',function(){show(r.dataset.pv)});
    r.addEventListener('focusin',function(){show(r.dataset.pv)});
  });

  /* lightbox */
  var dlg=document.createElement('dialog');dlg.className='lb';
  dlg.innerHTML='<form method="dialog"><button>Close</button></form><img alt="">';
  document.body.appendChild(dlg);
  function openBig(src,alt){
    var big=dlg.querySelector('img');big.src=src;big.alt=alt||'';
    if(dlg.showModal){dlg.showModal()}
  }
  dlg.addEventListener('click',function(e){if(e.target===dlg){dlg.close()}});

  /* screen explorer */
  document.querySelectorAll('.explorer').forEach(function(ex){
    var tabs=ex.querySelectorAll('.ex-tabs button');
    var items=[].slice.call(ex.querySelectorAll('.ex-list li'));
    var img=ex.querySelector('.ex-view img');
    var view=ex.querySelector('.ex-view');
    var ttl=ex.querySelector('.ttl');
    var cnt=ex.querySelector('.cnt');
    var note=ex.querySelector('.ex-note');
    var group=tabs.length?tabs[0].dataset.g:'';
    var cur=null;
    function visible(){return items.filter(function(li){return !li.hidden})}
    function setGroup(g){
      group=g;
      tabs.forEach(function(t){t.classList.toggle('on',t.dataset.g===g)});
      items.forEach(function(li){li.hidden=(tabs.length&&li.dataset.g!==g)});
      pick(visible()[0]);
    }
    function pick(li){
      if(!li){return}
      cur=li;
      items.forEach(function(x){x.firstElementChild.classList.toggle('on',x===li)});
      var b=li.firstElementChild;
      img.classList.add('swap');
      var next=new Image();
      next.onload=function(){img.src=b.dataset.src;img.alt=b.dataset.alt;img.classList.remove('swap');view.scrollTop=0};
      next.src=b.dataset.src;
      ttl.textContent=b.textContent;
      note.textContent=b.dataset.note||'';
      var v=visible();cnt.textContent=(v.indexOf(li)+1)+' of '+v.length;
    }
    function step(d){
      var v=visible();var i=v.indexOf(cur);
      pick(v[(i+d+v.length)%v.length]);
    }
    items.forEach(function(li){li.firstElementChild.addEventListener('click',function(){pick(li)})});
    tabs.forEach(function(t){t.addEventListener('click',function(){setGroup(t.dataset.g)})});
    ex.querySelector('.prev').addEventListener('click',function(){step(-1)});
    ex.querySelector('.next').addEventListener('click',function(){step(1)});
    ex.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowDown'){if(e.target.closest('.ex-list')||e.target.closest('.ex-bar')){e.preventDefault();step(1)}}
      if(e.key==='ArrowLeft'||e.key==='ArrowUp'){if(e.target.closest('.ex-list')||e.target.closest('.ex-bar')){e.preventDefault();step(-1)}}
    });
    view.addEventListener('click',function(){openBig(img.src,img.alt)});
    if(tabs.length){setGroup(group)}else{pick(items[0])}
  });

  /* article filters */
  document.querySelectorAll('.filters').forEach(function(f){
    var cards=document.querySelectorAll('.card[data-cat]');
    f.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(){
        f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});
        cards.forEach(function(c){c.hidden=(b.dataset.cat!=='all'&&c.dataset.cat!==b.dataset.cat)});
      });
    });
  });

  /* jump bar highlight */
  var links=[].slice.call(document.querySelectorAll('.jump a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on')}}
      });
    },{rootMargin:'-30% 0px -60% 0px'});
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el){io.observe(el)}});
  }
})();
