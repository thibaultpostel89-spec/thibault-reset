/* Bouton « Son » du menu, identique à l'accueil Soma Roots */
(function(){
var inner=document.querySelector('.site-nav .nav-inner');if(!inner||document.getElementById('rsSnd'))return;
var fr=(document.documentElement.lang||'').indexOf('fr')===0,LBL=fr?'Son':'Sound';
var css='.rs-snd{display:flex;align-items:center;gap:4px;margin-right:14px;flex:0 0 auto}'+
'.rs-snd button{display:inline-flex;align-items:center;gap:8px;background:none;border:0;cursor:pointer;font:600 15px "DM Serif Display",Georgia,serif;color:#4A3B2C;padding:6px 4px;position:relative}'+
'.rs-snd .b1 svg{color:#B08D57;filter:drop-shadow(0 0 4px rgba(247,201,106,.9))}'+
'.rs-snd .b1:not([aria-pressed=true])::before{content:"";position:absolute;left:-6px;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:50%;background:radial-gradient(circle,rgba(247,201,106,.55),rgba(247,201,106,0) 70%);animation:rsGlow 2.6s ease-in-out infinite;pointer-events:none}'+
'.rs-snd .b1[aria-pressed=true]{color:#B08D57}.rs-snd .b1[aria-pressed=true] svg{animation:rsPulse 2.4s ease-in-out infinite}'+
'.rs-snd .b2{width:30px;height:30px;justify-content:center;border-radius:50%;border:1px solid rgba(176,141,87,.35)!important;padding:0;color:#B08D57}.rs-snd .b2[hidden]{display:none}'+
'@keyframes rsGlow{0%,100%{opacity:.5;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}@keyframes rsPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}'+
'@media(min-width:1240px){.site-nav .nav-links a,.site-nav .nav-logo-sub,.site-nav .nav-cta{white-space:nowrap}}'+
'@media(max-width:1239px){.rs-snd .lbl{display:none}.rs-snd{margin-right:8px}}'+
'@media(max-width:700px){.rs-snd{margin-right:8px}.rs-snd .lbl{display:none}}'+
'@media(prefers-reduced-motion:reduce){.rs-snd .b1::before,.rs-snd .b1 svg{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var w=document.createElement('div');w.className='rs-snd';w.id='rsSnd';
w.innerHTML='<button type="button" class="b1" aria-pressed="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/></svg><span class="lbl">'+LBL+'</span></button><button type="button" class="b2" hidden aria-label="'+(fr?'Morceau suivant':'Next track')+'"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M5 5l9 7-9 7zM16 5h3v14h-3z"/></svg></button>';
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
