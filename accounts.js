(function(){
"use strict";
var sb=window.ST_SB;if(!sb)return;

var A={
en:{
"a.title":"Welcome to SafeTrade","a.sub":"Log in or create an account to save your settings. You can also keep browsing as a guest.",
"a.google":"Continue with Google","a.fb":"Continue with Facebook","a.or":"or use your phone number",
"a.phone":"Phone number (with country code)","a.phone.ph":"+1 555 010 0199","a.send":"Send code","a.code":"Code from the text message",
"a.verify":"Verify and continue","a.back":"Use a different number","a.sent":"We sent a code to {p}.","a.guest":"Continue as guest",
"a.terms":'By continuing you agree to the <a href="terms.html">Terms</a> and <a href="privacy.html">Privacy policy</a>.',
"a.login":"Log in / Register",
"a.err.generic":"Something went wrong. Please try again.","a.err.phone":"Enter your number with the country code, for example +1 555 010 0199.",
"a.err.phoneoff":"Phone sign-in isn’t available yet.","a.err.provider":"This sign-in option isn’t available yet.",
"a.err.code":"That code didn’t work. Check it and try again.","a.err.check":"Please complete the check first.","a.err.rate":"Too many attempts. Please wait a few minutes.",
"p.title":"My profile","p.change":"Change photo","p.remove":"Remove photo","p.name":"Display name","p.bio":"About you (optional)","p.country":"Country",
"p.lang":"Language","p.theme":"Appearance","p.t.auto":"Match my device","p.t.light":"Light","p.t.dark":"Dark","p.who":"Signed in as {x}",
"p.save":"Save changes","p.saved":"Saved.","p.close":"Close","p.logout":"Log out","p.delete":"Delete my account",
"p.delete.confirm":"Tap again to permanently delete your account",
"p.delete.note":"Deleting removes your profile, photo and sign-in. Reports you sent stay anonymous and are not linked to your account.",
"p.photo.err":"Choose a JPG, PNG or WebP image.","p.uploading":"Uploading…","p.deleted":"Your account was deleted."
},
fr:{
"a.title":"Bienvenue sur SafeTrade","a.sub":"Connectez-vous ou créez un compte pour enregistrer vos préférences. Vous pouvez aussi continuer en invité.",
"a.google":"Continuer avec Google","a.fb":"Continuer avec Facebook","a.or":"ou utilisez votre numéro de téléphone",
"a.phone":"Numéro de téléphone (avec indicatif)","a.send":"Envoyer le code","a.code":"Code reçu par SMS",
"a.verify":"Vérifier et continuer","a.back":"Utiliser un autre numéro","a.sent":"Nous avons envoyé un code au {p}.","a.guest":"Continuer en invité",
"a.terms":'En continuant, vous acceptez les <a href="terms.html">Conditions d’utilisation</a> et la <a href="privacy.html">Politique de confidentialité</a>.',
"a.login":"Connexion / Inscription",
"a.err.generic":"Une erreur s’est produite. Veuillez réessayer.","a.err.phone":"Saisissez votre numéro avec l’indicatif du pays, par exemple +1 555 010 0199.",
"a.err.phoneoff":"La connexion par téléphone n’est pas encore disponible.","a.err.provider":"Cette option de connexion n’est pas encore disponible.",
"a.err.code":"Ce code n’a pas fonctionné. Vérifiez-le et réessayez.","a.err.check":"Veuillez d’abord terminer la vérification.","a.err.rate":"Trop de tentatives. Veuillez patienter quelques minutes.",
"p.title":"Mon profil","p.change":"Changer la photo","p.remove":"Supprimer la photo","p.name":"Nom affiché","p.bio":"À propos de vous (facultatif)","p.country":"Pays",
"p.lang":"Langue","p.theme":"Apparence","p.t.auto":"Comme mon appareil","p.t.light":"Clair","p.t.dark":"Sombre","p.who":"Connecté en tant que {x}",
"p.save":"Enregistrer","p.saved":"Enregistré.","p.close":"Fermer","p.logout":"Se déconnecter","p.delete":"Supprimer mon compte",
"p.delete.confirm":"Appuyez à nouveau pour supprimer définitivement votre compte",
"p.delete.note":"La suppression efface votre profil, votre photo et votre connexion. Les signalements envoyés restent anonymes et ne sont pas liés à votre compte.",
"p.photo.err":"Choisissez une image JPG, PNG ou WebP.","p.uploading":"Téléversement…","p.deleted":"Votre compte a été supprimé."
},
es:{
"a.title":"Bienvenido a SafeTrade","a.sub":"Inicia sesión o crea una cuenta para guardar tus ajustes. También puedes seguir como invitado.",
"a.google":"Continuar con Google","a.fb":"Continuar con Facebook","a.or":"o usa tu número de teléfono",
"a.phone":"Número de teléfono (con prefijo del país)","a.send":"Enviar código","a.code":"Código del mensaje de texto",
"a.verify":"Verificar y continuar","a.back":"Usar otro número","a.sent":"Enviamos un código a {p}.","a.guest":"Continuar como invitado",
"a.terms":'Al continuar, aceptas los <a href="terms.html">Términos de uso</a> y la <a href="privacy.html">Política de privacidad</a>.',
"a.login":"Entrar / Registrarse",
"a.err.generic":"Algo salió mal. Inténtalo de nuevo.","a.err.phone":"Escribe tu número con el prefijo del país, por ejemplo +1 555 010 0199.",
"a.err.phoneoff":"El inicio de sesión con teléfono aún no está disponible.","a.err.provider":"Esta opción de inicio de sesión aún no está disponible.",
"a.err.code":"Ese código no funcionó. Revísalo e inténtalo de nuevo.","a.err.check":"Completa primero la verificación.","a.err.rate":"Demasiados intentos. Espera unos minutos.",
"p.title":"Mi perfil","p.change":"Cambiar foto","p.remove":"Quitar foto","p.name":"Nombre visible","p.bio":"Sobre ti (opcional)","p.country":"País",
"p.lang":"Idioma","p.theme":"Apariencia","p.t.auto":"Igual que mi dispositivo","p.t.light":"Claro","p.t.dark":"Oscuro","p.who":"Sesión iniciada como {x}",
"p.save":"Guardar cambios","p.saved":"Guardado.","p.close":"Cerrar","p.logout":"Cerrar sesión","p.delete":"Eliminar mi cuenta",
"p.delete.confirm":"Toca de nuevo para eliminar tu cuenta de forma permanente",
"p.delete.note":"Al eliminar se borran tu perfil, tu foto y tu inicio de sesión. Las denuncias que enviaste siguen siendo anónimas y no están vinculadas a tu cuenta.",
"p.photo.err":"Elige una imagen JPG, PNG o WebP.","p.uploading":"Subiendo…","p.deleted":"Tu cuenta fue eliminada."
},
pt:{
"a.title":"Bem-vindo ao SafeTrade","a.sub":"Entre ou crie uma conta para salvar suas configurações. Você também pode continuar como visitante.",
"a.google":"Continuar com o Google","a.fb":"Continuar com o Facebook","a.or":"ou use seu número de telefone",
"a.phone":"Número de telefone (com código do país)","a.send":"Enviar código","a.code":"Código recebido por SMS",
"a.verify":"Verificar e continuar","a.back":"Usar outro número","a.sent":"Enviamos um código para {p}.","a.guest":"Continuar como visitante",
"a.terms":'Ao continuar, você concorda com os <a href="terms.html">Termos de uso</a> e a <a href="privacy.html">Política de privacidade</a>.',
"a.login":"Entrar / Cadastrar",
"a.err.generic":"Algo deu errado. Tente novamente.","a.err.phone":"Digite seu número com o código do país, por exemplo +1 555 010 0199.",
"a.err.phoneoff":"O login por telefone ainda não está disponível.","a.err.provider":"Essa opção de login ainda não está disponível.",
"a.err.code":"Esse código não funcionou. Confira e tente novamente.","a.err.check":"Conclua primeiro a verificação.","a.err.rate":"Muitas tentativas. Aguarde alguns minutos.",
"p.title":"Meu perfil","p.change":"Alterar foto","p.remove":"Remover foto","p.name":"Nome de exibição","p.bio":"Sobre você (opcional)","p.country":"País",
"p.lang":"Idioma","p.theme":"Aparência","p.t.auto":"Igual ao meu dispositivo","p.t.light":"Claro","p.t.dark":"Escuro","p.who":"Conectado como {x}",
"p.save":"Salvar alterações","p.saved":"Salvo.","p.close":"Fechar","p.logout":"Sair","p.delete":"Excluir minha conta",
"p.delete.confirm":"Toque novamente para excluir sua conta permanentemente",
"p.delete.note":"Excluir remove seu perfil, sua foto e seu login. As denúncias que você enviou continuam anônimas e não ficam ligadas à sua conta.",
"p.photo.err":"Escolha uma imagem JPG, PNG ou WebP.","p.uploading":"Enviando…","p.deleted":"Sua conta foi excluída."
}};
function lang(){var l=document.documentElement.lang;return A[l]?l:"en"}
function t(k,v){var d=A[lang()],s=(d&&d[k])||A.en[k]||k;if(v)for(var x in v)s=s.split("{"+x+"}").join(v[x]);return s}
function $(i){return document.getElementById(i)}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}

var user=null,profile=null,delTimer=0,phone="",tsW=null,tsTok="";

/* ---------- markup ---------- */
var nav=document.querySelector("header nav")||document.body;
var acct=document.createElement("button");acct.type="button";acct.id="acct";nav.appendChild(acct);

var auth=document.createElement("div");
auth.id="auth";auth.className="ac-screen";auth.hidden=true;
auth.setAttribute("role","dialog");auth.setAttribute("aria-modal","true");auth.setAttribute("aria-labelledby","ac-t");
auth.innerHTML=
'<div class="ac-card">'+
'<div class="ac-brand">SafeTrade</div>'+
'<h2 id="ac-t" data-a="a.title"></h2>'+
'<p data-a="a.sub"></p>'+
'<button type="button" class="ac-social" id="ac-google" data-a="a.google"></button>'+
'<button type="button" class="ac-social ac-f" id="ac-fb" data-a="a.fb"></button>'+
'<div class="ac-or"><span data-a="a.or"></span></div>'+
'<div id="ac-p1" style="display:grid;gap:12px"><label><span data-a="a.phone"></span><input id="ac-phone" type="tel" autocomplete="tel" inputmode="tel" data-a-ph="a.phone.ph"></label><div id="tsa"></div><button type="button" id="ac-send" data-a="a.send"></button></div>'+
'<div id="ac-p2" style="display:grid;gap:12px" hidden><p id="ac-sent"></p><label><span data-a="a.code"></span><input id="ac-code" inputmode="numeric" autocomplete="one-time-code" maxlength="8"></label><button type="button" id="ac-verify" data-a="a.verify"></button><button type="button" class="ghost" id="ac-back" data-a="a.back"></button></div>'+
'<div class="ac-msg" id="ac-msg" role="status"></div>'+
'<button type="button" class="ghost" id="ac-guest" data-a="a.guest"></button>'+
'<p class="ac-terms" data-a-html="a.terms"></p>'+
'</div>';
document.body.appendChild(auth);

var prof=document.createElement("dialog");
prof.id="prof";
prof.innerHTML=
'<form id="pf">'+
'<h2 data-a="p.title"></h2>'+
'<div class="ac-ph"><div id="pf-ava"></div><div class="btns"><button type="button" class="ghost small" id="pf-change" data-a="p.change"></button><button type="button" class="ghost small" id="pf-rm" data-a="p.remove"></button></div></div>'+
'<input type="file" id="pf-file" accept="image/jpeg,image/png,image/webp" hidden>'+
'<p class="meta" id="pf-who" style="margin:0"></p>'+
'<label><span data-a="p.name"></span><input id="pf-name" maxlength="50" autocomplete="nickname"></label>'+
'<label><span data-a="p.bio"></span><textarea id="pf-bio" maxlength="160" style="min-height:70px"></textarea></label>'+
'<div class="row"><label><span data-a="p.country"></span><input id="pf-country" maxlength="60" autocomplete="country-name"></label>'+
'<label><span data-a="p.lang"></span><select id="pf-lang"><option value="en">English</option><option value="fr">Français</option><option value="es">Español</option><option value="pt">Português</option></select></label></div>'+
'<label><span data-a="p.theme"></span><select id="pf-theme"><option value="auto" data-a="p.t.auto"></option><option value="light" data-a="p.t.light"></option><option value="dark" data-a="p.t.dark"></option></select></label>'+
'<div class="btns"><button type="submit" data-a="p.save"></button><button type="button" class="ghost" id="pf-close" data-a="p.close"></button></div>'+
'<div class="msg" id="pf-msg" role="status"></div>'+
'<hr class="ac-hr">'+
'<div class="btns"><button type="button" class="ghost" id="pf-out" data-a="p.logout"></button><button type="button" class="ghost ac-danger" id="pf-del" data-a="p.delete"></button></div>'+
'<p class="meta" style="margin:0" data-a="p.delete.note"></p>'+
'</form>';
document.body.appendChild(prof);

var toastEl=null,toastT=0;
function toast(m){if(!toastEl){toastEl=document.createElement("div");toastEl.id="ac-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}toastEl.textContent=m;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){toastEl.hidden=true},3500)}

/* ---------- text and look ---------- */
function nm(){return (profile&&profile.display_name)||(user&&(user.email||user.phone))||""}
function avatarEl(){
if(profile&&profile.avatar_url){var i=new Image();i.src=profile.avatar_url;i.alt="";i.referrerPolicy="no-referrer";i.className="ac-av";return i}
var d=document.createElement("span");d.className="ac-av ac-ini";d.textContent=(nm()||"?").trim().charAt(0).toUpperCase();return d}
function renderAva(){var c=$("pf-ava");c.textContent="";c.appendChild(avatarEl())}
function renderBtn(){
acct.textContent="";
if(!user){acct.className="ghost ac-btn";acct.textContent=t("a.login");acct.removeAttribute("aria-label");return}
acct.className="ac-btn ac-me";acct.appendChild(avatarEl());
var s=document.createElement("span");s.textContent=nm().split(" ")[0].slice(0,14);acct.appendChild(s);
acct.setAttribute("aria-label",t("p.title"))}
function render(){
each("[data-a]",function(e){e.textContent=t(e.getAttribute("data-a"))});
each("[data-a-html]",function(e){e.innerHTML=t(e.getAttribute("data-a-html"))});
each("[data-a-ph]",function(e){e.setAttribute("placeholder",t(e.getAttribute("data-a-ph")))});
if(user)$("pf-who").textContent=t("p.who",{x:user.email||user.phone||""});
if(!$("ac-p2").hidden)$("ac-sent").textContent=t("a.sent",{p:phone});
if(delTimer)$("pf-del").textContent=t("p.delete.confirm");
renderBtn()}
function applyTheme(v){var r=document.documentElement;if(v==="light"||v==="dark")r.setAttribute("data-theme",v);else r.removeAttribute("data-theme");try{localStorage.setItem("st_theme",v||"auto")}catch(e){}}
try{var th=localStorage.getItem("st_theme");if(th)applyTheme(th)}catch(e){}

/* ---------- login screen ---------- */
function msg(m){$("ac-msg").textContent=m||""}
function mountTs(n){n=n||0;if(!window.ST_TSKEY||tsW!=null)return;
if(window.turnstile){tsW=window.turnstile.render("#tsa",{sitekey:window.ST_TSKEY,callback:function(x){tsTok=x},"expired-callback":function(){tsTok=""},"error-callback":function(){tsTok=""}})}
else if(n<25){setTimeout(function(){mountTs(n+1)},200)}}
function resetTs(){tsTok="";if(tsW!=null&&window.turnstile)window.turnstile.reset(tsW)}
function showAuth(){auth.hidden=false;document.body.classList.add("ac-lock");$("ac-p1").hidden=false;$("ac-p2").hidden=true;msg("");mountTs();setTimeout(function(){$("ac-google").focus()},50)}
function hideAuth(){auth.hidden=true;document.body.classList.remove("ac-lock")}
function setGuest(){try{sessionStorage.setItem("st_guest","1")}catch(e){}}
function isGuest(){try{return !!sessionStorage.getItem("st_guest")}catch(e){return false}}
function afterSplash(cb){
if(!$("splash")||document.documentElement.classList.contains("st-seen")){cb();return}
var n=0;(function w(){if(!$("splash")||n++>40)cb();else setTimeout(w,150)})()}

function oauth(p){msg("");
sb.auth.signInWithOAuth({provider:p,options:{redirectTo:location.origin+location.pathname}}).then(function(r){if(r&&r.error)msg(t("a.err.provider"))},function(){msg(t("a.err.provider"))})}
function busy(b){$("ac-send").disabled=b;$("ac-verify").disabled=b}
function why(e){var m=(e&&e.message)||"";
if(/captcha/i.test(m))return t("a.err.check");
if(/rate|too many|seconds/i.test(m))return t("a.err.rate");
if(/sms|provider|unsupported|twilio|configur|disabled/i.test(m))return t("a.err.phoneoff");
return t("a.err.generic")}
function sendCode(){
var raw=$("ac-phone").value.replace(/[\s\-().]/g,"");
if(!/^\+\d{8,15}$/.test(raw)){msg(t("a.err.phone"));return}
if(window.ST_TSKEY&&!tsTok){msg(t("a.err.check"));return}
var o={};if(tsTok)o.captchaToken=tsTok;
msg("");busy(true);
sb.auth.signInWithOtp({phone:raw,options:o}).then(function(r){
busy(false);resetTs();
if(r.error){msg(why(r.error));return}
phone=raw;$("ac-p1").hidden=true;$("ac-p2").hidden=false;$("ac-sent").textContent=t("a.sent",{p:raw});$("ac-code").value="";$("ac-code").focus()},
function(){busy(false);resetTs();msg(t("a.err.generic"))})}
function verify(){
var code=$("ac-code").value.replace(/\s/g,"");
if(code.length<4){msg(t("a.err.code"));return}
msg("");busy(true);
sb.auth.verifyOtp({phone:phone,token:code,type:"sms"}).then(function(r){busy(false);if(r.error)msg(t("a.err.code"))},function(){busy(false);msg(t("a.err.generic"))})}

$("ac-google").addEventListener("click",function(){oauth("google")});
$("ac-fb").addEventListener("click",function(){oauth("facebook")});
$("ac-send").addEventListener("click",sendCode);
$("ac-verify").addEventListener("click",verify);
$("ac-back").addEventListener("click",function(){$("ac-p2").hidden=true;$("ac-p1").hidden=false;msg("")});
$("ac-guest").addEventListener("click",function(){setGuest();hideAuth()});
$("ac-phone").addEventListener("keydown",function(e){if(e.key==="Enter")sendCode()});
$("ac-code").addEventListener("keydown",function(e){if(e.key==="Enter")verify()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!auth.hidden){setGuest();hideAuth()}});
acct.addEventListener("click",function(){if(user)openProfile();else showAuth()});

/* ---------- profile ---------- */
function applyPrefs(){
if(profile&&profile.theme)applyTheme(profile.theme);
if(profile&&profile.language&&A[profile.language]&&window.ST_I18N)window.ST_I18N.set(profile.language)}
function loadProfile(){
sb.from("profiles").select("*").eq("id",user.id).maybeSingle().then(function(r){
profile=(r&&r.data)||{id:user.id};applyPrefs();render()})}
function pfm(m){$("pf-msg").textContent=m||""}
function openProfile(){
var p=profile||{};
$("pf-name").value=p.display_name||"";$("pf-bio").value=p.bio||"";$("pf-country").value=p.country||"";
$("pf-lang").value=p.language||lang();$("pf-theme").value=p.theme||"auto";
pfm("");clearTimeout(delTimer);delTimer=0;$("pf-del").textContent=t("p.delete");
renderAva();render();
if(prof.showModal)prof.showModal();else prof.setAttribute("open","")}
function save(extra){
var row={id:user.id,display_name:$("pf-name").value.trim()||null,bio:$("pf-bio").value.trim()||null,country:$("pf-country").value.trim()||null,
language:$("pf-lang").value,theme:$("pf-theme").value,avatar_url:(profile&&profile.avatar_url)||null,updated_at:new Date().toISOString()};
if(extra)for(var k in extra)row[k]=extra[k];
return sb.from("profiles").upsert(row).select().maybeSingle().then(function(r){
if(r.error||!r.data){pfm(t("a.err.generic"));return false}
profile=r.data;applyPrefs();renderAva();render();pfm(t("p.saved"));return true})}
function resize(file){return new Promise(function(res,rej){
var img=new Image(),u=URL.createObjectURL(file);
img.onload=function(){var s=256,c=document.createElement("canvas");c.width=c.height=s;
var m=Math.min(img.width,img.height);c.getContext("2d").drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,s,s);
URL.revokeObjectURL(u);c.toBlob(function(b){b?res(b):rej(new Error("blob"))},"image/jpeg",0.85)};
img.onerror=function(){URL.revokeObjectURL(u);rej(new Error("img"))};img.src=u})}

$("pf").addEventListener("submit",function(e){e.preventDefault();save()});
$("pf-close").addEventListener("click",function(){prof.close()});
$("pf-change").addEventListener("click",function(){$("pf-file").click()});
$("pf-file").addEventListener("change",function(){
var f=this.files&&this.files[0];this.value="";if(!f)return;
if(["image/jpeg","image/png","image/webp"].indexOf(f.type)<0||f.size>10485760){pfm(t("p.photo.err"));return}
pfm(t("p.uploading"));
resize(f).then(function(b){return sb.storage.from("avatars").upload(user.id+"/avatar.jpg",b,{upsert:true,contentType:"image/jpeg",cacheControl:"3600"})}).then(function(r){
if(r.error)throw r.error;
var u=sb.storage.from("avatars").getPublicUrl(user.id+"/avatar.jpg").data.publicUrl+"?v="+Date.now();
return save({avatar_url:u})}).catch(function(){pfm(t("a.err.generic"))})});
$("pf-rm").addEventListener("click",function(){
var go=function(){return save({avatar_url:null})};
sb.storage.from("avatars").remove([user.id+"/avatar.jpg"]).then(go,go)});
$("pf-out").addEventListener("click",function(){setGuest();sb.auth.signOut().then(function(){prof.close()})});
$("pf-del").addEventListener("click",function(){
var b=$("pf-del");
if(!delTimer){delTimer=setTimeout(function(){delTimer=0;b.textContent=t("p.delete")},6000);b.textContent=t("p.delete.confirm");return}
clearTimeout(delTimer);delTimer=0;b.disabled=true;
sb.functions.invoke("delete-account").then(function(r){
b.disabled=false;
if(r.error){b.textContent=t("p.delete");pfm(t("a.err.generic"));return}
setGuest();sb.auth.signOut({scope:"local"}).then(function(){prof.close();toast(t("p.deleted"))})},
function(){b.disabled=false;b.textContent=t("p.delete");pfm(t("a.err.generic"))})});

/* ---------- session ---------- */
sb.auth.onAuthStateChange(function(ev,session){
setTimeout(function(){
user=session?session.user:null;
if(user){hideAuth();loadProfile()}else{profile=null;render()}
},0)});
sb.auth.getSession().then(function(r){
var s=r&&r.data&&r.data.session;
if(s){user=s.user;loadProfile();return}
render();
var back=/[#&?](access_token|code|error)=/.test(location.hash+location.search);
if(!isGuest()&&!back)afterSplash(showAuth)});
document.addEventListener("DOMContentLoaded",render);
if(window.ST_I18N)window.ST_I18N.onChange(render);
render();
})();
