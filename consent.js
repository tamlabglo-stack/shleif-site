(function(){
var KEY='shleif-analytics',ID=115016292;
function get(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function set(v){try{localStorage.setItem(KEY,JSON.stringify({v:v,t:new Date().toISOString()}))}catch(e){}}
function load(){(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');
ym(ID,'init',{clickmap:false,trackLinks:true,accurateTrackBounce:true,webvisor:false})}
var box=document.getElementById('consent');
function choose(v){var was=get();set(v);box.hidden=true;
 if(v==='yes'){load();return}
 document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ym')===0){['',';domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=;path=/;max-age=0'+d})}});
 if(was&&was.v==='yes')location.reload()}
document.getElementById('c-yes').onclick=function(){choose('yes')};
document.getElementById('c-no').onclick=function(){choose('no')};
document.getElementById('c-open').onclick=function(){box.hidden=false};
var s=get();
if(s&&Date.now()-Date.parse(s.t)<31536e6){if(s.v==='yes')load()}else box.hidden=false;
})();
