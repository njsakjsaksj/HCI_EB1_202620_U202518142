// =========================================================
// DATOS INICIALES DEL HUERTO VECINAL
// =========================================================

const plantsData = [
  {
    id: 1,
    name: "Tomate Cherry",
    scientific: "Solanum lycopersicum",
    category: "Hortalizas",
    emoji: "🍅",
    sun: "Pleno sol (6-8h)",
    water: "Moderado-Alto",
    care: {
      primavera: "Trasplantar tras las últimas heladas, entutorar tallos y abonar con compost maduro.",
      verano: "Regar temprano en la mañana cada día evitando mojar las hojas; podar chupones.",
      otono: "Cosechar últimos frutos verdes para madurar en interior y retirar plantas agotadas.",
      invierno: "Preparar semilleros protegidos en interior a finales de estación."
    }
  },
  {
    id: 2,
    name: "Romero",
    scientific: "Salvia rosmarinus",
    category: "Aromáticas",
    emoji: "🌿",
    sun: "Pleno sol",
    water: "Bajo (resistente)",
    care: {
      primavera: "Realizar esquejes de tallos tiernos y podar puntas tras la floración.",
      verano: "Riego muy espaciado; tolera bien la sequía si el sustrato drena correctamente.",
      otono: "Reducir riegos al mínimo y evitar encharcamientos por lluvias.",
      invierno: "Proteger raíces con acolchado ligero solo en zonas con heladas severas."
    }
  },
  {
    id: 3,
    name: "Fresa Silvestre",
    scientific: "Fragaria vesca",
    category: "Frutales",
    emoji: "🍓",
    sun: "Sol o semisombra",
    water: "Regular",
    care: {
      primavera: "Colocar acolchado de paja limpia para evitar que el fruto toque la tierra húmeda.",
      verano: "Mantener humedad constante sin encharcar y recolectar frutos cada 2 días.",
      otono: "Cortar estolones secundarios para fortalecer la planta madre.",
      invierno: "Limpiar hojas secas; entra en reposo vegetativo resistente al frío."
    }
  },
  {
    id: 4,
    name: "Haba Verde",
    scientific: "Vicia faba",
    category: "Leguminosas",
    emoji: "🫛",
    sun: "Sol directo",
    water: "Moderado",
    care: {
      primavera: "Despuntar el brote apical cuando aparezcan las primeras vainas para prevenir pulgón.",
      verano: "Incorporar los restos de la planta al compost para aprovechar su nitrógeno.",
      otono: "Época ideal de siembra directa en surcos con buena aireación.",
      invierno: "Aporcar tierra alrededor de la base para proteger del viento y frío."
    }
  },
  {
    id: 5,
    name: "Lechuga Romana",
    scientific: "Lactuca sativa",
    category: "Hortalizas",
    emoji: "🥬",
    sun: "Semisombra en calor",
    water: "Frecuente ligero",
    care: {
      primavera: "Siembra escalonada cada 15 días para asegurar cosecha continua.",
      verano: "Colocar malla de sombreo para evitar que espigue por exceso de temperatura.",
      otono: "Excelente crecimiento; vigilar caracoles y babosas tras las lluvias.",
      invierno: "Cultivar bajo microtúnel o campana protectora para hojas tiernas."
    }
  },
  {
    id: 6,
    name: "Albahaca",
    scientific: "Ocimum basilicum",
    category: "Aromáticas",
    emoji: "🌱",
    sun: "Sol suave / luminoso",
    water: "Frecuente",
    care: {
      primavera: "Sembrar en maceta o junto a tomates para repeler plagas de forma natural.",
      verano: "Pellizcar las flores apenas salgan para prolongar la producción de hojas.",
      otono: "Cosechar hojas antes del descenso térmico y secar o congelar en aceite.",
      invierno: "Planta anual sensible al frío; mantener únicamente en interior luminoso."
    }
  }
];

let eventsData = [
  {
    id: 1,
    title: "Jornada de Compostaje y Aireación",
    date: "2026-12-14",
    time: "10:00",
    details: "Volteo de composteras comunitarias y tamizado de humus listo. Traer guantes."
  },
  {
    id: 2,
    title: "Siembra de Invierno y Acolchado",
    date: "2026-12-19",
    time: "09:30",
    details: "Plantación de habas, ajos y colocación de paja en bancales 2 y 3."
  },
  {
    id: 3,
    title: "Taller de Control Biológico de Plagas",
    date: "2026-12-27",
    time: "11:00",
    details: "Preparación de jabón potásico e infusión de ortiga en la caseta central."
  }
];

let tasksData = [
  { id: 1, text: "Revisar filtros del sistema de riego por goteo", assignee: "María Gómez", done: true },
  { id: 2, text: "Airear compostera #1 y medir humedad", assignee: "Carlos Ruiz", done: false },
  { id: 3, text: "Retirar malas hierbas del pasillo central", assignee: "Elena Torres", done: false },
  { id: 4, text: "Cosechar acelgas para el reparto vecinal", assignee: "Javier Mendoza", done: true }
];

let userProfile = {
  name: "María Gómez",
  plot: "Bancal #04 - Aromáticas y Tomates",
  contact: "maria.gomez@vecinos.org | +34 612 345 678",
  isPublic: true
};

let membersData = [
  { id: 1, name: "María Gómez", initials: "MG", plot: "Bancal #04 - Aromáticas", contact: "maria.gomez@vecinos.org", isPublic: true, isCurrentUser: true },
  { id: 2, name: "Carlos Ruiz", initials: "CR", plot: "Bancal #02 - Hortalizas", contact: "carlos.r@vecinos.org", isPublic: true },
  { id: 3, name: "Elena Torres", initials: "ET", plot: "Bancal #07 - Frutales", contact: "elena.t@vecinos.org", isPublic: false },
  { id: 4, name: "Javier Mendoza", initials: "JM", plot: "Bancal #01 - Semilleros", contact: "javier.m@vecinos.org", isPublic: true }
];

let materialsData = [
  { id: 1, name: "Pala de punta redonda", status: "in-use", holder: "Carlos Ruiz" },
  { id: 2, name: "Carretilla metálica", status: "in-use", holder: "Elena Torres" },
  { id: 3, name: "Tijeras de podar #1", status: "free", holder: null },
  { id: 4, name: "Regadera de 10L (x2)", status: "free", holder: null },
  { id: 5, name: "Azada pequeña de mano", status: "free", holder: null }
];

let chatMessages = [
  { sender: "Carlos Ruiz", text: "¡Hola vecinos! Dejé la compostera lista esta mañana.", mine: false },
  { sender: "Elena Torres", text: "Genial, mañana llevo restos secos de poda.", mine: false }
];

// =========================================================
// ESTADO DE INTERFAZ Y NAVEGACIÓN
// =========================================================
let selectedCategory = "todas";
let selectedSeason = "primavera";
let searchQuery = "";
let currentCalDate = new Date(2026, 11, 1); // Diciembre 2026
let selectedDateFilter = null;

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderPlants();
  renderCalendar();
  renderReminders();
  renderTasks();
  renderMembers();
  renderMaterials();
  renderChat();
  setupEventListeners();
});

function initTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const sections = document.querySelectorAll(".tab-section");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      sections.forEach(s => s.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });
}

// =========================================================
// 1. GUÍA GENERAL DE PLANTAS Y CUIDADO POR TEMPORADA
// =========================================================
function renderPlants() {
  const grid = document.getElementById("plants-grid");
  const seasonLabels = {
    primavera: "🌸 Cuidado en Primavera",
    verano: "☀️ Cuidado en Verano",
    otono: "🍂 Cuidado en Otoño",
    invierno: "❄️ Cuidado en Invierno"
  };

  const filtered = plantsData.filter(plant => {
    const matchCat = selectedCategory === "todas" || plant.category === selectedCategory;
    const matchText =
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientific.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p>No se encontraron plantas con ese filtro.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(plant => `
    <article class="plant-card">
      <div>
        <div class="plant-card-top">
          <span class="plant-emoji">${plant.emoji}</span>
          <span class="plant-badge">${plant.category}</span>
        </div>
        <h3>${plant.name}</h3>
        <p class="plant-scientific">${plant.scientific}</p>
        <div class="plant-specs">
          <span>☀️ ${plant.sun}</span>
          <span>💧 ${plant.water}</span>
        </div>
      </div>
      <div class="season-care-box">
        <strong>${seasonLabels[selectedSeason]}</strong>
        <span>${plant.care[selectedSeason]}</span>
      </div>
    </article>
  `).join("");
}

// =========================================================
// 2. CALENDARIO Y RECORDATORIOS DE JORNADAS
// =========================================================
function renderCalendar() {
  const daysContainer = document.getElementById("calendar-days");
  const monthYearLabel = document.getElementById("calendar-month-year");

  const year = currentCalDate.getFullYear();
  const month = currentCalDate.getMonth();

  monthYearLabel.textContent = currentCalDate.toLocaleDateString("es-ES", {
    month: "long",
    year: "numeric"
  });

  const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7; // Lunes = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = "";
  for (let i = 0; i < firstDayIndex; i++) {
    html += `<div class="day-cell empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const hasEvent = eventsData.some(ev => ev.date === dateStr);
    const isSelected = selectedDateFilter === dateStr;

    html += `
      <div class="day-cell ${hasEvent ? "has-event" : ""} ${isSelected ? "selected" : ""}" data-date="${dateStr}">
        ${day}
      </div>
    `;
  }

  daysContainer.innerHTML = html;

  document.querySelectorAll(".day-cell:not(.empty)").forEach(cell => {
    cell.addEventListener("click", () => {
      const clickedDate = cell.dataset.date;
      selectedDateFilter = selectedDateFilter === clickedDate ? null : clickedDate;
      renderCalendar();
      renderReminders();
    });
  });
}

function renderReminders() {
  const list = document.getElementById("reminders-list");
  const filterLabel = document.getElementById("reminder-filter-label");

  const sortedEvents = [...eventsData].sort((a, b) => a.date.localeCompare(b.date));
  const visibleEvents = selectedDateFilter
    ? sortedEvents.filter(ev => ev.date === selectedDateFilter)
    : sortedEvents;

  filterLabel.textContent = selectedDateFilter
    ? `Fecha filtrada: ${selectedDateFilter}`
    : `Mostrando todas (${visibleEvents.length})`;

  if (visibleEvents.length === 0) {
    list.innerHTML = `<p>No hay jornadas programadas para esta fecha.</p>`;
    return;
  }

  list.innerHTML = visibleEvents.map(ev => `
    <div class="reminder-item">
      <div class="reminder-meta">
        <span>📅 ${ev.date}</span>
        <span>⏰ ${ev.time} hrs</span>
      </div>
      <h4>${ev.title}</h4>
      <p>${ev.details}</p>
    </div>
  `).join("");
}

// =========================================================
// 3. CHECKLIST SEMANAL, MIEMBROS Y MATERIALES
// =========================================================
function renderTasks() {
  const list = document.getElementById("weekly-checklist");
  const progressText = document.getElementById("task-progress-text");
  const progressFill = document.getElementById("task-progress-fill");

  const doneCount = tasksData.filter(t => t.done).length;
  const totalCount = tasksData.length;
  const percent = totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);

  progressText.textContent = `${doneCount}/${totalCount} completadas (${percent}%)`;
  progressFill.style.width = `${percent}%`;

  list.innerHTML = tasksData.map(task => `
    <li class="${task.done ? "completed" : ""}">
      <div class="task-left">
        <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${task.id})">
        <span class="task-text">${task.text}</span>
      </div>
      <span class="task-assignee">${task.assignee}</span>
    </li>
  `).join("");
}

window.toggleTask = function(id) {
  const task = tasksData.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    renderTasks();
  }
};

function renderMembers() {
  const grid = document.getElementById("members-grid");

  // Sincronizar usuario actual con lista de miembros
  const currentMember = membersData.find(m => m.isCurrentUser);
  if (currentMember) {
    currentMember.name = userProfile.name;
    currentMember.plot = userProfile.plot;
    currentMember.contact = userProfile.contact;
    currentMember.isPublic = userProfile.isPublic;
    currentMember.initials = userProfile.name
      .split(" ")
      .map(n => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  }

  grid.innerHTML = membersData.map(member => `
    <div class="member-card">
      <div class="member-avatar">${member.initials}</div>
      <div class="member-info">
        <h4>${member.name} ${member.isCurrentUser ? "(Tú)" : ""}</h4>
        ${
          member.isPublic
            ? `<p>🌱 ${member.plot}</p><p>📞 ${member.contact}</p>`
            : `<span class="private-tag">🔒 Datos ocultos por privacidad</span>`
        }
      </div>
    </div>
  `).join("");
}

function renderMaterials() {
  const inUseList = document.getElementById("materials-in-use");
  const freeList = document.getElementById("materials-free");

  const inUseItems = materialsData.filter(m => m.status === "in-use");
  const freeItems = materialsData.filter(m => m.status === "free");

  inUseList.innerHTML = inUseItems.length
    ? inUseItems.map(item => `
        <li class="material-item">
          <div>
            <strong>${item.name}</strong>
            <small>En uso por: ${item.holder}</small>
          </div>
          <button class="btn-small btn-return" onclick="toggleMaterial(${item.id})">Devolver</button>
        </li>
      `).join("")
    : `<li class="material-item"><span>No hay herramientas en uso actualmente.</span></li>`;

  freeList.innerHTML = freeItems.length
    ? freeItems.map(item => `
        <li class="material-item">
          <div>
            <strong>${item.name}</strong>
            <small>Disponible en caseta</small>
          </div>
          <button class="btn-small btn-borrow" onclick="toggleMaterial(${item.id})">Tomar</button>
        </li>
      `).join("")
    : `<li class="material-item"><span>Todas las herramientas están prestadas.</span></li>`;
}

window.toggleMaterial = function(id) {
  const item = materialsData.find(m => m.id === id);
  if (!item) return;

  if (item.status === "free") {
    item.status = "in-use";
    item.holder = userProfile.name;
  } else {
    item.status = "free";
    item.holder = null;
  }
  renderMaterials();
};

// =========================================================
// 4. CHAT VECINAL FLOTANTE
// =========================================================
function renderChat() {
  const box = document.getElementById("chat-messages");
  box.innerHTML = chatMessages.map(m => `
    <div class="msg ${m.mine ? "mine" : "other"}">
      <strong>${m.sender}</strong>
      <span>${m.text}</span>
    </div>
  `).join("");
  box.scrollTop = box.scrollHeight;
}

// =========================================================
// EVENT LISTENERS (FILTROS, FORMULARIOS, PERFIL Y CHAT)
// =========================================================
function setupEventListeners() {
  // Filtros de plantas
  document.getElementById("season-select").addEventListener("change", e => {
    selectedSeason = e.target.value;
    renderPlants();
  });

  document.getElementById("plant-search").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderPlants();
  });

  document.querySelectorAll("#category-filters .pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#category-filters .pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      selectedCategory = pill.dataset.cat;
      renderPlants();
    });
  });

  // Navegación del calendario y creación de jornadas
  document.getElementById("prev-month").addEventListener("click", () => {
    currentCalDate.setMonth(currentCalDate.getMonth() - 1);
    renderCalendar();
  });

  document.getElementById("next-month").addEventListener("click", () => {
    currentCalDate.setMonth(currentCalDate.getMonth() + 1);
    renderCalendar();
  });

  document.getElementById("btn-show-all-events").addEventListener("click", () => {
    selectedDateFilter = null;
    renderCalendar();
    renderReminders();
  });

  document.getElementById("event-form").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("ev-title").value.trim();
    const date = document.getElementById("ev-date").value;
    const time = document.getElementById("ev-time").value;
    const details = document.getElementById("ev-details").value.trim();

    eventsData.push({ id: Date.now(), title, date, time, details });
    e.target.reset();
    renderCalendar();
    renderReminders();
  });

  // Añadir nueva tarea semanal
  document.getElementById("task-form").addEventListener("submit", e => {
    e.preventDefault();
    const text = document.getElementById("new-task-input").value.trim();
    const assignee = document.getElementById("new-task-assignee").value;
    if (!text) return;

    tasksData.push({ id: Date.now(), text, assignee, done: false });
    e.target.reset();
    renderTasks();
  });

  // Modal de Perfil y privacidad
  const modal = document.getElementById("profile-modal");
  document.getElementById("btn-open-profile").addEventListener("click", () => {
    document.getElementById("prof-name").value = userProfile.name;
    document.getElementById("prof-plot").value = userProfile.plot;
    document.getElementById("prof-contact").value = userProfile.contact;
    document.getElementById("prof-public-toggle").checked = userProfile.isPublic;
    modal.classList.remove("hidden");
  });

  document.getElementById("btn-close-profile").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  document.getElementById("btn-save-profile").addEventListener("click", () => {
    userProfile.name = document.getElementById("prof-name").value.trim() || "María Gómez";
    userProfile.plot = document.getElementById("prof-plot").value.trim();
    userProfile.contact = document.getElementById("prof-contact").value.trim();
    userProfile.isPublic = document.getElementById("prof-public-toggle").checked;

    document.getElementById("header-user-name").textContent = userProfile.name;
    renderMembers();
    modal.classList.add("hidden");
  });

  // Chat flotante
  const chatWindow = document.getElementById("chat-window");
  document.getElementById("btn-toggle-chat").addEventListener("click", () => {
    chatWindow.classList.toggle("hidden");
  });

  document.getElementById("btn-close-chat").addEventListener("click", () => {
    chatWindow.classList.add("hidden");
  });

  document.getElementById("chat-form").addEventListener("submit", e => {
    e.preventDefault();
    const input = document.getElementById("chat-input");
    const text = input.value.trim();
    if (!text) return;

    chatMessages.push({ sender: userProfile.name, text, mine: true });
    input.value = "";
    renderChat();

    // Respuesta simulada de un vecino
    setTimeout(() => {
      chatMessages.push({
        sender: "Javier Mendoza",
        text: "¡Recibido! Nos vemos en el huerto 👍",
        mine: false
      });
      renderChat();
    }, 900);
  });
}