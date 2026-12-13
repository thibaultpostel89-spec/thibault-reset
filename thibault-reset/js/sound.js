/* Bouton « Son » du menu, identique à l'accueil Soma Roots */
(function(){
var inner=document.querySelector('.site-nav .nav-inner');if(!inner||document.getElementById('rsSnd'))return;
var fr=(document.documentElement.lang||'').indexOf('fr')===0,LBL=fr?'Son':'Sound';
var css='.rs-snd{display:flex;align-items:center;gap:4px;margin-right:14px;flex:0 0 auto}'+
'.rs-snd button{display:inline-flex;align-items:center;gap:8px;background:none;border:0;cursor:pointer;font:600 15px "DM Serif Display",Georgia,serif;color:#4A3B2C;padding:6px 4px;position:relative}'+
'.rs-snd .b1 svg{color:#5E7A45;filter:none}'+
'.rs-snd .b1:not([aria-pressed=true])::before{content:"";position:absolute;left:-6px;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:50%;background:radial-gradient(circle,rgba(94,122,69,.22),rgba(94,122,69,0) 70%);animation:rsGlow 2.6s ease-in-out infinite;pointer-events:none}'+
'.rs-snd .b1[aria-pressed=true]{color:#5E7A45}.rs-snd .b1[aria-pressed=true] svg{animation:rsPulse 2.4s ease-in-out infinite}'+
'.rs-snd .b2{width:30px;height:30px;justify-content:center;border-radius:50%;border:1px solid rgba(94,122,69,.35)!important;padding:0;color:#5E7A45}.rs-snd .b2[hidden]{display:none}'+
'@keyframes rsGlow{0%,100%{opacity:.5;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}@keyframes rsPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}'+
'@media(min-width:1240px){.site-nav .nav-links a,.site-nav .nav-logo-sub,.site-nav .nav-cta{white-space:nowrap}}'+

'.rs-snd .lbl{display:none!important}@media(max-width:700px){.rs-snd{margin-right:8px}}'+
'@media(prefers-reduced-motion:reduce){.rs-snd .b1::before,.rs-snd .b1 svg{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.className='rs-snd';w.id='rsSnd';
w.innerHTML='<button type="button" class="b1" aria-pressed="false" aria-label="'+LBL+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/></svg><span class="lbl">'+LBL+'</span></button><button type="button" class="b2" hidden aria-label="'+(fr?'Morceau suivant':'Next track')+'"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/></svg></button>';
inner.insertBefore(w,inner.firstChild);
var b=w.querySelector('.b1'),nx=w.querySelector('.b2'),l=w.querySelector('.lbl');
var tracks=['/audio/ambiance-1.mp3','/audio/ambiance-2.mp3','/audio/ambiance-3.mp3'],ti=0,on=false,fade;
var au=new Audio();au.preload='none';au.volume=0;
function ramp(to,done){clearInterval(fade);fade=setInterval(function(){var v=au.volume+(to>au.volume?.04:-.06);if((to>au.volume&&v>=to)||(to<=au.volume&&v<=to)){au.volume=to;clearInterval(fade);done&&done()}else au.volume=Math.max(0,Math.min(1,v))},80)}
function load(i){ti=(i+tracks.length)%tracks.length;au.src=tracks[ti];l.textContent=on?LBL+' '+(ti+1)+'/'+tracks.length:LBL}
au.addEventListener('ended',function(){load(ti+1);au.play()});
b.onclick=function(){on=!on;if(on){if(!au.src)load(0);au.play().catch(function(){});ramp(.6)}else ramp(0,function(){au.pause()});b.setAttribute('aria-pressed',on);nx.hidden=!on;l.textContent=on?LBL+' '+(ti+1)+'/'+tracks.length:LBL};
nx.onclick=function(){ramp(0,function(){load(ti+1);au.play().catch(function(){});ramp(.6)})};
})();
/* Menu ordinateur des pages RESET, identique à l'accueil Soma Roots (Son | logo | langue + Menu ⋮). Le burger reste sur mobile. */
(function(){
var nav=document.querySelector('.site-nav'),inner=nav&&nav.querySelector('.nav-inner'),links=nav&&nav.querySelector('.nav-links');if(!inner||!links||document.getElementById('rsR'))return;
var fr=(document.documentElement.lang||'').indexOf('fr')===0;
var css='@media(min-width:769px){'+
'.site-nav .nav-inner{display:grid!important;grid-template-columns:1fr auto 1fr;align-items:center;border-radius:999px!important;padding:8px 22px!important}'+
'.site-nav .rs-snd{justify-self:start}.site-nav .nav-logo{justify-self:center}.site-nav .nav-links{display:none!important}'+
'.rs-r{display:flex;align-items:center;gap:14px;justify-self:end;position:relative}'+
'.rs-lng{font:700 12px Manrope,sans-serif;letter-spacing:.08em;color:#6E6357;border:1px solid rgba(94,122,69,.35);border-radius:99px;padding:5px 10px;text-decoration:none}.rs-lng:hover{color:#5E7A45;border-color:#5E7A45}'+
'.rs-menu{background:none;border:0;cursor:pointer;color:#4A3B2C;font:500 17px "DM Serif Display",Georgia,serif;display:flex;align-items:center;gap:10px;padding:6px 4px}'+
'.rs-panel{display:none;position:absolute;right:-8px;top:calc(100% + 18px);min-width:260px;background:#FBF8F2;border:1px solid rgba(94,122,69,.3);border-radius:16px;padding:10px;box-shadow:0 18px 40px rgba(74,59,44,.14);flex-direction:column}'+
'.rs-r.open .rs-panel{display:flex}'+
'.rs-panel a,.rs-panel button{padding:11px 12px;border-radius:10px;color:#4A3B2C;font:600 14.5px Manrope,sans-serif;text-decoration:none;text-align:left;background:none;border:0;cursor:pointer}'+
'.rs-panel a:hover,.rs-panel button:hover{background:#F1EADD}'+
'.rs-panel .rs-cta{margin-top:6px;background:#4A3B2C;color:#fff;text-align:center;border-radius:99px;border:1.5px solid #4A3B2C;transition:background .3s,color .3s}.rs-panel .rs-cta:hover{background:transparent;color:#4A3B2C}'+
'}'+
'.rs-seg{display:inline-flex;padding:2px;gap:2px;border-radius:99px;border:1px solid rgba(72,84,63,.3)}.rs-seg a{font:700 12px Manrope,sans-serif;letter-spacing:.08em;color:#4a4038;text-decoration:none;padding:4px 9px;border-radius:99px}.rs-seg a.on{background:#48543F;color:#fff}.rs-seg a:not(.on):hover{color:#5E7A45}'+
'@media(max-width:768px){.rs-r{display:flex!important;align-items:center;margin-left:auto;margin-right:6px}.rs-r .rs-menu,.rs-r .rs-panel{display:none!important}.rs-seg a{padding:4px 7px;font-size:11px}.site-nav .nav-logo-sub{white-space:nowrap}.site-nav .nav-lang-mobile{display:none!important}}'+
'@media(max-width:380px){.rs-snd{margin-right:2px!important}.site-nav .nav-inner{padding-left:10px!important;padding-right:10px!important}.site-nav .nav-logo-home .nav-logo-icon{width:38px!important}.site-nav .nav-logo-title{font-size:18px!important}.site-nav .nav-logo-sub{font-size:10.5px!important}.rs-r{margin-right:4px}.rs-seg a{padding:3px 6px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var r=document.createElement('div');r.className='rs-r';r.id='rsR';
var pg=document.createElement('a');pg.className='rs-menu rs-pg';pg.href=fr?'/thibault-reset/fr/programs/':'/thibault-reset/programs/';pg.textContent='Programme';pg.style.textDecoration='none';r.appendChild(pg);
var lg=links.querySelector('.nav-lang');
if(lg){var sg=document.createElement('span');sg.className='rs-seg';sg.setAttribute('role','group');sg.setAttribute('aria-label',fr?'Langue':'Language');
 var me=document.createElement('a');me.href=location.pathname;me.textContent=fr?'FR':'EN';me.className='on';me.setAttribute('aria-current','true');me.setAttribute('hreflang',fr?'fr':'en');
 var ot=document.createElement('a');ot.href=lg.getAttribute('href');ot.textContent=lg.textContent.trim();ot.setAttribute('hreflang',lg.getAttribute('hreflang')||'');
 if(fr){sg.appendChild(me);sg.appendChild(ot)}else{sg.appendChild(ot);sg.appendChild(me)}r.appendChild(sg)}
var m=document.createElement('button');m.type='button';m.className='rs-menu';m.setAttribute('aria-expanded','false');m.innerHTML='<span>Menu</span><svg viewBox="0 0 6 20" width="6" height="18" fill="currentColor"><circle cx="3" cy="5" r="2.2"/><circle cx="3" cy="15" r="2.2"/></svg>';r.appendChild(m);
var p=document.createElement('div');p.className='rs-panel';
var home=document.createElement('a');home.href='/';home.textContent=fr?'Accueil Soma Roots':'Soma Roots home';
[].forEach.call(links.children,function(el){if(el.classList.contains('nav-lang'))return;
 if(el.tagName==='A'){var c=el.cloneNode(true);c.className='';p.appendChild(c)}
 else{var c2=document.createElement('button');c2.type='button';c2.className='rs-cta';c2.textContent=el.textContent.trim();c2.onclick=function(){r.classList.remove('open');el.click()};p.appendChild(c2)}});
p.insertBefore(home,p.querySelector('.rs-cta'));
r.appendChild(p);var bg=inner.querySelector('.nav-burger');if(bg)inner.insertBefore(r,bg);else inner.appendChild(r);
m.onclick=function(e){e.stopPropagation();var o=r.classList.toggle('open');m.setAttribute('aria-expanded',o)};
document.addEventListener('click',function(e){if(!r.contains(e.target)){r.classList.remove('open');m.setAttribute('aria-expanded','false')}});
p.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){r.classList.remove('open')})});
})();
