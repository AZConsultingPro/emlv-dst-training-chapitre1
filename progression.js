const VERSION="1.2.0", STORE="emlv-dst-training-v1", PROMOS=["MSID1","DRH1","DRH2"];
function record(){return {seen:false,tries:0,hints:0,solution:false,defs:[],reveal:false,success:"",first:false,draft:{},cells:[],microTries:0,microOK:false,microHelp:0}}
function newSession(person){return {id:crypto.randomUUID(),version:VERSION,person,started:new Date().toISOString(),validated:"",active:0,index:0,notes:["",""],items:QUESTIONS.map(record)}}
function cleanSession(s){
 const txt=(v,n)=>typeof v==="string"&&v.length<=n;
 if(!s||s.version!==VERSION||!/^[-a-zA-Z0-9]{10,70}$/.test(s.id)||!s.person||!PROMOS.includes(s.person.promo)||!["last","first","mail"].every(k=>txt(s.person[k],160))||!Number.isFinite(Date.parse(s.started))||!Array.isArray(s.items)||s.items.length!==16||!Number.isInteger(s.index)||s.index<0||s.index>15||!Number.isFinite(s.active)||s.active<0||!Array.isArray(s.notes)||s.notes.length!==2||!s.notes.every(x=>txt(x,900)))throw Error("Carnet incompatible ou incomplet.");
 for(const r of s.items){
 if(!r||!["seen","solution","reveal","first","microOK"].every(k=>typeof r[k]==="boolean")||!["tries","hints","microTries","microHelp"].every(k=>Number.isSafeInteger(r[k])&&r[k]>=0)||r.hints>2||r.microHelp>3||!["","A","I","E"].includes(r.success)||!Array.isArray(r.defs)||!r.defs.every(x=>Number.isInteger(x)&&GLOSSARY[x])||!Array.isArray(r.cells)||!r.cells.every(x=>/^\d-\d{1,2}-[12]$/.test(x))||!r.draft||typeof r.draft!=="object"||Object.entries(r.draft).some(([k,v])=>!/^([a-z][a-z0-9]{0,20})$/.test(k)||!txt(v,4000)))throw Error("Données d’exercice invalides.");
 }return s;
}
let vault={current:"",sessions:{}}, storageIssue="";
try{const saved=JSON.parse(localStorage.getItem(STORE)||"null");if(saved){Object.values(saved.sessions).forEach(cleanSession);vault=saved}}catch{storageIssue="La sauvegarde locale est indisponible ou illisible. Exportez votre carnet JSON."}
let session=vault.sessions[vault.current]||null;
function save(){if(session){vault.sessions[session.id]=session;vault.current=session.id}try{localStorage.setItem(STORE,JSON.stringify(vault))}catch{storageIssue="Sauvegarde locale indisponible. Exportez votre carnet depuis Outils et parcours."}document.getElementById("saveWarning").textContent=storageIssue}
function status(r){return r.success|| (r.solution?"C":r.seen?"R":"N")}
const LABELS={A:"Maîtrisé en autonomie",I:"Réussi avec assistance",C:"Correction consultée",R:"À retravailler",N:"À découvrir",E:"Production auto-évaluée"};
function done(r){return Boolean(r.success||r.solution)}
function stats(s){const a=s.items;return {done:a.filter(done).length,seen:a.filter(x=>x.seen).length,auto:a.filter(x=>x.success==="A").length,assist:a.filter(x=>x.success==="I").length,initial:a.filter(x=>x.first).length,attempts:a.reduce((n,r)=>n+r.tries,0),hints:a.reduce((n,r)=>n+r.hints,0),solutions:a.filter(r=>r.solution).length,micro:a.filter(r=>r.microOK).length,active:Math.round(s.active/60),modules:MODULES.map((m,i)=>{const rs=a.slice(m[2]-1,m[3]);return "M"+(i+1)+" "+rs.map(status).join("")})}}
function exportSession(){const a=document.createElement("a"),url=URL.createObjectURL(new Blob([JSON.stringify(session,null,2)],{type:"application/json"}));a.href=url;a.download="EMLV-revisions-"+session.id+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
let lastEvent=Date.now(), tick=lastEvent;
function updateActive(){const now=Date.now();if(session&&!document.hidden&&screenName==="exercise")session.active+=Math.max(0,Math.min(now,lastEvent+45000)-tick)/1000;tick=now}
for(const name of ["pointerdown","keydown","input","scroll"])document.addEventListener(name,()=>{updateActive();lastEvent=Date.now()},{passive:true,capture:true});
setInterval(()=>{updateActive();if(session)save()},10000);
document.addEventListener("visibilitychange",()=>{tick=Date.now();if(!document.hidden)lastEvent=tick;save()});window.addEventListener("pagehide",()=>{updateActive();save()});
