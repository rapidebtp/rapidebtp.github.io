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
      +'<div class="sig"><img src="images/ephraim-portrait.jpg" alt=""><div><b>Ephraïm OTTRO</b><small>Directeur technique · Rapide BTP</small></div></div>'
      +'</div><div class="fete-carte">'
      +'<h3><i class="fa-solid fa-list-check"></i> Mes résolutions '+an+'</h3>'
      +'<ul class="fete-reso"><li><i></i><s>Faire du sport</s></li><li><i></i><s>Moins de téléphone</s></li><li><i></i><s>Manger sain</s></li><li class="ok"><i class="fa-solid fa-check"></i>Construire, enfin !</li></ul>'
      +'<div class="fete-compte" id="fete-compte" aria-live="polite"></div>'
      +'<div class="fete-cta"><a class="btn fete-btn-or" href="'+WA+encodeURIComponent('PLAN – Bonjour Rapide BTP, je veux construire en '+an+'. Je profite de l’offre plans + devis dès 30 000 F CFA.')+'" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i>Plans + devis dès 30\u00a0000\u00a0F</a>'
      +'<a class="btn fete-btn-blanc" href="'+CH+'" target="_blank" rel="noopener"><i class="fa-solid fa-city"></i>Mini-cité à 50 000 F</a></div>'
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
    setTimeout(function(){if(!document.querySelector('.lb.on,.modal.on'))pop.classList.add('on')},7000);
  }

  /* 7. neige (Noël) ou confettis (nouvel an), légers */
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var cv=document.createElement('canvas');cv.id='fete-ciel';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var cx=cv.getContext('2d'),W,H,dpr=Math.min(2,window.devicePixelRatio||1),P=[];
  var cols=noel?['#ffffff']:['#f5c542','#ffffff','#ff8a65','#ffd54a'];
  function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var n=Math.round(Math.min(70,Math.max(25,W/20)));
  for(var k=0;k<n;k++)P.push({x:Math.random()*W,y:Math.random()*H,r:noel?1+Math.random()*2.4:2+Math.random()*3,v:.3+Math.random()*.9,dx:Math.random()*.6-.3,a:Math.random()*6.28,c:cols[k%cols.length],o:.45+Math.random()*.45});
  var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(f)});
  function f(){if(!run)return;cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.a+=.02;p.x+=p.dx+Math.sin(p.a)*.3;
      if(p.y>H+10){p.y=-10;p.x=Math.random()*W}
      cx.globalAlpha=p.o;cx.fillStyle=p.c;
      if(noel){cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fill()}
      else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore()}}
    cx.globalAlpha=1;requestAnimationFrame(f)}
  requestAnimationFrame(f);
})();
