(function(){
"use strict";
var I=window.ST_I18N;
var A={
en:{"i.dispute":"Dispute this report","x.recent":"Recent searches","x.clear":"Clear","x.share":"Share this result","x.copied":"Link copied","x.sharetext":"Check “{q}” on SafeTrade before you pay.",
"x.quiz.h":"Is this deal safe?","x.quiz.sub":"Tick every statement that is true to see how risky it looks.",
"x.q1":"They want payment before you receive anything, or before the job starts.","x.q2":"They are pushing you to decide or pay quickly.",
"x.q3":"They asked for a transfer to a personal account, gift cards or crypto.","x.q4":"The price or the profit is far better than anywhere else.",
"x.q5":"You can’t confirm who they really are (no real shop, address or reviews).","x.q6":"They want to move the chat to WhatsApp or another private app.",
"x.q7":"They refuse to meet, video call, or let you pay after delivery.",
"x.q.check":"Check my answers","x.q.reset":"Start over","x.q.count":"{n} of 7 warning signs ticked","x.q.note":"A quick guide, not a guarantee. When in doubt, don’t pay.",
"x.r.low.h":"Lower risk","x.r.low.p":"Few warning signs, but still verify the seller and avoid paying in advance.",
"x.r.mid.h":"Be careful","x.r.mid.p":"Several warning signs. Pause, confirm who they are, and don’t pay yet.",
"x.r.high.h":"High risk","x.r.high.p":"This looks like a scam. Don’t send money, and report it here.","x.r.report":"Report it",
"x.trend.h":"Most reported scams","x.trend.sub":"Based on the reports published on SafeTrade.","x.trend.none":"Charts will appear once reports are published.","x.top":"Back to top"},
fr:{"i.dispute":"Contester ce signalement","x.recent":"Recherches récentes","x.clear":"Effacer","x.share":"Partager ce résultat","x.copied":"Lien copié","x.sharetext":"Vérifiez « {q} » sur SafeTrade avant de payer.",
"x.quiz.h":"Cette offre est-elle sûre ?","x.quiz.sub":"Cochez chaque affirmation vraie pour voir le niveau de risque.",
"x.q1":"On vous demande de payer avant de recevoir quoi que ce soit, ou avant le début du travail.","x.q2":"On vous presse de décider ou de payer vite.",
"x.q3":"On vous demande un virement vers un compte personnel, des cartes cadeaux ou des cryptomonnaies.","x.q4":"Le prix ou le gain est bien meilleur qu’ailleurs.",
"x.q5":"Vous ne pouvez pas confirmer qui ils sont vraiment (pas de vraie boutique, d’adresse ni d’avis).","x.q6":"On veut déplacer la discussion vers WhatsApp ou une autre application privée.",
"x.q7":"Ils refusent de vous rencontrer, de faire un appel vidéo ou de vous laisser payer à la livraison.",
"x.q.check":"Vérifier mes réponses","x.q.reset":"Recommencer","x.q.count":"{n} signaux d’alerte sur 7 cochés","x.q.note":"Un guide rapide, pas une garantie. En cas de doute, ne payez pas.",
"x.r.low.h":"Risque plus faible","x.r.low.p":"Peu de signaux d’alerte, mais vérifiez quand même le vendeur et évitez de payer à l’avance.",
"x.r.mid.h":"Soyez prudent","x.r.mid.p":"Plusieurs signaux d’alerte. Faites une pause, vérifiez qui ils sont et ne payez pas encore.",
"x.r.high.h":"Risque élevé","x.r.high.p":"Cela ressemble à une arnaque. N’envoyez pas d’argent et signalez-la ici.","x.r.report":"Signaler",
"x.trend.h":"Arnaques les plus signalées","x.trend.sub":"D’après les signalements publiés sur SafeTrade.","x.trend.none":"Les graphiques apparaîtront dès que des signalements seront publiés.","x.top":"Retour en haut"},
es:{"i.dispute":"Disputar esta denuncia","x.recent":"Búsquedas recientes","x.clear":"Borrar","x.share":"Compartir este resultado","x.copied":"Enlace copiado","x.sharetext":"Verifica «{q}» en SafeTrade antes de pagar.",
"x.quiz.h":"¿Es segura esta oferta?","x.quiz.sub":"Marca cada afirmación que sea cierta para ver qué tan arriesgado parece.",
"x.q1":"Quieren que pagues antes de recibir nada, o antes de empezar el trabajo.","x.q2":"Te presionan para decidir o pagar rápido.",
"x.q3":"Te piden una transferencia a una cuenta personal, tarjetas de regalo o criptomonedas.","x.q4":"El precio o la ganancia es mucho mejor que en cualquier otro sitio.",
"x.q5":"No puedes confirmar quiénes son realmente (sin tienda, dirección ni reseñas reales).","x.q6":"Quieren pasar la conversación a WhatsApp u otra aplicación privada.",
"x.q7":"Se niegan a reunirse, hacer una videollamada o dejarte pagar al recibir.",
"x.q.check":"Revisar mis respuestas","x.q.reset":"Empezar de nuevo","x.q.count":"{n} de 7 señales de alerta marcadas","x.q.note":"Una guía rápida, no una garantía. Si dudas, no pagues.",
"x.r.low.h":"Riesgo bajo","x.r.low.p":"Pocas señales de alerta, pero aun así verifica al vendedor y evita pagar por adelantado.",
"x.r.mid.h":"Ten cuidado","x.r.mid.p":"Varias señales de alerta. Haz una pausa, confirma quiénes son y no pagues todavía.",
"x.r.high.h":"Riesgo alto","x.r.high.p":"Parece una estafa. No envíes dinero y denúncialo aquí.","x.r.report":"Denunciar",
"x.trend.h":"Estafas más denunciadas","x.trend.sub":"Según las denuncias publicadas en SafeTrade.","x.trend.none":"Los gráficos aparecerán cuando se publiquen denuncias.","x.top":"Volver arriba"},
pt:{"i.dispute":"Contestar esta denúncia","x.recent":"Pesquisas recentes","x.clear":"Limpar","x.share":"Compartilhar este resultado","x.copied":"Link copiado","x.sharetext":"Verifique “{q}” no SafeTrade antes de pagar.",
"x.quiz.h":"Esta oferta é segura?","x.quiz.sub":"Marque cada afirmação verdadeira para ver o nível de risco.",
"x.q1":"Pedem pagamento antes de você receber qualquer coisa, ou antes de o trabalho começar.","x.q2":"Estão pressionando você a decidir ou pagar rápido.",
"x.q3":"Pediram transferência para conta pessoal, cartões-presente ou criptomoedas.","x.q4":"O preço ou o lucro é muito melhor do que em qualquer outro lugar.",
"x.q5":"Você não consegue confirmar quem eles realmente são (sem loja, endereço ou avaliações reais).","x.q6":"Querem levar a conversa para o WhatsApp ou outro aplicativo privado.",
"x.q7":"Recusam encontro, videochamada ou pagamento após a entrega.",
"x.q.check":"Ver meu resultado","x.q.reset":"Recomeçar","x.q.count":"{n} de 7 sinais de alerta marcados","x.q.note":"Um guia rápido, não uma garantia. Na dúvida, não pague.",
"x.r.low.h":"Risco menor","x.r.low.p":"Poucos sinais de alerta, mas ainda assim verifique o vendedor e evite pagar antecipado.",
"x.r.mid.h":"Tenha cuidado","x.r.mid.p":"Vários sinais de alerta. Faça uma pausa, confirme quem são e ainda não pague.",
"x.r.high.h":"Risco alto","x.r.high.p":"Isso parece um golpe. Não envie dinheiro e denuncie aqui.","x.r.report":"Denunciar",
"x.trend.h":"Golpes mais denunciados","x.trend.sub":"Com base nas denúncias publicadas no SafeTrade.","x.trend.none":"Os gráficos aparecerão quando houver denúncias publicadas.","x.top":"Voltar ao topo"}
};
var G={"en":{"g.h":"Common scams","g.sub":"Know the pattern and you can spot it quickly.","g1.h":"Fake seller","g1.p":"Takes your payment for an item or ticket that never arrives.","g2.h":"Fake job offer","g2.p":"Asks for a “registration” or training fee before you can start working.","g3.h":"Investment or crypto","g3.p":"Promises guaranteed or very fast returns, then disappears with your money.","g4.h":"Advance-fee or “prize”","g4.p":"Says you’ve won or are owed money, but you must pay a fee first.","g5.h":"Impersonation","g5.p":"Pretends to be your bank, a mobile money agent, a boss or a relative to get money or codes.","g6.h":"Romance or friendship","g6.p":"Builds trust online, then invents an emergency and asks for money.","f.show":"Show","f.all":"All types","f.more":"Load more reports","f.none":"No reports match this filter."},"fr":{"g.h":"Arnaques courantes","g.sub":"Connaissez le schéma et vous les repérerez vite.","g1.h":"Faux vendeur","g1.p":"Encaisse votre paiement pour un article ou un billet qui n’arrive jamais.","g2.h":"Fausse offre d’emploi","g2.p":"Demande des « frais d’inscription » ou de formation avant que vous puissiez travailler.","g3.h":"Investissement ou crypto","g3.p":"Promet des gains garantis ou très rapides, puis disparaît avec votre argent.","g4.h":"Frais à l’avance ou « gain »","g4.p":"Dit que vous avez gagné ou qu’on vous doit de l’argent, mais vous devez d’abord payer des frais.","g5.h":"Usurpation d’identité","g5.p":"Se fait passer pour votre banque, un agent mobile money, un patron ou un proche pour obtenir de l’argent ou des codes.","g6.h":"Romance ou amitié","g6.p":"Gagne votre confiance en ligne, puis invente une urgence et demande de l’argent.","f.show":"Afficher","f.all":"Tous les types","f.more":"Charger plus de signalements","f.none":"Aucun signalement ne correspond à ce filtre."},"es":{"g.h":"Estafas comunes","g.sub":"Si conoces el patrón, la detectarás rápido.","g1.h":"Vendedor falso","g1.p":"Cobra por un artículo o entrada que nunca llega.","g2.h":"Oferta de empleo falsa","g2.p":"Pide una «cuota de registro» o de formación antes de que puedas empezar a trabajar.","g3.h":"Inversión o criptomonedas","g3.p":"Promete ganancias garantizadas o muy rápidas y luego desaparece con tu dinero.","g4.h":"Pago por adelantado o «premio»","g4.p":"Dice que ganaste o que te deben dinero, pero debes pagar una tarifa primero.","g5.h":"Suplantación de identidad","g5.p":"Finge ser tu banco, un agente de dinero móvil, un jefe o un familiar para conseguir dinero o códigos.","g6.h":"Romance o amistad","g6.p":"Gana tu confianza en línea, luego inventa una emergencia y pide dinero.","f.show":"Mostrar","f.all":"Todos los tipos","f.more":"Cargar más denuncias","f.none":"Ninguna denuncia coincide con este filtro."},"pt":{"g.h":"Golpes comuns","g.sub":"Conheça o padrão e você percebe rápido.","g1.h":"Vendedor falso","g1.p":"Recebe o pagamento por um item ou ingresso que nunca chega.","g2.h":"Falsa oferta de emprego","g2.p":"Pede uma “taxa de inscrição” ou de treinamento antes de você começar a trabalhar.","g3.h":"Investimento ou criptomoeda","g3.p":"Promete lucros garantidos ou muito rápidos e depois some com o seu dinheiro.","g4.h":"Pagamento antecipado ou “prêmio”","g4.p":"Diz que você ganhou ou tem dinheiro a receber, mas exige uma taxa antes.","g5.h":"Falsa identidade","g5.p":"Finge ser seu banco, um agente de dinheiro móvel, um chefe ou um parente para obter dinheiro ou códigos.","g6.h":"Romance ou amizade","g6.p":"Ganha sua confiança on-line, depois inventa uma emergência e pede dinheiro.","f.show":"Mostrar","f.all":"Todos os tipos","f.more":"Carregar mais denúncias","f.none":"Nenhuma denúncia corresponde a este filtro."}};
for(var gl in G)for(var gk in G[gl])A[gl][gk]=G[gl][gk];
function lang(){var l=document.documentElement.lang;return A[l]?l:"en"}
function t(k,v){var d=A[lang()],s=(d&&d[k])||A.en[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s}
var NIL=document.createElement("div");
function $(i){return document.getElementById(i)||NIL}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
var KK={"Phone number":"ty.phone","Bank or mobile money account":"ty.bank","Website or social page":"ty.web","Business or seller name":"ty.biz","Fake seller":"k.fake","Investment or crypto":"k.invest","Fake job offer":"k.job","Advance-fee or \u201cprize\u201d":"k.advance","Impersonation":"k.imp","Other":"k.other"};
function kindName(k){return (KK[k]&&I&&I.t)?I.t(KK[k]):k}

/* ---------- toast ---------- */
var toastEl=null,toastT=0;
function toast(m){if(!toastEl){toastEl=el("div");toastEl.id="x-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
toastEl.textContent=m;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){toastEl.hidden=true},3000)}

/* ---------- recent searches (kept only in this browser) ---------- */
var RK="st_recent";
function getR(){try{var a=JSON.parse(localStorage.getItem(RK)||"[]");return Array.isArray(a)?a.filter(function(x){return typeof x==="string"}).slice(0,5):[]}catch(e){return[]}}
function setR(a){try{localStorage.setItem(RK,JSON.stringify(a))}catch(e){}}
function run(q){$("q").value=q;$("go").click();try{$("q").scrollIntoView({behavior:"smooth",block:"center"})}catch(e){}}
function drawR(){
var a=getR(),box=$("rs"),l=$("rs-list");l.textContent="";box.hidden=!a.length;
a.forEach(function(q){var b=el("button","chip",q.length>28?q.slice(0,27)+"…":q);b.type="button";b.title=q;b.addEventListener("click",function(){run(q)});l.appendChild(b)})}
$("rs-clear").addEventListener("click",function(){setR([]);drawR()});

/* ---------- share ---------- */
function shareIt(q){
var url=location.origin+location.pathname+"?q="+encodeURIComponent(q),text=t("x.sharetext",{q:q});
if(navigator.share){navigator.share({text:text,url:url}).catch(function(){})}
else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text+" "+url).then(function(){toast(t("x.copied"))},function(){toast(url)})}
else toast(url)}
function onResult(q,box){
q=String(q).slice(0,120);
var a=getR().filter(function(x){return x.toLowerCase()!==q.toLowerCase()});a.unshift(q);setR(a.slice(0,5));drawR();
Array.prototype.forEach.call(box.querySelectorAll("[data-dispute]"),function(b){b.textContent=t("i.dispute")});
if(box.querySelector(".share"))return;
var b=el("button","ghost share",t("x.share"));b.type="button";b.addEventListener("click",function(){shareIt(q)});box.appendChild(b)}
new MutationObserver(function(){
var st=$("verdict").firstElementChild;
if(!st||!st.classList.contains("stamp"))return;
if(!(st.classList.contains("green")||st.querySelector("ul")))return;
var q=$("q").value.trim();if(q)onResult(q,st)}).observe($("verdict"),{childList:true});

/* ---------- quiz ---------- */
var ql=$("qz-list");
for(var i=1;i<=7;i++){var lab=el("label","qz-q"),cb=document.createElement("input");cb.type="checkbox";lab.appendChild(cb);lab.appendChild(el("span","")).setAttribute("data-x","x.q"+i);ql.appendChild(lab)}
function quizResult(){
var n=ql.querySelectorAll("input:checked").length,k=n>=4?"high":(n>=2?"mid":"low"),c=n>=4?"red":(n>=2?"amber":"green");
var r=$("qz-res");r.textContent="";
var box=el("div","stamp "+c);box.appendChild(el("h2","",t("x.r."+k+".h")));
box.appendChild(el("p","",t("x.q.count",{n:n})));box.appendChild(el("p","",t("x.r."+k+".p")));
if(k==="high"){var a=el("a","btn",t("x.r.report"));a.href="#report";box.appendChild(a)}
r.appendChild(box)}
$("qz-go").addEventListener("click",quizResult);
$("qz-reset").addEventListener("click",function(){Array.prototype.forEach.call(ql.querySelectorAll("input"),function(c){c.checked=false});$("qz-res").textContent=""});

/* ---------- most reported scams ---------- */
var trRows=[];
function drawTrends(){
var box=$("tr-bars");box.textContent="";
if(!trRows.length){box.appendChild(el("p","meta",t("x.trend.none")));return}
var max=Math.max.apply(null,trRows.map(function(x){return Number(x.total)||0}))||1;
trRows.forEach(function(x){var n=Number(x.total)||0,row=el("div","tr-row"),tr=el("div","tr-track"),f=document.createElement("i");
f.style.width=Math.max(4,Math.round(n/max*100))+"%";tr.appendChild(f);
row.appendChild(el("span","",kindName(x.scam_kind)));row.appendChild(tr);row.appendChild(el("b","",String(n)));box.appendChild(row)})}
function loadTrends(){
if(!window.ST_SB){drawTrends();return}
window.ST_SB.rpc("scam_stats").then(function(r){trRows=(r&&Array.isArray(r.data))?r.data:[];drawTrends()},function(){drawTrends()})}

/* ---------- reports list with filter and Load more ---------- */
var sb=window.ST_SB,FP=12,fKind="",fPage=0,fRows=[],fMore=false;
function it(k,v){return (I&&I.t)?I.t(k,v):k}
function ago(ts){var d=Math.max(1,Math.round((Date.now()-new Date(ts).getTime())/86400000));return d<=1?it("ago.today"):it("ago.days",{n:d})}
function feedItem(r){
var li=el("li");li.appendChild(el("span","tag",kindName(r.scam_kind)));
if(r.disputed)li.appendChild(el("span","tag disp",it("i.disputed")));
li.appendChild(el("strong","",r.subject_value));li.appendChild(el("div","",r.description));
li.appendChild(el("div","meta",[kindName(r.subject_type),r.country,r.amount?it("i.lost",{a:r.amount}):"",ago(r.created_at)].filter(Boolean).join(" \u00b7 ")));
var b=el("button","ghost small",t("i.dispute"));b.type="button";b.setAttribute("data-dispute",r.id);li.appendChild(b);return li}
function drawFeed(){
var ul=$("feed2");ul.textContent="";
if(!fRows.length)ul.appendChild(el("li","",fKind?t("f.none"):it("feed.none")));
fRows.forEach(function(r){ul.appendChild(feedItem(r))});
$("fmore").hidden=!fMore}
function loadFeed(reset){
if(!sb)return;
if(reset){fPage=0;fRows=[]}
var q=sb.from("reports").select("*",{count:"exact"}).eq("status","approved");
if(fKind)q=q.eq("scam_kind",fKind);
q.order("created_at",{ascending:false}).range(fPage*FP,fPage*FP+FP-1).then(function(r){
if(r.error){drawFeed();return}
fRows=fRows.concat(r.data||[]);fMore=fRows.length<(r.count||0);drawFeed()},function(){drawFeed()})}
$("fkind").addEventListener("change",function(){fKind=this.value;loadFeed(true)});
$("fmore").addEventListener("click",function(){fPage++;loadFeed(false)});

/* ---------- back to top ---------- */
var tt=$("totop");
window.addEventListener("scroll",function(){tt.hidden=(window.pageYOffset||document.documentElement.scrollTop)<700},{passive:true});
tt.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});

/* ---------- text ---------- */
function render(){
each("[data-x]",function(e){e.textContent=t(e.getAttribute("data-x"))});
each("[data-x-al]",function(e){e.setAttribute("aria-label",t(e.getAttribute("data-x-al")))});
each("[data-xk]",function(e){e.textContent=it(e.getAttribute("data-xk"))});
$("qz-res").textContent="";drawTrends();drawFeed()}
document.addEventListener("DOMContentLoaded",render);
if(I&&I.onChange)I.onChange(render);
render();drawR();loadTrends();loadFeed(true);

/* link like ?q=+2348012345678 runs a check straight away */
try{var p=new URLSearchParams(location.search).get("q");if(p&&p.trim()&&p.length<=120){setTimeout(function(){run(p.trim())},700)}}catch(e){}
})();
