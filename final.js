(function(){
"use strict";
var sb=window.ST_SB;
var A={
en:{"s.n1":"1 report","s.nn":"{n} reports","s.label":"Suggestions",
"c.btn":"Create alert card","c.title":"SCAM ALERT","c.once":"Reported once on SafeTrade","c.many":"Reported {n} times on SafeTrade","c.cta":"Check before you pay","c.note":"Reports are people’s own accounts, not proven facts.","c.share":"Scam alert: “{q}” has been reported on SafeTrade. Check before you pay.","c.err":"Could not create the card. Please try again.","c.saved":"Card saved to your device",
"w.h":"My watchlist","w.sub":"Follow a number or name. You’ll see an alert here when new reports appear.","w.watch":"Watch this","w.login":"Log in to watch this","w.none":"You aren’t watching anything yet. Search for a number and choose “Watch this”.","w.new":"{n} new","w.total":"{n} reports","w.seen":"Mark as seen","w.stop":"Stop watching","w.check":"Check now","w.limit":"You can watch up to 20 items.","w.added":"Added to your watchlist","w.err":"Something went wrong. Try again.","w.watching":"Watching",
"p.label":"Attach a screenshot (optional)","p.hint":"Only moderators can see it. Cover your own personal details first.","p.pick":"Choose image","p.h":"Hide personal details","p.help":"Drag over anything you want to cover, such as your name or your account number. Leave the scammer’s details visible so moderators can check the report.","p.undo":"Undo","p.clear":"Clear","p.done":"Attach","p.cancel":"Cancel","p.attached":"Screenshot attached (only moderators can see it)","p.remove":"Remove","p.bad":"Choose a JPG, PNG or WebP image.","p.fail":"Could not read that image.",
"i.btn":"Install app","i.ios":"On iPhone: tap Share, then “Add to Home Screen”.","i.done":"SafeTrade was installed."},
fr:{"s.n1":"1 signalement","s.nn":"{n} signalements","s.label":"Suggestions",
"c.btn":"Créer une carte d’alerte","c.title":"ALERTE ARNAQUE","c.once":"Signalé une fois sur SafeTrade","c.many":"Signalé {n} fois sur SafeTrade","c.cta":"Vérifiez avant de payer","c.note":"Les signalements sont des témoignages personnels, pas des faits prouvés.","c.share":"Alerte arnaque : « {q} » a été signalé sur SafeTrade. Vérifiez avant de payer.","c.err":"Impossible de créer la carte. Veuillez réessayer.","c.saved":"Carte enregistrée sur votre appareil",
"w.h":"Mes suivis","w.sub":"Suivez un numéro ou un nom. Une alerte apparaîtra ici dès qu’un nouveau signalement est publié.","w.watch":"Suivre","w.login":"Connectez-vous pour suivre","w.none":"Vous ne suivez rien pour l’instant. Recherchez un numéro puis choisissez « Suivre ».","w.new":"{n} nouveau(x)","w.total":"{n} signalements","w.seen":"Marquer comme vu","w.stop":"Ne plus suivre","w.check":"Vérifier","w.limit":"Vous pouvez suivre jusqu’à 20 éléments.","w.added":"Ajouté à vos suivis","w.err":"Une erreur s’est produite. Réessayez.","w.watching":"Suivi",
"p.label":"Joindre une capture d’écran (facultatif)","p.hint":"Seuls les modérateurs peuvent la voir. Masquez d’abord vos informations personnelles.","p.pick":"Choisir une image","p.h":"Masquer les informations personnelles","p.help":"Faites glisser pour masquer ce que vous voulez, par exemple votre nom ou votre numéro de compte. Laissez visibles les informations de l’escroc pour que les modérateurs puissent vérifier.","p.undo":"Défaire","p.clear":"Tout effacer","p.done":"Joindre","p.cancel":"Annuler","p.attached":"Capture jointe (visible uniquement par les modérateurs)","p.remove":"Retirer","p.bad":"Choisissez une image JPG, PNG ou WebP.","p.fail":"Impossible de lire cette image.",
"i.btn":"Installer l’application","i.ios":"Sur iPhone : touchez Partager, puis « Sur l’écran d’accueil ».","i.done":"SafeTrade a été installé."},
es:{"s.n1":"1 denuncia","s.nn":"{n} denuncias","s.label":"Sugerencias",
"c.btn":"Crear tarjeta de alerta","c.title":"ALERTA DE ESTAFA","c.once":"Denunciado una vez en SafeTrade","c.many":"Denunciado {n} veces en SafeTrade","c.cta":"Verifica antes de pagar","c.note":"Las denuncias son relatos personales, no hechos probados.","c.share":"Alerta de estafa: «{q}» ha sido denunciado en SafeTrade. Verifica antes de pagar.","c.err":"No se pudo crear la tarjeta. Inténtalo de nuevo.","c.saved":"Tarjeta guardada en tu dispositivo",
"w.h":"Mi lista de seguimiento","w.sub":"Sigue un número o nombre. Verás una alerta aquí cuando aparezcan nuevas denuncias.","w.watch":"Seguir","w.login":"Inicia sesión para seguir","w.none":"Aún no sigues nada. Busca un número y elige «Seguir».","w.new":"{n} nueva(s)","w.total":"{n} denuncias","w.seen":"Marcar como visto","w.stop":"Dejar de seguir","w.check":"Verificar","w.limit":"Puedes seguir hasta 20 elementos.","w.added":"Añadido a tu lista","w.err":"Algo salió mal. Inténtalo de nuevo.","w.watching":"Siguiendo",
"p.label":"Adjuntar una captura de pantalla (opcional)","p.hint":"Solo los moderadores pueden verla. Tapa primero tus datos personales.","p.pick":"Elegir imagen","p.h":"Ocultar datos personales","p.help":"Arrastra sobre lo que quieras tapar, como tu nombre o tu número de cuenta. Deja visibles los datos del estafador para que los moderadores puedan comprobar la denuncia.","p.undo":"Deshacer","p.clear":"Borrar todo","p.done":"Adjuntar","p.cancel":"Cancelar","p.attached":"Captura adjunta (solo la ven los moderadores)","p.remove":"Quitar","p.bad":"Elige una imagen JPG, PNG o WebP.","p.fail":"No se pudo leer esa imagen.",
"i.btn":"Instalar la app","i.ios":"En iPhone: toca Compartir y luego «Añadir a pantalla de inicio».","i.done":"SafeTrade se instaló."},
pt:{"s.n1":"1 denúncia","s.nn":"{n} denúncias","s.label":"Sugestões",
"c.btn":"Criar cartão de alerta","c.title":"ALERTA DE GOLPE","c.once":"Denunciado uma vez no SafeTrade","c.many":"Denunciado {n} vezes no SafeTrade","c.cta":"Verifique antes de pagar","c.note":"As denúncias são relatos pessoais, não fatos comprovados.","c.share":"Alerta de golpe: “{q}” foi denunciado no SafeTrade. Verifique antes de pagar.","c.err":"Não foi possível criar o cartão. Tente novamente.","c.saved":"Cartão salvo no seu dispositivo",
"w.h":"Minha lista de acompanhamento","w.sub":"Acompanhe um número ou nome. Você verá um alerta aqui quando surgirem novas denúncias.","w.watch":"Acompanhar","w.login":"Entre para acompanhar","w.none":"Você ainda não acompanha nada. Pesquise um número e escolha “Acompanhar”.","w.new":"{n} nova(s)","w.total":"{n} denúncias","w.seen":"Marcar como visto","w.stop":"Parar de acompanhar","w.check":"Verificar","w.limit":"Você pode acompanhar até 20 itens.","w.added":"Adicionado à sua lista","w.err":"Algo deu errado. Tente novamente.","w.watching":"Acompanhando",
"p.label":"Anexar uma captura de tela (opcional)","p.hint":"Somente moderadores podem ver. Cubra antes seus dados pessoais.","p.pick":"Escolher imagem","p.h":"Ocultar dados pessoais","p.help":"Arraste sobre o que quiser cobrir, como seu nome ou número da conta. Deixe visíveis os dados do golpista para que os moderadores possam conferir a denúncia.","p.undo":"Desfazer","p.clear":"Limpar tudo","p.done":"Anexar","p.cancel":"Cancelar","p.attached":"Captura anexada (somente moderadores podem ver)","p.remove":"Remover","p.bad":"Escolha uma imagem JPG, PNG ou WebP.","p.fail":"Não foi possível ler essa imagem.",
"i.btn":"Instalar o app","i.ios":"No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”.","i.done":"O SafeTrade foi instalado."}
};
function lang(){var l=document.documentElement.lang;return A[l]?l:"en"}
function t(k,v){var d=A[lang()],s=(d&&d[k])||A.en[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s}
function $(i){return document.getElementById(i)}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function isPhone(s){return /^[\d\s\-().+]{7,}$/.test(s)&&String(s).replace(/\D/g,"").length>=7}
function keyOf(v){
v=String(v).trim().toLowerCase();
if(isPhone(v))return "p:"+v.replace(/\D/g,"").slice(-8);
if(/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/|$|\?|:)/.test(v)||/^@/.test(v)===false&&/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/.test(v)){
return "d:"+v.replace(/^https?:\/\//,"").replace(/^www\./,"").split(/[\/?#:]/)[0]}
return "n:"+v.replace(/[^a-z0-9]/g,"")}

/* ---------- styles ---------- */
var css=
'.sg-list{position:absolute;left:0;top:calc(100% + 4px);margin:0;padding:4px;list-style:none;background:var(--surface,#fff);border:1px solid var(--line,#cfd8df);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.2);z-index:60;max-width:100%}'+
'.sg-list[hidden]{display:none}'+
'.sg-list li{display:flex;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:8px;cursor:pointer}'+
'.sg-list li.on,.sg-list li:hover{background:var(--bg,#eef2f4)}'+
'.sg-v{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.sg-n{color:var(--muted,#55627a);font-size:.85rem;white-space:nowrap}'+
'.fx-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}'+
'.fx-row button{background:transparent;color:var(--ink,#14213d);border:1.5px solid var(--line,#cfd8df);padding:9px 16px;font-size:.92rem}'+
'.fx-row button:disabled{opacity:.7}'+
'#watchlist .wl{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}'+
'.wl-card{background:var(--surface,#fff);border:1px solid var(--line,#cfd8df);border-radius:14px;padding:16px 18px;overflow-wrap:anywhere}'+
'.wl-card .row2{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}'+
'.wl-card button{padding:8px 14px;font-size:.88rem}'+
'.wl-new{display:inline-block;margin-left:8px;font-size:.78rem;font-weight:700;padding:2px 9px;border-radius:99px;background:var(--red-bg,#fbe6e8);color:var(--red,#c8202f)}'+
'#acct[data-alert]{position:relative}#acct[data-alert]::after{content:"";position:absolute;top:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:#e5322d;border:2px solid var(--bg,#eef2f4)}'+
'.px-box{display:grid;gap:8px;padding:12px 14px;border:1.5px dashed var(--line,#cfd8df);border-radius:12px}'+
'.px-box strong{font-weight:600}.px-box .meta{margin:0}'+
'.px-row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}'+
'.px-thumb{width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid var(--line,#cfd8df)}'+
'#fx-proof{width:min(640px,calc(100% - 24px))}'+
'#fx-proof canvas{width:100%;height:auto;border-radius:10px;touch-action:none;cursor:crosshair;background:#000;display:block}'+
'#fx-proof .tools{display:flex;gap:8px;margin:10px 0}'+
'#fx-toast{position:fixed;left:50%;bottom:calc(86px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--accent,#14213d);color:var(--onaccent,#fff);padding:10px 16px;border-radius:10px;z-index:10000;font-weight:600;max-width:calc(100% - 32px);text-align:center}';
var stl=document.createElement("style");stl.id="fx-style";stl.textContent=css;document.head.appendChild(stl);

var toastEl=null,toastT=0;
function toast(m){if(!toastEl){toastEl=el("div");toastEl.id="fx-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
toastEl.textContent=m;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){toastEl.hidden=true},3500)}

/* ============ 1. Search suggestions ============ */
(function(){
var inp=$("q");if(!sb||!inp||!inp.parentNode)return;
var wrap=inp.parentNode;wrap.style.position="relative";
var ul=el("ul","sg-list");ul.id="sg-list";ul.hidden=true;ul.setAttribute("role","listbox");wrap.appendChild(ul);
inp.setAttribute("role","combobox");inp.setAttribute("aria-autocomplete","list");inp.setAttribute("aria-controls","sg-list");inp.setAttribute("aria-expanded","false");
var timer=0,seq=0,items=[],active=-1;
function hide(){ul.hidden=true;inp.setAttribute("aria-expanded","false");inp.removeAttribute("aria-activedescendant");active=-1}
function mark(){Array.prototype.forEach.call(ul.children,function(li,i){li.className=i===active?"on":"";li.setAttribute("aria-selected",String(i===active))});if(active>=0)inp.setAttribute("aria-activedescendant","sg-"+active)}
function pickIt(i){var r=items[i];if(!r)return;inp.value=r.subject_value;hide();var go=$("go");if(go)go.click()}
function show(rows){
items=rows;ul.textContent="";ul.setAttribute("aria-label",t("s.label"));
rows.forEach(function(r,i){var n=Number(r.total)||0,li=el("li");li.id="sg-"+i;li.setAttribute("role","option");
li.appendChild(el("span","sg-v",r.subject_value));li.appendChild(el("span","sg-n",n===1?t("s.n1"):t("s.nn",{n:n})));
li.addEventListener("mousedown",function(e){e.preventDefault();pickIt(i)});ul.appendChild(li)});
ul.style.width=Math.max(inp.offsetWidth,200)+"px";
ul.hidden=!rows.length;inp.setAttribute("aria-expanded",String(!!rows.length));active=-1}
inp.addEventListener("input",function(){
clearTimeout(timer);var v=inp.value.trim();
if(v.length<3||v.length>40){hide();return}
timer=setTimeout(function(){var my=++seq;sb.rpc("suggest_subjects",{q:v}).then(function(r){if(my!==seq)return;show(r&&Array.isArray(r.data)?r.data:[])},function(){})},250)});
inp.addEventListener("keydown",function(e){
if(ul.hidden)return;
if(e.key==="ArrowDown"){e.preventDefault();active=(active+1)%items.length;mark()}
else if(e.key==="ArrowUp"){e.preventDefault();active=active<=0?items.length-1:active-1;mark()}
else if(e.key==="Enter"&&active>=0){e.preventDefault();e.stopImmediatePropagation();pickIt(active)}
else if(e.key==="Escape"){hide()}},true);
inp.addEventListener("blur",function(){setTimeout(hide,150)});
var go=$("go");if(go)go.addEventListener("click",hide);
})();

/* ============ 2. Alert card + watch button on results ============ */
function wrapLines(g,text,maxW,maxLines){
var words=String(text).split(/\s+/),lines=[],cur="";
function push(w){
while(g.measureText(w).width>maxW){var i=w.length;while(i>1&&g.measureText(w.slice(0,i)).width>maxW)i--;if(cur){lines.push(cur);cur=""}lines.push(w.slice(0,i));w=w.slice(i)}
return w}
words.forEach(function(w){w=push(w);var test=cur?cur+" "+w:w;if(g.measureText(test).width>maxW&&cur){lines.push(cur);cur=w}else cur=test});
if(cur)lines.push(cur);
if(lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]=lines[maxLines-1].replace(/.{0,2}$/,"…")}
return lines}
function drawCard(q,n){
var W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
var FONT="'Bricolage Grotesque','Instrument Sans',system-ui,-apple-system,'Segoe UI',Arial,sans-serif";
g.fillStyle="#14213d";g.fillRect(0,0,W,H);
g.fillStyle="#c8202f";g.fillRect(0,0,W,300);
g.fillStyle="#fff";g.beginPath();g.moveTo(130,92);g.lineTo(230,262);g.lineTo(30,262);g.closePath();g.fill();
g.fillStyle="#c8202f";g.fillRect(124,150,12,62);g.fillRect(124,226,12,12);
g.fillStyle="#fff";g.textAlign="left";g.textBaseline="alphabetic";g.font="800 84px "+FONT;
var tt=wrapLines(g,t("c.title"),780,2);tt.forEach(function(l,i){g.fillText(l,270,tt.length>1?150+i*92:200)});
g.textAlign="center";g.font="800 92px "+FONT;g.fillStyle="#fff";
var ql=wrapLines(g,q,900,4),y=470-(ql.length-1)*20;
ql.forEach(function(l,i){g.fillText(l,W/2,y+i*108)});
y=y+(ql.length-1)*108+110;
g.fillStyle="#f0b94d";g.font="700 58px "+FONT;
wrapLines(g,n<=1?t("c.once"):t("c.many",{n:n}),900,2).forEach(function(l,i){g.fillText(l,W/2,y+i*70)});
g.fillStyle="#c7d0de";g.font="500 36px "+FONT;
wrapLines(g,t("c.note"),860,3).forEach(function(l,i){g.fillText(l,W/2,1020+i*48)});
g.fillStyle="#5fd3a2";g.font="800 62px "+FONT;g.fillText(t("c.cta"),W/2,1180);
g.fillStyle="#fff";g.font="600 38px "+FONT;g.fillText("SafeTrade · "+location.host,W/2,1260);
return c}
function shareCard(q,n,btn){
btn.disabled=true;
var done=function(){btn.disabled=false};
try{
var c=drawCard(q,n);
c.toBlob(function(b){
if(!b){toast(t("c.err"));done();return}
var file=null;try{file=new File([b],"safetrade-alert.png",{type:"image/png"})}catch(e){}
var text=t("c.share",{q:q});
if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){navigator.share({files:[file],text:text}).catch(function(){}).then(done)}
else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="safetrade-alert.png";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast(t("c.saved"));done()}
},"image/png")}catch(e){toast(t("c.err"));done()}}

var user=null,wl=[];
function loginPrompt(){var b=$("acct");if(b)b.click()}
function watchIt(q,btn){
if(!user){loginPrompt();return}
if(!sb)return;
btn.disabled=true;
sb.rpc("watch_add",{p_key:keyOf(q),p_label:String(q).slice(0,120)}).then(function(r){
var v=r&&r.data;
if(v==="ok"){btn.textContent=t("w.watching");toast(t("w.added"));loadWatch()}
else{btn.disabled=false;toast(v==="limit"?t("w.limit"):t("w.err"))}},function(){btn.disabled=false;toast(t("w.err"))})}
function addResultButtons(q,st){
if(st.querySelector(".fx-row"))return;
var row=el("div","fx-row");
if(st.querySelector("ul")){
var h=st.querySelector("h2"),m=h&&/\d+/.exec(h.textContent),n=m?parseInt(m[0],10):1;
var cb=el("button","",t("c.btn"));cb.type="button";cb.addEventListener("click",function(){shareCard(q,n,cb)});row.appendChild(cb)}
if(sb){var wb=el("button","",user?t("w.watch"):t("w.login"));wb.type="button";wb.setAttribute("data-fx-watch","1");wb.addEventListener("click",function(){watchIt(q,wb)});row.appendChild(wb)}
st.appendChild(row)}
(function(){
var v=$("verdict");if(!v)return;
new MutationObserver(function(){
var st=v.firstElementChild;
if(!st||!st.classList.contains("stamp"))return;
if(!(st.classList.contains("green")||st.querySelector("ul")))return;
var q=($("q")&&$("q").value||"").trim();if(q)addResultButtons(q,st)}).observe(v,{childList:true})})();

/* ============ 3. Watchlist (alerts for logged-in people) ============ */
var sec=el("section");sec.id="watchlist";sec.hidden=true;
sec.appendChild(el("h2"));sec.appendChild(el("p","sub"));var wlBox=el("div","wl");sec.appendChild(wlBox);
(function(){var ref=$("quiz")||$("recent")||$("report");if(ref&&ref.parentNode)ref.parentNode.insertBefore(sec,ref)})();
function setAlert(on){var a=$("acct");if(!a)return;if(on)a.setAttribute("data-alert","1");else a.removeAttribute("data-alert")}
function renderWatch(){
sec.firstChild.textContent=t("w.h");sec.childNodes[1].textContent=t("w.sub");
wlBox.textContent="";
if(!wl.length){wlBox.appendChild(el("p","meta",t("w.none")));return}
wl.forEach(function(r){
var total=Number(r.total)||0,fresh=total-(Number(r.last_seen)||0),c=el("div","wl-card"),h=el("div"),b=el("strong","",r.label);
h.appendChild(b);if(fresh>0)h.appendChild(el("span","wl-new",t("w.new",{n:fresh})));c.appendChild(h);
c.appendChild(el("div","meta",t("w.total",{n:total})));
var row=el("div","row2"),chk=el("button","",t("w.check")),stop=el("button","ghost",t("w.stop"));chk.type=stop.type="button";
chk.addEventListener("click",function(){var q=$("q"),go=$("go");if(!q||!go)return;q.value=r.label;go.click();try{q.scrollIntoView({behavior:"smooth",block:"center"})}catch(e){}});
stop.addEventListener("click",function(){sb.rpc("watch_remove",{p_key:r.subject_key}).then(loadWatch,loadWatch)});
row.appendChild(chk);
if(fresh>0){var seen=el("button","ghost",t("w.seen"));seen.type="button";seen.addEventListener("click",function(){sb.rpc("watch_seen",{p_key:r.subject_key}).then(loadWatch,loadWatch)});row.appendChild(seen)}
row.appendChild(stop);c.appendChild(row);wlBox.appendChild(c)})}
function loadWatch(){
if(!sb||!user){sec.hidden=true;setAlert(false);return}
sb.rpc("watch_list").then(function(r){
wl=(r&&Array.isArray(r.data))?r.data:[];sec.hidden=false;renderWatch();
setAlert(wl.some(function(x){return Number(x.total)>Number(x.last_seen)}))},function(){})}
if(sb){
sb.auth.onAuthStateChange(function(ev,session){setTimeout(function(){
var u=session?session.user:null,changed=(u&&u.id)!==(user&&user.id);user=u;
if(changed){Array.prototype.forEach.call(document.querySelectorAll("[data-fx-watch]"),function(b){if(!b.disabled)b.textContent=user?t("w.watch"):t("w.login")});loadWatch()}},0)});
sb.auth.getSession().then(function(r){user=(r&&r.data&&r.data.session&&r.data.session.user)||null;loadWatch()})}

/* ============ 4. Screenshot proof (with a cover-up tool) ============ */
var proofData="";
(function(){
var rf=$("rf");if(!rf||!sb)return;
var box=el("div","px-box"),lab=el("strong"),hint=el("p","meta"),row=el("div","px-row"),pick=el("button","ghost small"),file=document.createElement("input"),thumb=new Image(),cap=el("span","meta"),rm=el("button","ghost small");
pick.type=rm.type="button";file.type="file";file.accept="image/jpeg,image/png,image/webp";file.hidden=true;thumb.className="px-thumb";thumb.alt="";thumb.hidden=true;cap.hidden=true;rm.hidden=true;
row.appendChild(pick);row.appendChild(thumb);row.appendChild(cap);row.appendChild(rm);box.appendChild(lab);box.appendChild(hint);box.appendChild(row);box.appendChild(file);
var anchor=$("tsr")||$("rhp");if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(box,anchor);else rf.appendChild(box);
var dlg=document.createElement("dialog");dlg.id="fx-proof";
dlg.innerHTML='<h2></h2><p class="meta" style="margin:6px 0 10px"></p><canvas></canvas><div class="tools"><button type="button" class="ghost small" data-k="undo"></button><button type="button" class="ghost small" data-k="clear"></button></div><div class="btns"><button type="button" data-k="ok"></button><button type="button" class="ghost" data-k="no"></button></div>';
document.body.appendChild(dlg);
var cv=dlg.querySelector("canvas"),g=cv.getContext("2d"),img=null,rects=[],cur=null;
function px(k){return dlg.querySelector('[data-k="'+k+'"]')}
function texts(){
lab.textContent=t("p.label");hint.textContent=t("p.hint");pick.textContent=t("p.pick");cap.textContent=t("p.attached");rm.textContent=t("p.remove");
dlg.querySelector("h2").textContent=t("p.h");dlg.querySelector("p").textContent=t("p.help");
px("undo").textContent=t("p.undo");px("clear").textContent=t("p.clear");px("ok").textContent=t("p.done");px("no").textContent=t("p.cancel")}
function redraw(){
if(!img)return;g.drawImage(img,0,0,cv.width,cv.height);g.fillStyle="#000";
rects.concat(cur?[cur]:[]).forEach(function(r){g.fillRect(r.x,r.y,r.w,r.h)})}
function pos(e){var b=cv.getBoundingClientRect();return {x:(e.clientX-b.left)*cv.width/b.width,y:(e.clientY-b.top)*cv.height/b.height}}
var start=null;
cv.addEventListener("pointerdown",function(e){e.preventDefault();start=pos(e);cur={x:start.x,y:start.y,w:0,h:0};try{cv.setPointerCapture(e.pointerId)}catch(x){}});
cv.addEventListener("pointermove",function(e){if(!start)return;var p=pos(e);cur={x:Math.min(start.x,p.x),y:Math.min(start.y,p.y),w:Math.abs(p.x-start.x),h:Math.abs(p.y-start.y)};redraw()});
function endDraw(){if(cur&&cur.w>6&&cur.h>6)rects.push(cur);cur=null;start=null;redraw()}
cv.addEventListener("pointerup",endDraw);cv.addEventListener("pointercancel",endDraw);
px("undo").addEventListener("click",function(){rects.pop();redraw()});
px("clear").addEventListener("click",function(){rects=[];redraw()});
px("no").addEventListener("click",function(){dlg.close()});
function exportJpeg(){
var out=cv,q=0.72,d=out.toDataURL("image/jpeg",q);
while(d.length>380000&&q>0.42){q-=0.08;d=out.toDataURL("image/jpeg",q)}
while(d.length>380000&&out.width>500){var s=document.createElement("canvas");s.width=Math.round(out.width*0.8);s.height=Math.round(out.height*0.8);s.getContext("2d").drawImage(out,0,0,s.width,s.height);out=s;d=out.toDataURL("image/jpeg",0.6)}
return d}
px("ok").addEventListener("click",function(){
try{var d=exportJpeg();if(d.length>400000){toast(t("p.fail"));return}proofData=d;thumb.src=d;showProof(true);dlg.close()}catch(e){toast(t("p.fail"))}});
function showProof(on){thumb.hidden=cap.hidden=rm.hidden=!on;pick.hidden=on}
window.ST_CLEARPROOF=function(){proofData="";thumb.removeAttribute("src");showProof(false)};
rm.addEventListener("click",window.ST_CLEARPROOF);
pick.addEventListener("click",function(){file.click()});
file.addEventListener("change",function(){
var f=file.files&&file.files[0];file.value="";if(!f)return;
if(["image/jpeg","image/png","image/webp"].indexOf(f.type)<0||f.size>15728640){toast(t("p.bad"));return}
var u=URL.createObjectURL(f),im=new Image();
im.onload=function(){
var s=Math.min(1,1000/Math.max(im.width,im.height));cv.width=Math.max(1,Math.round(im.width*s));cv.height=Math.max(1,Math.round(im.height*s));
img=im;rects=[];cur=null;redraw();URL.revokeObjectURL(u);texts();
if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","")};
im.onerror=function(){URL.revokeObjectURL(u);toast(t("p.fail"))};im.src=u});
texts();showProof(false);
if(window.ST_I18N&&window.ST_I18N.onChange)window.ST_I18N.onChange(texts);
// Attach the screenshot to the report request the page already sends.
try{
var proto=Object.getPrototypeOf(sb),desc=proto&&Object.getOwnPropertyDescriptor(proto,"functions");
if(desc&&desc.get){Object.defineProperty(sb,"functions",{configurable:true,get:function(){
var f=desc.get.call(sb),orig=f.invoke;
f.invoke=function(name,opts){
var isRep=name==="submit"&&opts&&opts.body&&opts.body.kind==="report"&&proofData;
if(isRep){opts.body.data=opts.body.data||{};opts.body.data.proof=proofData}
var p=orig.call(f,name,opts);
return isRep?Promise.resolve(p).then(function(r){if(r&&!r.error)window.ST_CLEARPROOF();return r}):p};
return f}})}
}catch(e){}
})();

/* ============ 5. Install as an app ============ */
(function(){
if("serviceWorker" in navigator&&location.protocol==="https:"){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}
var standalone=(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone;
if(standalone)return;
var col=document.querySelector("footer .fcols > div:nth-child(2)");if(!col)return;
var a=el("a");a.href="#";a.id="fx-install";a.hidden=true;col.appendChild(a);
var deferred=null,ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
function label(){a.textContent=t("i.btn")}label();
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e;a.hidden=false});
if(ios)a.hidden=false;
a.addEventListener("click",function(e){e.preventDefault();
if(deferred){deferred.prompt();deferred.userChoice.then(function(){deferred=null;a.hidden=true},function(){})}
else toast(t("i.ios"))});
window.addEventListener("appinstalled",function(){a.hidden=true;toast(t("i.done"))});
if(window.ST_I18N&&window.ST_I18N.onChange)window.ST_I18N.onChange(label)})();

/* ---------- language changes ---------- */
function relabel(){renderWatch()}
if(window.ST_I18N&&window.ST_I18N.onChange)window.ST_I18N.onChange(relabel);
document.addEventListener("DOMContentLoaded",relabel);
renderWatch();
})();
