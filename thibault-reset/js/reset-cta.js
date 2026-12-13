/* Pages RESET : barre de boutons en bas (comme l'accueil Soma Roots), fenêtre flottante « Crée ton programme »,
   et sur mobile menu qui se réduit au logo quand on descend. */
(function(){
var d=document,fr=(d.documentElement.lang||'').slice(0,2)==='fr',home=fr?'/':'/en/';
var T=fr?{c:'Crée ton programme de coaching',a:'Réserver un appel',x:'Fermer'}:{c:'Create your coaching programme',a:'Book a call',x:'Close'};
var st=d.createElement('style');st.textContent=
'.rs-stk{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:90;display:flex;gap:8px;align-items:center;background:rgba(72,84,63,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(198,217,165,.28);border-radius:99px;padding:7px;box-shadow:0 10px 30px rgba(0,0,0,.35);white-space:nowrap}'+
'.rs-stk button{font:700 15px Manrope,sans-serif;border-radius:99px;padding:13px 22px;cursor:pointer;transition:background .3s,color .3s,box-shadow .3s,transform .2s;line-height:1.2}'+
'.rs-stk .rs-p{background:#C6D9A5;color:#302B27;border:0}.rs-stk .rs-p:hover{background:transparent;color:#C6D9A5;box-shadow:inset 0 0 0 1.5px #C6D9A5;transform:translateY(-1px)}'+
'.rs-stk .rs-o{background:transparent;color:#C6D9A5;border:1.5px solid #C6D9A5;padding:11.5px 20px}.rs-stk .rs-o:hover{background:#C6D9A5;color:#302B27;transform:translateY(-1px)}'+
'@media(max-width:700px){.rs-stk{width:calc(100% - 20px);bottom:10px}.rs-stk button{flex:1;font-size:13.5px;padding:12px 10px;white-space:normal}.rs-stk .rs-o{flex:.7}body{padding-bottom:84px}}'+
'.rs-fr{position:fixed;inset:0;z-index:200;display:none}.rs-fr.on{display:block}.rs-fx{position:absolute;top:14px;right:14px;z-index:2;padding:10px 16px;border-radius:99px;border:1px solid rgba(255,255,255,.4);background:rgba(48,43,39,.75);color:#fff;font:700 14px Manrope,sans-serif;cursor:pointer;backdrop-filter:blur(6px)}.rs-fr iframe{width:100%;height:100%;border:0;background:transparent}html.rs-lock,html.rs-lock body{overflow:hidden}'+
'@media(max-width:768px){.site-nav .nav-inner{transition:max-width .4s ease,padding .4s ease;max-width:640px;margin-left:auto;margin-right:auto}'+
'.site-nav.rs-mini .nav-inner{max-width:70px;padding:6px;justify-content:center;cursor:pointer}'+
'.site-nav.rs-mini .nav-inner>*:not(.nav-logo),.site-nav.rs-mini .nav-logo-text-link{display:none!important}.site-nav.rs-mini .nav-logo{gap:0}'+
'.site-nav.rs-mini .nav-logo-icon{width:52px!important}}';
d.head.appendChild(st);
/* fenêtre flottante */
var fr2=d.createElement('div');fr2.className='rs-fr';d.body.appendChild(fr2);
function openF(q){fr2.innerHTML='<iframe title="Soma Roots" src="'+home+'?embed=1&'+q+'"></iframe><button type="button" class="rs-fx">'+(d.documentElement.lang==='fr'?'✕ Revenir au site':'✕ Back to the site')+'</button>';fr2.querySelector('.rs-fx').onclick=closeF;fr2.classList.add('on');d.documentElement.classList.add('rs-lock')}
function closeF(){fr2.classList.remove('on');fr2.innerHTML='';d.documentElement.classList.remove('rs-lock')}
addEventListener('message',function(e){if(e.origin===location.origin&&e.data==='sr-close')closeF()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&fr2.classList.contains('on'))closeF()});
/* barre du bas */
var b=d.createElement('div');b.className='rs-stk';b.innerHTML='<button type="button" class="rs-p">'+T.c+'</button><button type="button" class="rs-o">'+T.a+'</button>';
d.body.appendChild(b);
b.querySelector('.rs-p').onclick=function(){openF('creer=1')};
b.querySelector('.rs-o').onclick=function(){openF('appel=1')};
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-rs-open]');if(!t)return;e.preventDefault();openF(t.getAttribute('data-rs-open'))});
/* mobile : menu réduit au logo quand on descend */
var nav=d.querySelector('.site-nav');if(!nav)return;
var last=scrollY,mq=matchMedia('(max-width:768px)');
addEventListener('scroll',function(){var y=scrollY;
 if(!mq.matches||nav.classList.contains('mobile-open')){nav.classList.remove('rs-mini');last=y;return}
 if(y>last+6&&y>120)nav.classList.add('rs-mini');else if(y<last-6||y<120)nav.classList.remove('rs-mini');
 last=y},{passive:true});
nav.addEventListener('click',function(e){if(nav.classList.contains('rs-mini')){e.preventDefault();e.stopPropagation();nav.classList.remove('rs-mini')}},true);
})();

(function(){var R=/^(Réserver (un |mon )?appel|Book (a |my |your )?(free )?call)/i;function av(){document.querySelectorAll('a,button').forEach(function(b){if(b.querySelector('.ph-av')||(b.closest&&b.closest('#cm,.cm')))return;var t=(b.textContent||'').trim();if(R.test(t)){var s=document.createElement('span');s.className='ph-av';s.setAttribute('aria-hidden','true');b.insertBefore(s,b.firstChild);b.classList.add('has-av')}})}var q;function go(){clearTimeout(q);q=setTimeout(av,60)}if(document.readyState!='loading')av();else document.addEventListener('DOMContentLoaded',av);new MutationObserver(go).observe(document.documentElement,{childList:true,subtree:true})})();

(function(){var last=scrollY,t=0;function nav(){return document.getElementById('fnav')||document.querySelector('.site-nav')}addEventListener('scroll',function(){var n=nav();if(!n)return;var y=scrollY,open=document.querySelector('[aria-expanded=true]#fnm,.site-nav .nav-toggle[aria-expanded=true],.site-nav.open,.site-nav.menu-open');var desk=n.id==='fnav'||matchMedia('(min-width:769px)').matches;if(!desk||open||y<120){n.classList.remove('nv-hide')}else if(y>last+6){n.classList.add('nv-hide')}else if(y<last-6){n.classList.remove('nv-hide')}last=y},{passive:true})})();
