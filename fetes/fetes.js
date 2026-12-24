/* Habillage des fêtes de fin d'année — Rapide BTP
   Actif automatiquement du 1er décembre au 15 janvier :
   - jusqu'au 25 décembre : « Joyeux Noël »
   - du 26 décembre au 15 janvier : « Bonne année »
   Pour tester : ajouter ?fete=noel, ?fete=an ou ?fete=off à l'adresse. */
(function(){
  var q=new URLSearchParams(location.search).get('fete');
  var now=new Date(),m=now.getMonth(),d=now.getDate(),y=now.getFullYear();
  var actif=(m===11)||(m===0&&d<=15);
  var phase=(m===11&&d<=25)?'noel':'an';
  if(q==='off')actif=false; else if(q==='noel'||q==='an'){actif=true;phase=q;}
  if(!actif)return;
  var an=(m===11)?y+1:y;              // l'année qui commence
  var WA='https://wa.me/2250703785525?text=';
  var CH='https://xnqckite.mychariow.com/minicite';
  var root=document.documentElement;
  root.classList.add('fete-on','fete-'+phase);
  var $=function(s){return document.querySelector(s)};
  var noel=phase==='noel';

  /* 1. ruban en haut de page */
  var cleR='fete-ruban-'+phase+'-'+an,ferme=false;
  try{ferme=sessionStorage.getItem(cleR)==='1'}catch(e){}
  if(!ferme){
    var r=document.createElement('div');r.className='fete-ruban'+(noel?'':' an');r.setAttribute('role','region');r.setAttribute('aria-label','Message des fêtes');
    r.innerHTML='<div class="wrap"><i class="fa-solid '+(noel?'fa-gifts':'fa-champagne-glasses')+'"></i><p>'+(noel
      ?'<b>Joyeux Noël !</b> Offre des fêtes : plans + devis sur mesure dès <b>30 000 F CFA</b>.'
      :'<b>Bonne année '+an+' !</b> Le loyer, recevez-le : mini-cité 4 logements à <b>50\u00a0000\u00a0F</b>.')+'</p>'
      +'<a class="go" href="'+(noel?WA+encodeURIComponent('PLAN – Bonjour Rapide BTP, je profite de l’offre des fêtes : plans + devis dès 30 000 F CFA.'):'#promotions')+'"'+(noel?' target="_blank" rel="noopener"':'')+'>J’en profite</a>'
      +'<button type="button" aria-label="Fermer le message">&times;</button></div>';
    document.body.insertBefore(r,document.body.firstChild);
    r.querySelector('button').addEventListener('click',function(){r.remove();try{sessionStorage.setItem(cleR,'1')}catch(e){}});
  }

  /* 2. guirlande lumineuse sous l'en-tête */
  var h=$('header');
  if(h){var g=document.createElement('div');g.className='fete-guirlande';g.setAttribute('aria-hidden','true');
    var cols=noel?['#e53935','#ffd54a','#43a047','#42a5f5']:['#f5c542','#ffffff','#f5c542','#ff8a65'],html='';
    for(var i=0;i<60;i++)html+='<span style="left:'+(i*1.7+.4)+'%;color:'+cols[i%4]+';background:'+cols[i%4]+';animation-delay:'+((i%5)*.3)+'s"></span>';
    g.innerHTML=html;h.appendChild(g);}

  /* 3. logo avec bonnet pendant Noël */
  var lb=$('header .lbadge');
  if(lb&&noel){var im=new Image();im.className='lg-noel';im.alt='Logo Rapide BTP – édition Noël';im.src='images/embleme-noel-120.png';im.srcset='images/embleme-noel-120.png 1x, images/embleme-noel-180.png 1.5x';lb.appendChild(im);}

  /* 4. pastille dans l'accueil + badge tournant */
  var hw=$('#top .wrap');
  if(hw){var p=document.createElement('div');p.className='fete-pastille'+(noel?'':' an');
    p.innerHTML='<i class="fa-solid '+(noel?'fa-tree':'fa-star')+'"></i>'+(noel?'Joyeux Noël et bonnes fêtes':'Bonne et heureuse année '+an);
    hw.insertBefore(p,hw.firstChild);}
  var tp=$('#top .badge textPath');if(tp)tp.textContent=noel?'OFFRE DES FÊTES • DÈS 30 000 F • ':'BONNE ANNÉE '+an+' • DÈS 30 000 F • ';

  /* 5. section des vœux */
  var apres=$('#offres');
  if(apres){
    var s=document.createElement('section');s.id='voeux';s.className='fete-voeux'+(noel?'':' an');
    var titre=noel?'Joyeux Noël et <span>bonnes fêtes</span> de fin d’année':'Bonne et heureuse <span>année '+an+'</span>';
    var msg=noel
      ?'Toute l’équipe Rapide BTP vous remercie pour votre confiance et vous souhaite un joyeux Noël, dans la paix et la joie en famille. Profitez des fêtes pour préparer votre projet : en '+an+', votre maison peut enfin sortir de terre.'
      :'Toute l’équipe Rapide BTP vous présente ses meilleurs vœux de santé, de paix et de réussite pour '+an+'. Que cette année soit celle où votre projet devient réalité : nous serons à vos côtés, du premier plan à la remise des clés.';
    s.innerHTML='<div class="wrap grid"><div>'
      +'<div class="tagf"><i class="fa-solid '+(noel?'fa-gift':'fa-champagne-glasses')+'"></i>Les vœux de Rapide BTP</div>'
      +'<h2>'+titre+'</h2><p class="msg">'+msg+'</p>'
      +'<div class="sig"><img src="images/ephraim-portrait.jpg" alt=""><div><b>Ephraïm OTTRO</b><small>Chef projet développement immobilier et BTP · Rapide BTP</small></div></div>'
      +'</div><div class="fete-carte">'
      +'<h3><i class="fa-solid fa-list-check"></i> Mes résolutions '+an+'</h3>'
      +'<ul class="fete-reso"><li><i></i><s>Faire du sport</s></li><li><i></i><s>Moins de téléphone</s></li><li><i></i><s>Manger sain</s></li><li class="ok"><i class="fa-solid fa-check"></i>Construire, enfin !</li></ul>'
      +'<div class="fete-compte" id="fete-compte" aria-live="polite"></div>'
      +'<div class="fete-cta"><a class="btn fete-btn-or" href="'+WA+encodeURIComponent('PLAN – Bonjour Rapide BTP, je veux construire en '+an+'. Je profite de l’offre plans + devis dès 30 000 F CFA.')+'" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i>Plans + devis dès 30\u00a0000\u00a0F</a>'
      +'<a class="btn fete-btn-blanc" href="'+CH+'" target="_blank" rel="noopener"><i class="fa-solid fa-city"></i>'+(Date.now()<Date.UTC(2027,0,2)?'Mini-cité à 10 000 F':'Plans mini-cité')+'</a></div>'
      +'</div></div>';
    apres.parentNode.insertBefore(s,apres.nextSibling);
    var cp=$('#fete-compte'),cible=new Date(an,0,1,0,0,0);
    var tick=function(){var t=cible-new Date();
      if(t<=0){cp.innerHTML='';cp.style.display='none';return false}
      var j=Math.floor(t/864e5),hh=Math.floor(t/36e5)%24,mm=Math.floor(t/6e4)%60,ss=Math.floor(t/1e3)%60;
      cp.innerHTML='<div><b>'+j+'</b><small>jours</small></div><div><b>'+hh+'</b><small>heures</small></div><div><b>'+mm+'</b><small>min</small></div><div><b>'+ss+'</b><small>s</small></div>';return true};
    if(tick()){var it=setInterval(function(){if(!tick())clearInterval(it)},1000);}
  }

  /* 6. carte de vœux surgissante (une fois par période) */
  var cleP='fete-pop-'+phase+'-'+an,vu=false;
  try{vu=localStorage.getItem(cleP)==='1'}catch(e){}
  if(!vu){
    var pop=document.createElement('div');pop.className='fete-pop'+(noel?'':' an');pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','true');pop.setAttribute('aria-label',noel?'Joyeux Noël':'Bonne année');
    pop.innerHTML='<div class="c"><button class="x" type="button" aria-label="Fermer">&times;</button><div class="ftop">'
      +'<img src="'+(noel?'images/embleme-noel-180.png':'images/embleme-sombre-180.png')+'" alt="">'
      +'<h3>'+(noel?'Joyeux Noël !':'Bonne année '+an+' !')+'</h3><p>'+(noel?'Toute l’équipe Rapide BTP vous souhaite de bonnes fêtes.':'Meilleurs vœux de toute l’équipe Rapide BTP.')+'</p></div>'
      +'<div class="body"><p>'+(noel?'Pour les fêtes : <b>plans + devis sur mesure dès 30 000 F CFA</b>. Votre maison, chiffrée avant la première brique.':'En '+an+', faites travailler votre terrain : <b>mini-cité 4 logements à 50\u00a0000\u00a0F</b> au lieu de 200\u00a0000\u00a0F.')+'</p>'
      +'<a class="btn b-wa" href="'+WA+encodeURIComponent((noel?'PLAN – Bonjour Rapide BTP, je profite de l’offre des fêtes (plans + devis dès 30 000 F CFA).':'PLAN – Bonjour Rapide BTP, je veux construire en '+an+'.'))+'" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i>J’en profite sur WhatsApp</a>'
      +'<a class="btn b-ye" href="'+(noel?'#devis':CH)+'"'+(noel?'':' target="_blank" rel="noopener"')+'>'+(noel?'Estimer ma maison':'Voir la mini-cité')+'</a>'
      +'<button class="later" type="button">Plus tard</button></div></div>';
    document.body.appendChild(pop);
    var fermer=function(){pop.classList.remove('on');try{localStorage.setItem(cleP,'1')}catch(e){}};
    pop.querySelector('.x').addEventListener('click',fermer);pop.querySelector('.later').addEventListener('click',fermer);
    pop.addEventListener('click',function(e){if(e.target===pop||e.target.closest('a'))fermer()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')fermer()});
    setTimeout(function(){if(!document.querySelector('.lb.on,.modal.on'))pop.classList.add('on')},10500);
  }

  /* 7. neige (Noël) ou confettis (nouvel an), légers */
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cv=document.createElement('canvas');cv.id='fete-ciel';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var cx=cv.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1),P=[];
  var cols=noel?['#ffffff']:['#f5c542','#ffffff','#ff8a65','#ffd54a'];
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var mob=W<700,n=Math.round(mob?Math.min(110,W/3.5):Math.min(220,W/7));
  for(var k=0;k<n;k++){var gros=Math.random()<.18;P.push({x:Math.random()*W,y:Math.random()*H,r:noel?(gros?3.2+Math.random()*2.6:1.2+Math.random()*2.4):2+Math.random()*3.2,g:gros,v:(gros?.9:.45)+Math.random()*1.1,dx:Math.random()*.6-.3,a:Math.random()*6.28,c:cols[k%cols.length],o:gros?.85+Math.random()*.15:.55+Math.random()*.4});}
  var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(f)});
  function f(){if(!run)return;cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.a+=.02;p.x+=p.dx+Math.sin(p.a)*.3;
      if(p.y>H+10){p.y=-10;p.x=Math.random()*W}
      cx.globalAlpha=p.o;cx.fillStyle=p.c;
      if(noel){if(p.g){cx.shadowColor='#fff';cx.shadowBlur=8}cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();if(p.g)cx.shadowBlur=0}
      else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore()}}
    cx.globalAlpha=1;requestAnimationFrame(f)}
  requestAnimationFrame(f);
})();

/* ===== Magie de Noël : sapins, festons, feu d'artifice ===== */
(function(){
  var root=document.documentElement;if(!root.classList.contains('fete-on'))return;
  var noel=root.classList.contains('fete-noel');
  var $=function(s){return document.querySelector(s)};
  var reduit=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* sapin décoré (SVG) */
  function sapin(id){
    var lum='',c=['#ff3b30','#ffd54a','#4fc3f7','#ffffff','#ff9800'];
    var pts=[[60,52],[46,78],[76,74],[52,100],[88,104],[36,108],[64,128],[30,140],[96,138],[50,160],[80,164],[22,172],[104,170],[60,184]];
    for(var i=0;i<pts.length;i++)lum+='<circle class="lum" cx="'+pts[i][0]+'" cy="'+pts[i][1]+'" r="4" fill="'+c[i%5]+'" style="animation-delay:'+(i%4)*.35+'s"/>';
    return '<svg viewBox="0 0 120 230" aria-hidden="true"><defs><linearGradient id="v'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#1b5e20"/><stop offset=".55" stop-color="#2e7d32"/><stop offset="1" stop-color="#14451a"/></linearGradient></defs>'
      +'<rect x="51" y="192" width="18" height="30" rx="3" fill="#6d4c41"/>'
      +'<path d="M60 22 L100 86 L80 86 L112 140 L88 140 L118 196 L2 196 L32 140 L8 140 L40 86 L20 86 Z" fill="url(#v'+id+')"/>'
      +'<path d="M28 92 Q60 112 92 92 M20 146 Q60 170 100 146" stroke="#ffd54a" stroke-width="3" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>'
      +lum
      +'<path class="etoile" d="M60 2 l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffd54a"/>'
      +'<rect x="8" y="204" width="26" height="18" rx="2" fill="#c62828"/><rect x="19" y="204" width="4" height="18" fill="#ffd54a"/>'
      +'<rect x="86" y="206" width="24" height="16" rx="2" fill="#1565c0"/><rect x="96" y="206" width="4" height="16" fill="#fff"/>'
      +'</svg>';
  }
  /* feston de sapin avec boules (SVG, se répète en largeur) */
  var nFeston=0;
  function feston(){
    var id='aig'+(++nFeston),b='',col=['#e53935','#ffd54a','#1e88e5','#ffd54a'];
    for(var i=0;i<4;i++){var x=25+i*50;b+='<line x1="'+x+'" y1="'+(i%2?20:22)+'" x2="'+x+'" y2="32" stroke="#bfa040" stroke-width="1"/><circle cx="'+x+'" cy="37" r="6" fill="'+col[i]+'"/><circle cx="'+(x-2)+'" cy="35" r="1.8" fill="#fff" opacity=".7"/>';}
    return '<svg viewBox="0 0 200 46" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="'+id+'" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 L4 0 M4 8 L8 4" stroke="#43a047" stroke-width="2"/></pattern></defs>'
      +'<path d="M0 4 Q50 30 100 4 Q150 30 200 4" stroke="#1b5e20" stroke-width="10" fill="none" stroke-linecap="round"/>'
      +'<path d="M0 4 Q50 30 100 4 Q150 30 200 4" stroke="url(#'+id+')" stroke-width="10" fill="none"/>'
      +'<path d="M0 4 Q50 30 100 4 Q150 30 200 4" stroke="#c62828" stroke-width="2" fill="none" stroke-dasharray="6 8"/>'+b+'</svg>';
  }
  function poseFeston(el,haut){if(!el)return;if(getComputedStyle(el).position==='static')el.style.position='relative';
    var f=document.createElement('div');f.className='fete-feston';f.style.top=(haut||0)+'px';
    var w=el.clientWidth||innerWidth,n=Math.max(2,Math.round(w/260)),h='';for(var i=0;i<n;i++)h+='<div style="flex:1">'+feston()+'</div>';
    f.style.display='flex';f.innerHTML=h;el.appendChild(f);}

  if(noel){
    var hero=$('#top');
    if(hero){poseFeston(hero,0);
      var g=document.createElement('div');g.className='fete-sapin g';g.innerHTML=sapin('a');hero.appendChild(g);
      var d=document.createElement('div');d.className='fete-sapin d';d.innerHTML=sapin('b');hero.appendChild(d);}
    var v=$('#voeux');
    if(v){poseFeston(v,0);var s=document.createElement('div');s.className='fete-sapin';s.innerHTML=sapin('c');v.appendChild(s);}
    var tg=$('#voeux .tagf');if(tg){var mini='';for(var q=0;q<3;q++)mini+='<svg width="16" height="22" viewBox="0 0 120 230" aria-hidden="true"><path d="M60 22 L100 86 L80 86 L112 140 L88 140 L118 196 L2 196 L32 140 L8 140 L40 86 L20 86 Z" fill="#43a047"/><circle cx="60" cy="110" r="9" fill="#ff3b30"/><circle cx="40" cy="160" r="9" fill="#ffd54a"/><circle cx="84" cy="156" r="9" fill="#4fc3f7"/><path d="M60 2 l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffd54a"/></svg>';tg.insertAdjacentHTML('beforeend','<span class="fete-tagsapins">'+mini+'</span>')}
    poseFeston($('#promotions'),0);poseFeston($('#contact'),0);
    var rp=$('.fete-ruban p');if(rp)rp.insertAdjacentHTML('afterbegin','<span class="fete-mini-sapins" aria-hidden="true"><svg width="14" height="18" viewBox="0 0 120 230"><path d="M60 22 L100 86 L80 86 L112 140 L88 140 L118 196 L2 196 L32 140 L8 140 L40 86 L20 86 Z" fill="#43a047"/><path d="M60 2 l6 13 14 1-11 9 4 14-13-8-13 8 4-14-11-9 14-1z" fill="#ffd54a"/></svg></span>');
  }

  /* feu d'artifice à l'ouverture (une fois par visite) */
  if(reduit)return;
  var vu=false;try{vu=sessionStorage.getItem('fete-feu')==='1'}catch(e){}
  if(vu&&!/[?&]fete=/.test(location.search))return;
  try{sessionStorage.setItem('fete-feu','1')}catch(e){}
  var an=(new Date().getMonth()===11)?new Date().getFullYear()+1:new Date().getFullYear();
  var voile=document.createElement('div');voile.className='fete-voile';document.body.appendChild(voile);
  var msg=document.createElement('div');msg.className='fete-feu-msg';msg.innerHTML=(noel?'Joyeux Noël !':'Bonne année '+an+' !')+'<small>'+(noel?'Toute l’équipe Rapide BTP vous souhaite de bonnes fêtes':'Meilleurs vœux de toute l’équipe Rapide BTP')+'</small>';document.body.appendChild(msg);
  var cv=document.createElement('canvas');cv.id='fete-feu';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var cx=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W,H;
  function sz(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}sz();
  var cols=['#ffd54a','#ff5252','#69f0ae','#40c4ff','#ffffff','#ff9100','#e040fb'];
  var fus=[],eti=[],t0=performance.now(),DUREE=8000,lance=0,bouquet=false,petit=innerWidth<700;
  function fusee(){fus.push({x:W*(.15+Math.random()*.7),y:H,vy:-(H*.0115+Math.random()*H*.004),cible:H*(.15+Math.random()*.3),c:cols[Math.floor(Math.random()*cols.length)]})}
  function eclate(f){var n=(petit?70:100)+Math.floor(Math.random()*50),c2=cols[Math.floor(Math.random()*cols.length)];
    for(var i=0;i<n;i++){var a=Math.PI*2*i/n,v=2.2+Math.random()*4;eti.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:1,c:i%3?f.c:c2})}}
  function f(now){var t=now-t0;cx.globalCompositeOperation='destination-out';cx.fillStyle='rgba(0,0,0,.22)';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    if(t<DUREE-2600&&now-lance>(petit?200:150)){fusee();fusee();if(Math.random()<.6)fusee();lance=now}
    if(!bouquet&&t>DUREE-2600){bouquet=true;for(var b=0;b<(petit?8:14);b++)fusee()}
    for(var i=fus.length-1;i>=0;i--){var p=fus[i];p.y+=p.vy;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,2.4,0,6.283);cx.fill();if(p.y<=p.cible){eclate(p);fus.splice(i,1)}}
    for(var j=eti.length-1;j>=0;j--){var e=eti[j];e.vx*=.985;e.vy=e.vy*.985+.045;e.x+=e.vx;e.y+=e.vy;e.v-=.0095;
      if(e.v<=0){eti.splice(j,1);continue}cx.globalAlpha=e.v;cx.fillStyle=e.c;cx.beginPath();cx.arc(e.x,e.y,2.2,0,6.283);cx.fill();if(Math.random()<.04){cx.fillStyle='#fff';cx.fillRect(e.x,e.y,1.6,1.6)}}
    cx.globalAlpha=1;
    if(t>DUREE){cv.style.opacity='0';voile.style.opacity='0';setTimeout(function(){cv.remove();voile.remove();msg.remove()},1300);return}
    requestAnimationFrame(f)}
  requestAnimationFrame(f);
})();
