(function(){
  var WA='5567992894749', q=function(s,c){return (c||document).querySelector(s)}, qa=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var ab=q('.abre'); if(ab) ab.onclick=function(){var o=document.body.classList.toggle('menu');ab.setAttribute('aria-expanded',o)};
  qa('.nav ul a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu')})});
  /* janelas: especialidades, formulário e fotos */
  function abre(id){var d=document.getElementById(id); if(d&&d.showModal&&!d.open) d.showModal()}
  document.addEventListener('click',function(e){
    var f=e.target.closest('[data-form]');
    if(f&&q('#form')){e.preventDefault();var o=f.closest('dialog');if(o)o.close();var s=q('#form [name=assunto]');if(f.dataset.form)s.value=f.dataset.form;abre('form');return}
    var b=e.target.closest('[data-abre]'); if(b){abre(b.dataset.abre);return}
    var g=e.target.closest('[data-foto]'); if(g){var i=q('#foto img');i.src=g.dataset.foto;i.alt=q('img',g).alt;abre('foto');return}
    var d=e.target.closest('dialog'); if(d&&(e.target===d||e.target.closest('.fecha'))) d.close();
  });
  function hash(){if(/^#esp-/.test(location.hash)) abre(location.hash.slice(1))} addEventListener('hashchange',hash); hash();
  /* formulário: abre a conversa com a recepção já preenchida */
  qa('form').forEach(function(f){f.addEventListener('submit',function(e){
    e.preventDefault(); var er=q('.erro',f), ruim=null;
    qa('[required]',f).forEach(function(c){var ok=c.checkValidity()&&c.value.trim();c.setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!ruim)ruim=c});
    if(ruim){er.textContent='Preencha o campo "'+ruim.dataset.nome+'" para continuar.';ruim.focus();return} er.textContent='';
    var v=function(n){var c=q('[name='+n+']',f);return c?c.value.trim():''};
    var t='Olá! Vim pelo site e gostaria de falar com um advogado.\n\nAssunto: '+v('assunto')+'\nNome: '+v('nome')+'\nCelular: '+v('celular')+'\nE-mail: '+v('email')+(v('mensagem')?'\n\n'+v('mensagem'):'');
    var u='https://wa.me/'+WA+'?text='+encodeURIComponent(t), w=null; try{w=window.open(u,'_blank')}catch(x){} if(!w) location.href=u;
  })});
  /* linha do tempo */
  var tr=q('.trilho'); if(tr) qa('.setas button').forEach(function(b){b.onclick=function(){tr.scrollBy({left:+b.dataset.d*q('.marco').offsetWidth*2,behavior:'smooth'})}});
  /* filme da abertura */
  var v=q('.hero video'); if(v){
    var calmo=matchMedia('(prefers-reduced-motion:reduce)').matches, m=matchMedia('(max-width:860px) and (orientation:portrait)').matches, p=q('.pausa');
    v.src='assets/'+(m?'hero-mobile':innerWidth*devicePixelRatio>2200?'hero-1440':'hero-1080')+'.mp4';
    var ic=function(){p.innerHTML=v.paused?'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6z"/></svg>':'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 2h3.5v12H3zM9.500 2H13v12H9.500z"/></svg>';p.setAttribute('aria-label',v.paused?'Reproduzir vídeo':'Pausar vídeo')};
    v.onplay=v.onpause=ic; ic(); p.onclick=function(){v.paused?v.play():v.pause()}; if(!calmo){var r=v.play();r&&r.catch&&r.catch(ic)}
  }
})();
