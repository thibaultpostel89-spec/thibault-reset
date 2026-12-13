/* Langue automatique : à la 1re visite, envoie vers la version FR ou EN selon la langue du navigateur.
   Le choix fait avec le bouton FR/EN est retenu et passe toujours avant. Les robots ne sont jamais redirigés. */
(function(){try{
var K='sr-lang',d=document,cur=(d.documentElement.lang||'').slice(0,2);
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');if(a)localStorage.setItem(K,a.getAttribute('hreflang').slice(0,2))},true);
if(/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|whatsapp/i.test(navigator.userAgent))return;
if(localStorage.getItem(K)||sessionStorage.getItem(K))return;
sessionStorage.setItem(K,'1');
var nl=((navigator.languages&&navigator.languages[0])||navigator.language||'').slice(0,2).toLowerCase();
var want=nl==='fr'?'fr':'en';
if(want===cur)return;
var l=d.querySelector('link[rel=alternate][hreflang="'+want+'"]');
if(!l)return;var t=new URL(l.href).pathname;if(t!==location.pathname)location.replace(t+location.search+location.hash);
}catch(e){}})();
