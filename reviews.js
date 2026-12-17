(function(){
"use strict";
var sb=window.ST_SB;
var A={
en:{"rv.h":"Ratings and reviews","rv.sub":"See what people say about SafeTrade and share your own experience.","rv.n1":"1 review","rv.nn":"{n} reviews",
"rv.none":"No reviews yet. Be the first to review SafeTrade.","rv.rate":"Rate SafeTrade","rv.write":"Write a review","rv.login":"Log in to leave a review.",
"rv.sort":"Sort by","rv.s.new":"Newest","rv.s.high":"Highest rating","rv.s.low":"Lowest rating","rv.more":"Show more reviews",
"rv.your":"Your review","rv.edit":"Edit","rv.del":"Delete","rv.del.c":"Tap again to delete","rv.hidden":"This review is not visible to others.",
"rv.d.new":"Rate and review","rv.d.edit":"Edit your review","rv.d.body":"Share your experience (optional)","rv.d.ph":"What did you like? What could be better?",
"rv.d.note":"Your display name and profile photo are shown with your review.","rv.d.post":"Post review","rv.d.save":"Save changes","rv.d.cancel":"Cancel",
"rv.d.pick":"Choose a star rating first.","rv.thanks":"Thank you for your review!","rv.err":"Could not save your review. Please try again.",
"rv.reply":"Response from SafeTrade","rv.anon":"SafeTrade user","rv.stars":"{n} out of 5 stars","rv.star":"{n} stars","rv.edited":"edited"},
fr:{"rv.h":"Notes et avis","rv.sub":"Découvrez ce que les gens disent de SafeTrade et partagez votre expérience.","rv.n1":"1 avis","rv.nn":"{n} avis",
"rv.none":"Aucun avis pour l’instant. Soyez le premier à noter SafeTrade.","rv.rate":"Noter SafeTrade","rv.write":"Écrire un avis","rv.login":"Connectez-vous pour laisser un avis.",
"rv.sort":"Trier par","rv.s.new":"Plus récents","rv.s.high":"Meilleures notes","rv.s.low":"Notes les plus basses","rv.more":"Afficher plus d’avis",
"rv.your":"Votre avis","rv.edit":"Modifier","rv.del":"Supprimer","rv.del.c":"Appuyez à nouveau pour supprimer","rv.hidden":"Cet avis n’est pas visible par les autres.",
"rv.d.new":"Noter et donner un avis","rv.d.edit":"Modifier votre avis","rv.d.body":"Partagez votre expérience (facultatif)","rv.d.ph":"Qu’avez-vous aimé ? Que pourrait-on améliorer ?",
"rv.d.note":"Votre nom affiché et votre photo de profil sont visibles avec votre avis.","rv.d.post":"Publier l’avis","rv.d.save":"Enregistrer","rv.d.cancel":"Annuler",
"rv.d.pick":"Choisissez d’abord une note en étoiles.","rv.thanks":"Merci pour votre avis !","rv.err":"Impossible d’enregistrer votre avis. Veuillez réessayer.",
"rv.reply":"Réponse de SafeTrade","rv.anon":"Utilisateur SafeTrade","rv.stars":"{n} étoiles sur 5","rv.star":"{n} étoiles","rv.edited":"modifié"},
es:{"rv.h":"Valoraciones y reseñas","rv.sub":"Mira lo que dice la gente sobre SafeTrade y comparte tu experiencia.","rv.n1":"1 reseña","rv.nn":"{n} reseñas",
"rv.none":"Aún no hay reseñas. Sé la primera persona en valorar SafeTrade.","rv.rate":"Valora SafeTrade","rv.write":"Escribir una reseña","rv.login":"Inicia sesión para dejar una reseña.",
"rv.sort":"Ordenar por","rv.s.new":"Más recientes","rv.s.high":"Mejor valoradas","rv.s.low":"Peor valoradas","rv.more":"Mostrar más reseñas",
"rv.your":"Tu reseña","rv.edit":"Editar","rv.del":"Eliminar","rv.del.c":"Toca de nuevo para eliminar","rv.hidden":"Esta reseña no es visible para otras personas.",
"rv.d.new":"Valorar y escribir una reseña","rv.d.edit":"Editar tu reseña","rv.d.body":"Comparte tu experiencia (opcional)","rv.d.ph":"¿Qué te gustó? ¿Qué se podría mejorar?",
"rv.d.note":"Tu nombre visible y tu foto de perfil se muestran con tu reseña.","rv.d.post":"Publicar reseña","rv.d.save":"Guardar cambios","rv.d.cancel":"Cancelar",
"rv.d.pick":"Elige primero una valoración con estrellas.","rv.thanks":"¡Gracias por tu reseña!","rv.err":"No se pudo guardar tu reseña. Inténtalo de nuevo.",
"rv.reply":"Respuesta de SafeTrade","rv.anon":"Usuario de SafeTrade","rv.stars":"{n} de 5 estrellas","rv.star":"{n} estrellas","rv.edited":"editada"},
pt:{"rv.h":"Avaliações e comentários","rv.sub":"Veja o que as pessoas dizem sobre o SafeTrade e compartilhe sua experiência.","rv.n1":"1 avaliação","rv.nn":"{n} avaliações",
"rv.none":"Ainda não há avaliações. Seja a primeira pessoa a avaliar o SafeTrade.","rv.rate":"Avalie o SafeTrade","rv.write":"Escrever uma avaliação","rv.login":"Entre para deixar uma avaliação.",
"rv.sort":"Ordenar por","rv.s.new":"Mais recentes","rv.s.high":"Melhores notas","rv.s.low":"Piores notas","rv.more":"Mostrar mais avaliações",
"rv.your":"Sua avaliação","rv.edit":"Editar","rv.del":"Excluir","rv.del.c":"Toque novamente para excluir","rv.hidden":"Esta avaliação não está visível para outras pessoas.",
"rv.d.new":"Avaliar e comentar","rv.d.edit":"Editar sua avaliação","rv.d.body":"Compartilhe sua experiência (opcional)","rv.d.ph":"O que você gostou? O que poderia melhorar?",
"rv.d.note":"Seu nome de exibição e sua foto de perfil aparecem junto com a avaliação.","rv.d.post":"Publicar avaliação","rv.d.save":"Salvar alterações","rv.d.cancel":"Cancelar",
"rv.d.pick":"Escolha primeiro uma nota em estrelas.","rv.thanks":"Obrigado pela sua avaliação!","rv.err":"Não foi possível salvar sua avaliação. Tente novamente.",
"rv.reply":"Resposta do SafeTrade","rv.anon":"Usuário do SafeTrade","rv.stars":"{n} de 5 estrelas","rv.star":"{n} estrelas","rv.edited":"editada"}
};
function lang(){var l=document.documentElement.lang;return A[l]?l:"en"}
function t(k,v){var d=A[lang()],s=(d&&d[k])||A.en[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s}
function $(i){return document.getElementById(i)}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
function nf(n){try{return new Intl.NumberFormat(lang()).format(n)}catch(e){return String(n)}}
function fmtDate(d){try{return new Date(d).toLocaleDateString(lang(),{year:"numeric",month:"short",day:"numeric"})}catch(e){return ""}}

var reqId=0,PAGE=8,user=null,mine=null,sort="new",page=0,rows=[],more=false,stats=null,delTimer=0,pick=0;

/* ---------- small builders ---------- */
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function stars(v){var s=el("span","stars","★★★★★");s.style.setProperty("--p",Math.max(0,Math.min(5,v))*20+"%");s.setAttribute("role","img");s.setAttribute("aria-label",t("rv.stars",{n:Math.round(v*10)/10}));return s}
function avatar(name,url){var d;if(url){d=new Image();d.src=url;d.alt="";d.referrerPolicy="no-referrer"}else{d=document.createElement("span");d.textContent=(name||"?").trim().charAt(0).toUpperCase()}d.className="rv-av";return d}

/* ---------- write dialog ---------- */
var rvd=document.createElement("dialog");rvd.id="rvd";
rvd.innerHTML=
'<form id="rvf"><h2 id="rvd-t"></h2>'+
'<div class="rv-dstars" id="rvd-stars" role="radiogroup"></div>'+
'<label><span data-r="rv.d.body"></span><textarea id="rvd-body" maxlength="500" style="min-height:110px" data-r-ph="rv.d.ph"></textarea></label>'+
'<p class="meta" style="margin:0" data-r="rv.d.note"></p>'+
'<div class="btns"><button type="submit" id="rvd-save"></button><button type="button" class="ghost" id="rvd-cancel" data-r="rv.d.cancel"></button></div>'+
'<div class="msg" id="rvd-msg" role="status"></div></form>';
document.body.appendChild(rvd);
function dmsg(m){$("rvd-msg").textContent=m||""}
function drawDStars(){var g=$("rvd-stars");g.textContent="";
for(var i=1;i<=5;i++){(function(i){var b=el("button",i<=pick?"on":"","★");b.type="button";b.setAttribute("role","radio");b.setAttribute("aria-checked",String(i===pick));b.setAttribute("aria-label",t("rv.star",{n:i}));
b.addEventListener("click",function(){pick=i;drawDStars()});g.appendChild(b)})(i)}}
function openDlg(n){
pick=mine?mine.rating:(n||0);
$("rvd-body").value=mine&&mine.body?mine.body:"";
$("rvd-t").textContent=t(mine?"rv.d.edit":"rv.d.new");
$("rvd-save").textContent=t(mine?"rv.d.save":"rv.d.post");
dmsg("");drawDStars();
if(rvd.showModal)rvd.showModal();else rvd.setAttribute("open","")}
$("rvd-cancel").addEventListener("click",function(){rvd.close()});
function getProf(){return sb.from("profiles").select("display_name,avatar_url").eq("id",user.id).maybeSingle().then(function(r){return r&&r.data||null},function(){return null})}
$("rvf").addEventListener("submit",function(e){
e.preventDefault();
if(!pick){dmsg(t("rv.d.pick"));return}
var body=$("rvd-body").value.trim()||null,btn=$("rvd-save");btn.disabled=true;dmsg("");
getProf().then(function(p){
var name=(p&&p.display_name&&String(p.display_name).trim().slice(0,50))||t("rv.anon"),av=(p&&p.avatar_url)||null,now=new Date().toISOString();
return mine?sb.from("reviews").update({display_name:name,avatar_url:av,rating:pick,body:body,updated_at:now}).eq("id",user.id)
:sb.from("reviews").insert({id:user.id,display_name:name,avatar_url:av,rating:pick,body:body})
}).then(function(r){
btn.disabled=false;
if(!r||r.error){dmsg(t("rv.err"));return}
dmsg(t("rv.thanks"));setTimeout(function(){if(rvd.open)rvd.close()},900);refreshAll()},
function(){btn.disabled=false;dmsg(t("rv.err"))})});

/* ---------- page pieces ---------- */
function loginPrompt(){var b=$("acct");if(b)b.click()}
function start(n){if(!user){loginPrompt();return}openDlg(n)}
function hl(n){Array.prototype.forEach.call($("rv-pick").children,function(b,i){b.className=i<n?"on":""})}
function renderPick(){
var g=$("rv-pick");g.textContent="";var cur=mine?mine.rating:0;
for(var i=1;i<=5;i++){(function(i){var b=el("button",i<=cur?"on":"","★");b.type="button";b.setAttribute("aria-label",t("rv.star",{n:i}));
b.addEventListener("click",function(){start(i)});b.addEventListener("mouseenter",function(){hl(i)});b.addEventListener("focus",function(){hl(i)});g.appendChild(b)})(i)}
g.onmouseleave=function(){hl(mine?mine.rating:0)};
$("rv-login").hidden=!!user}
function renderTop(){
var s=stats||{total:0},total=Number(s.total)||0,avg=Number(s.average)||0;
$("rv-avg").textContent=total?avg.toFixed(1):"–";
var sc=$("rv-stars");sc.textContent="";if(total)sc.appendChild(stars(avg));
$("rv-count").textContent=total===0?"":(total===1?t("rv.n1"):t("rv.nn",{n:nf(total)}));
var bars=$("rv-bars");bars.textContent="";
for(var i=5;i>=1;i--){var c=Number(s["r"+i])||0,row=el("div","rv-bar"),tr=el("div","rv-track"),f=document.createElement("i");
f.style.width=(total?Math.round(c/total*100):0)+"%";tr.appendChild(f);row.appendChild(el("span","",String(i)));row.appendChild(tr);bars.appendChild(row)}
var a=$("st-rating"),n=$("st-reviews");if(a)a.textContent=total?avg.toFixed(1):"–";if(n)n.textContent=nf(total)}
function card(r,own){
var c=el("div","rv-card"+(own?" rv-mine":"")),h=el("div","rv-head");
h.appendChild(avatar(r.display_name,r.avatar_url));
var w=el("div"),nm=el("div","rv-name",r.display_name||t("rv.anon"));
if(own)nm.appendChild(el("span","rv-tag",t("rv.your")));
w.appendChild(nm);
var m=el("div","rv-meta");m.appendChild(stars(r.rating));
var edited=r.updated_at&&r.created_at&&(new Date(r.updated_at)-new Date(r.created_at))>60000;
m.appendChild(el("span","",fmtDate(r.created_at)+(edited?" · "+t("rv.edited"):"")));
w.appendChild(m);h.appendChild(w);c.appendChild(h);
if(r.body)c.appendChild(el("p","rv-body",r.body));
if(r.reply){var rp=el("div","rv-reply");rp.appendChild(el("strong","",t("rv.reply")));rp.appendChild(el("div","",r.reply));c.appendChild(rp)}
if(own){
if(r.status==="hidden")c.appendChild(el("p","rv-hidden",t("rv.hidden")));
var acts=el("div","rv-acts"),e=el("button","ghost small",t("rv.edit")),d=el("button","ghost small",t("rv.del"));
e.type="button";d.type="button";
e.addEventListener("click",function(){openDlg()});
d.addEventListener("click",function(){del(d)});
acts.appendChild(e);acts.appendChild(d);c.appendChild(acts)}
return c}
function renderList(){
var L=$("rv-list");L.textContent="";
if(mine)L.appendChild(card(mine,true));
rows.forEach(function(r){L.appendChild(card(r,false))});
if(!mine&&!rows.length)L.appendChild(el("p","rv-empty",t("rv.none")));
$("rv-more").hidden=!more}
function del(btn){
if(!delTimer){delTimer=setTimeout(function(){delTimer=0;btn.textContent=t("rv.del")},5000);btn.textContent=t("rv.del.c");return}
clearTimeout(delTimer);delTimer=0;btn.disabled=true;
sb.from("reviews").delete().eq("id",user.id).then(function(r){btn.disabled=false;if(!r.error){mine=null;refreshAll()}})}

/* ---------- data ---------- */
function fetchStats(){return sb.rpc("review_stats").then(function(r){var d=r&&r.data;stats=Array.isArray(d)?d[0]:d;if(!stats)stats={total:0}},function(){})}
function loadMine(){
if(!user){mine=null;return Promise.resolve()}
return sb.from("reviews").select("*").eq("id",user.id).maybeSingle().then(function(r){mine=(r&&r.data)||null},function(){mine=null})}
function loadList(reset){
var my=++reqId,base=reset?[]:rows;
if(reset){page=0}
var q=sb.from("reviews").select("*",{count:"exact"}).eq("status","visible");
if(user)q=q.neq("id",user.id);
if(sort==="high")q=q.order("rating",{ascending:false}).order("created_at",{ascending:false});
else if(sort==="low")q=q.order("rating",{ascending:true}).order("created_at",{ascending:false});
else q=q.order("created_at",{ascending:false});
return q.range(page*PAGE,page*PAGE+PAGE-1).then(function(r){
if(my!==reqId||r.error)return;rows=base.concat(r.data||[]);more=rows.length<(r.count||0);renderList()},function(){})}
function loadReports(){
var e=$("st-reports");if(!e)return;
sb.from("reports").select("id",{count:"exact",head:true}).eq("status","approved").then(function(r){e.textContent=nf(r&&r.count||0)},function(){})}
function refreshAll(){return Promise.all([fetchStats(),loadMine()]).then(function(){renderTop();renderPick();return loadList(true)})}

/* ---------- text ---------- */
function render(){
each("[data-r]",function(e){e.textContent=t(e.getAttribute("data-r"))});
each("[data-r-ph]",function(e){e.setAttribute("placeholder",t(e.getAttribute("data-r-ph")))});
$("rv-pick").setAttribute("aria-label",t("rv.rate"));
if(rvd.open){$("rvd-t").textContent=t(mine?"rv.d.edit":"rv.d.new");$("rvd-save").textContent=t(mine?"rv.d.save":"rv.d.post");drawDStars()}
else{$("rvd-save").textContent=t("rv.d.post")}
renderTop();renderPick();renderList()}

$("rv-write").addEventListener("click",function(){start(mine?mine.rating:0)});
$("rv-sort").addEventListener("change",function(){sort=this.value;if(sb)loadList(true)});
$("rv-more").addEventListener("click",function(){page++;loadList(false)});
document.addEventListener("DOMContentLoaded",render);
if(window.ST_I18N)window.ST_I18N.onChange(render);
render();
if(!sb)return;

function sync(){loadMine().then(function(){renderPick();renderList();return loadList(true)})}
sb.auth.onAuthStateChange(function(ev,session){setTimeout(function(){
var u=session?session.user:null,changed=(u&&u.id)!==(user&&user.id);user=u;if(changed)sync()},0)});
sb.auth.getSession().then(function(r){user=(r&&r.data&&r.data.session&&r.data.session.user)||null;fetchStats().then(function(){renderTop()});loadReports();sync()});
})();
