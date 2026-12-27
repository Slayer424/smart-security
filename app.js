const STORAGE_KEY = "smartSecurityData";

const initialState = {
  vehicles: [
    { name: "Vehículo principal", type: "Automóvil" }
  ],
  drivers: [
    { name: "Titular de prueba", role: "Administrador" },
    { name: "Conductor invitado", role: "Conductor autorizado" }
  ],
  alerts: ["Sistema de demostración iniciado"]
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);

      if (
        Array.isArray(data.vehicles) &&
        Array.isArray(data.drivers) &&
        Array.isArray(data.alerts)
      ) {
        return data;
      }
    }
  } catch (error) {
    console.error("Error al recuperar datos:", error);
  }

  return structuredClone(initialState);
}

const state = loadState();

const $ = id => document.getElementById(id);

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error("Error al guardar:", error);
    alert("No se pudieron guardar los datos.");
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function render() {
  $("vehicleCount").textContent = state.vehicles.length;
  $("driverCount").textContent = state.drivers.length;
  $("alertCount").textContent = state.alerts.length;

  $("vehicleList").innerHTML =
    state.vehicles.map(v => `
      <article class="item">
        <div>
          <b>${escapeHtml(v.name)}</b>
          <small>${escapeHtml(v.type)} · Registro simulado</small>
        </div>
        <span class="tag">Demo</span>
      </article>
    `).join("");

  $("driverList").innerHTML =
    state.drivers.map(d => `
      <article class="item">
        <div>
          <b>${escapeHtml(d.name)}</b>
          <small>${escapeHtml(d.role)}</small>
        </div>
        <span class="tag">Demo</span>
      </article>
    `).join("");

  $("alertList").innerHTML =
    state.alerts.map((a, i) => `
      <article class="item">
        <div>
          <b>${escapeHtml(a)}</b>
          <small>Evento de prueba · #${i + 1}</small>
        </div>
        <span class="tag">Simulada</span>
      </article>
    `).join("");

  saveState();
}

// Navegación
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab, .view")
      .forEach(x => x.classList.remove("active"));

    btn.classList.add("active");
    $(btn.dataset.view).classList.add("active");
  });
});

// Agregar vehículos
$("vehicleForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = $("vehicleName").value.trim();
  const type = $("vehicleType").value;

  if (!name) {
    alert("Ingresá un nombre para el vehículo.");
    return;
  }

  const exists = state.vehicles.some(
    v => v.name.toLowerCase() === name.toLowerCase()
  );

  if (exists) {
    alert("Ese vehículo ya está registrado.");
    return;
  }

  state.vehicles.push({ name, type });

  e.target.reset();
  render();

  alert("Vehículo registrado correctamente.");
});

// Agregar conductores
$("driverForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = $("driverName").value.trim();
  const role = $("driverRole").value;

  if (!name) {
    alert("Ingresá el nombre del conductor.");
    return;
  }

  state.drivers.push({ name, role });

  e.target.reset();
  render();

  alert("Conductor registrado correctamente.");
});

// Generar alertas
$("addAlert").addEventListener("click", () => {
  state.alerts.unshift("Alerta de prueba generada");

  render();
});

// Recuperación inicial
render();

// Servicio de funcionamiento web
if (
  "serviceWorker" in navigator &&
  location.protocol.startsWith("http")
) {
  navigator.serviceWorker
    .register("./sw.js")
    .catch(error => {
      console.error("Error del servicio:", error);
    });
}

