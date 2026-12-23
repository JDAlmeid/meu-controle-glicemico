const KEY = "mcg-prototype-v01";
const foods = [
  {name:"Arroz branco cozido",carbs:28.1},{name:"Feijão carioca cozido",carbs:13.6},
  {name:"Pão francês",carbs:58.6},{name:"Banana-prata",carbs:26.0},
  {name:"Batata-doce cozida",carbs:18.4},{name:"Mandioca cozida",carbs:30.1},
  {name:"Macarrão cozido",carbs:30.9},{name:"Maçã com casca",carbs:15.2},
  {name:"Leite integral",carbs:4.9},{name:"Aveia em flocos",carbs:66.6}
];
let data = load();
const $ = id => document.getElementById(id);
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{glucose:[],food:[],meds:[]}}catch{return {glucose:[],food:[],meds:[]}}}
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmtDate(s){const d=new Date(s);return Number.isNaN(d.getTime())?s:d.toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})}
function nowLocal(){const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16)}
function csvDownload(name,rows){if(!rows.length){alert("Não há registros para exportar.");return}const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();URL.revokeObjectURL(a.href)}
function showTab(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===id));}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
$("todayLabel").textContent=new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
$("glucoseDate").value=nowLocal();$("foodDate").value=nowLocal();
foods.forEach((f,i)=>{const o=document.createElement("option");o.value=i;o.textContent=f.name;$("foodSelect").append(o)});
function updateEstimate(){const f=foods[Number($("foodSelect").value)]||foods[0];const g=Number($("foodGrams").value)||0;$("foodEstimate").textContent=(f.carbs*g/100).toLocaleString("pt-BR",{maximumFractionDigits:1})+" g"}
$("foodSelect").addEventListener("change",updateEstimate);$("foodGrams").addEventListener("input",updateEstimate);updateEstimate();

$("glucoseForm").addEventListener("submit",e=>{e.preventDefault();const value=Number($("glucoseValue").value);if(!Number.isFinite(value)||value<=0||value>1000)return;$("glucoseMessage").textContent="";data.glucose.unshift({value,context:$("glucoseContext").value,date:$("glucoseDate").value,notes:$("glucoseNotes").value});$("glucoseForm").reset();$("glucoseDate").value=nowLocal();$("glucoseMessage").textContent="Registro de teste salvo neste navegador.";save()});
$("foodForm").addEventListener("submit",e=>{e.preventDefault();const grams=Number($("foodGrams").value);if(!Number.isFinite(grams)||grams<=0||grams>2000)return;const f=foods[Number($("foodSelect").value)];data.food.unshift({meal:$("mealType").value,name:f.name,grams,carbs:f.carbs*grams/100,date:$("foodDate").value,notes:$("foodNotes").value});$("foodForm").reset();$("foodDate").value=nowLocal();updateEstimate();$("foodMessage").textContent="Alimento de teste salvo neste navegador.";save()});
$("medForm").addEventListener("submit",e=>{e.preventDefault();data.meds.unshift({name:$("medName").value,type:$("medType").value,dose:$("medDose").value,time:$("medTime").value,notes:$("medNotes").value});$("medForm").reset();$("medMessage").textContent="Cadastro de teste salvo. Confira sempre a prescrição original.";save()});
function render(){
  const avg=data.glucose.length?Math.round(data.glucose.reduce((s,x)=>s+x.value,0)/data.glucose.length):null;
  $("statCount").textContent=data.glucose.length;$("statAverage").textContent=avg===null?"—":avg;
  $("statCarbs").textContent=data.food.reduce((s,x)=>s+x.carbs,0).toLocaleString("pt-BR",{maximumFractionDigits:1})+" g";
  $("recentGlucose").className=data.glucose.length?"":"empty";
  $("recentGlucose").innerHTML=data.glucose.slice(0,4).map(x=>`<div class="list-item"><div><b>${escapeHtml(x.context)}</b><small>${fmtDate(x.date)}</small></div><strong>${x.value} mg/dL</strong></div>`).join("")||"Nenhuma medição registrada.";
  $("glucoseList").className="list"+(data.glucose.length?"":" empty");
  $("glucoseList").innerHTML=data.glucose.map(x=>`<div class="list-item"><div><b>${escapeHtml(x.context)}</b><small>${fmtDate(x.date)} ${escapeHtml(x.notes)}</small></div><strong>${x.value} mg/dL</strong></div>`).join("")||"Nenhum registro.";
  $("foodList").className="list"+(data.food.length?"":" empty");
  $("foodList").innerHTML=data.food.map(x=>`<div class="list-item"><div><b>${escapeHtml(x.name)}</b><small>${escapeHtml(x.meal)} · ${x.grams} g · ${fmtDate(x.date)}</small></div><strong>${x.carbs.toLocaleString("pt-BR",{maximumFractionDigits:1})} g carb.</strong></div>`).join("")||"Nenhum alimento registrado.";
  $("medList").className="list"+(data.meds.length?"":" empty");
  $("medList").innerHTML=data.meds.map(x=>`<div class="list-item"><div><b>${escapeHtml(x.name)}</b><small>${escapeHtml(x.type)} · ${escapeHtml(x.time)} · ${escapeHtml(x.notes)}</small></div><strong>${escapeHtml(x.dose)}</strong></div>`).join("")||"Nenhum medicamento cadastrado.";
  $("reportSummary").textContent=`${data.glucose.length} medições, ${data.food.length} alimentos registrados e ${data.meds.length} medicamentos cadastrados. Média aritmética das medições: ${avg===null?"sem dados":avg+" mg/dL"}. A média não é uma meta nem uma avaliação clínica.`;
}
$("exportGlucose").onclick=()=>csvDownload("glicemias-teste.csv",[["Valor mg/dL","Contexto","Data/hora","Observações"],...data.glucose.map(x=>[x.value,x.context,x.date,x.notes])]);
$("exportFood").onclick=()=>csvDownload("alimentacao-teste.csv",[["Refeição","Alimento","Quantidade g","Carboidratos g","Data/hora","Observações"],...data.food.map(x=>[x.meal,x.name,x.grams,x.carbs.toFixed(1),x.date,x.notes])]);
$("exportMeds").onclick=()=>csvDownload("medicamentos-teste.csv",[["Nome","Tipo","Dose conforme prescrição","Horário","Observações"],...data.meds.map(x=>[x.name,x.type,x.dose,x.time,x.notes])]);
$("clearData").onclick=()=>{if(confirm("Apagar todos os registros de teste deste navegador?")){data={glucose:[],food:[],meds:[]};save();$("clearMessage").textContent="Dados locais apagados."}};
render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
