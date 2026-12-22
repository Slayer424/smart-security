const state={vehicles:[{name:"Vehículo principal",type:"Automóvil"}],drivers:[{name:"Titular de prueba",role:"Administrador"},{name:"Conductor invitado",role:"Conductor autorizado"}],alerts:["Sistema de demostración iniciado"]};
const $=id=>document.getElementById(id);
function render(){ $("vehicleCount").textContent=state.vehicles.length;$("driverCount").textContent=state.drivers.length;$("alertCount").textContent=state.alerts.length;
$("vehicleList").innerHTML=state.vehicles.map(v=>`<article class="item"><div><b>${escapeHtml(v.name)}</b><small>${escapeHtml(v.type)} · Registro simulado</small></div><span class="tag">Demo</span></article>`).join("");
$("driverList").innerHTML=state.drivers.map(d=>`<article class="item"><div><b>${escapeHtml(d.name)}</b><small>${escapeHtml(d.role)}</small></div><span class="tag">Demo</span></article>`).join("");
$("alertList").innerHTML=state.alerts.map((a,i)=>`<article class="item"><div><b>${escapeHtml(a)}</b><small>Evento de prueba · #${i+1}</small></div><span class="tag">Simulada</span></article>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab,.view").forEach(x=>x.classList.remove("active"));btn.classList.add("active");$(btn.dataset.view).classList.add("active");}));
$("vehicleForm").addEventListener("submit",e=>{e.preventDefault();state.vehicles.push({name:$("vehicleName").value.trim(),type:$("vehicleType").value});e.target.reset();render();});
$("driverForm").addEventListener("submit",e=>{e.preventDefault();state.drivers.push({name:$("driverName").value.trim(),role:$("driverRole").value});e.target.reset();render();});
$("addAlert").addEventListener("click",()=>{state.alerts.unshift("Alerta de prueba generada");render();});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
render();
