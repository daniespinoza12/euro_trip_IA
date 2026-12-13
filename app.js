// Lógica principal de Europa en Familia 2026
(function () {
  "use strict";

  const STORAGE_KEY = "europa_familia_2026_state_v2";

  const state = loadState();
  let activeView = "itinerario";
  let selectedCity = "all";
  let selectedCategory = "all";
  let checklistFilter = "all";
  let ticketTab = "bought"; // bought | pending | all
  let mapCityId = "barcelona";
  let mapDayDate = "2026-12-15"; // Primer día completo de Barcelona por defecto
  let mapPlanKey = "classic"; // classic | relaxed | explorer
  let showMetros = true;
  let leafletMap = null;
  let markersLayer = null;
  let routeLayer = null;
  let markersByKey = {};

  // Pequeñas ilustraciones SVG para destacar las atracciones más importantes en el mapa
  const LANDMARK_SVGS = {
    sagrada: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M12 34V16l2-9 2 9v18M24 34V16l2-9 2 9v18M17 34V12l3-8 3 8v22" fill="#D99B52" stroke="#5A3718" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 34h20M19 4v3M20 5h-2" stroke="#5A3718" stroke-width="1.6" stroke-linecap="round"/><rect x="18" y="25" width="4" height="9" rx="2" fill="#5A3718"/></svg>`,
    parkguell: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M6 27c4-7 10-7 14-2s10 5 14-3" fill="none" stroke="#2E9E8F" stroke-width="4" stroke-linecap="round"/><circle cx="11" cy="23" r="2.2" fill="#E8A838"/><circle cx="19" cy="25" r="2.2" fill="#D95D39"/><circle cx="27" cy="26" r="2.2" fill="#3B82C4"/><path d="M8 32h24" stroke="#5A3718" stroke-width="2" stroke-linecap="round"/><path d="M14 14l6-6 6 6" fill="#E8A838" stroke="#5A3718" stroke-width="1.5"/></svg>`,
    batllo: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M9 15c4-5 18-5 22 0v18H9V15z" fill="#7FB8D6" stroke="#234E7D" stroke-width="1.5"/><path d="M9 15c5-4 17-4 22 0" fill="#D95D39"/><circle cx="15" cy="21" r="2.3" fill="#FFFDF8" stroke="#234E7D" stroke-width="1.2"/><circle cx="25" cy="21" r="2.3" fill="#FFFDF8" stroke="#234E7D" stroke-width="1.2"/><path d="M14 33v-6a6 6 0 0112 0v6" fill="#F4D8A8" stroke="#234E7D" stroke-width="1.4"/></svg>`,
    estadio: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><ellipse cx="20" cy="23" rx="14" ry="9" fill="#2E7D52" stroke="#1E2A3A" stroke-width="1.6"/><ellipse cx="20" cy="22" rx="9" ry="5" fill="#46A86E" stroke="#FFF" stroke-width="1.2"/><circle cx="20" cy="11" r="4.5" fill="#FFF" stroke="#1E2A3A" stroke-width="1.4"/><path d="M18 10l2-1.5L22 10l-.8 2.5h-2.4z" fill="#1E2A3A"/></svg>`,
    eiffel: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M20 4l2.5 14L29 34h-5l-4-6-4 6h-5l6.5-16L20 4z" fill="#B87E3B" stroke="#4D3316" stroke-width="1.5" stroke-linejoin="round"/><path d="M15 21h10M13 27h14" stroke="#4D3316" stroke-width="1.6" stroke-linecap="round"/><path d="M16 34a4 4 0 018 0" fill="#FFFDF8"/></svg>`,
    arco: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="8" y="10" width="24" height="23" rx="1.5" fill="#E8D8BE" stroke="#5A4632" stroke-width="1.6"/><path d="M7 10h26M8 15h24" stroke="#5A4632" stroke-width="1.5"/><path d="M15 33V22a5 5 0 0110 0v11" fill="#FFFDF8" stroke="#5A4632" stroke-width="1.5"/></svg>`,
    notredame: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="9" y="8" width="7" height="25" fill="#D8CEBE" stroke="#4A453F" stroke-width="1.5"/><rect x="24" y="8" width="7" height="25" fill="#D8CEBE" stroke="#4A453F" stroke-width="1.5"/><rect x="16" y="16" width="8" height="17" fill="#E6DFD2" stroke="#4A453F" stroke-width="1.5"/><circle cx="20" cy="21" r="2.8" fill="#B84A39" stroke="#4A453F" stroke-width="1.2"/><path d="M18 33v-5a2 2 0 014 0v5" fill="#4A453F"/></svg>`,
    sacrecoeur: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M15 21c0-6 10-6 10 0v12H15V21z" fill="#FFFFFF" stroke="#3E5066" stroke-width="1.5"/><path d="M10 24c0-4 6-4 6 0v9h-6v-9zM24 24c0-4 6-4 6 0v9h-6v-9z" fill="#F2F6FA" stroke="#3E5066" stroke-width="1.4"/><path d="M20 9v6M18 11h4" stroke="#C28B2E" stroke-width="1.6" stroke-linecap="round"/><path d="M8 33h24" stroke="#3E5066" stroke-width="1.6"/></svg>`,
    versalles: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M8 22l4-8 4 5 4-7 4 7 4-5 4 8v9H8v-9z" fill="#E8B948" stroke="#6E4E12" stroke-width="1.5" stroke-linejoin="round"/><rect x="8" y="29" width="24" height="4" rx="1" fill="#C28B2E" stroke="#6E4E12" stroke-width="1.4"/></svg>`,
    louvre: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><polygon points="20,9 34,32 6,32" fill="#89C2E8" stroke="#1E466E" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 9v23M13 21h14M10 26h20M16 15l8 17M24 15l-8 17" stroke="#FFFFFF" stroke-width="1.1" opacity="0.85"/></svg>`,
    sanmarcos: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M14 21c0-5 12-5 12 0v12H14V21z" fill="#E8B948" stroke="#5C4012" stroke-width="1.5"/><path d="M8 24c0-4 6-4 6 0v9H8v-9zM26 24c0-4 6-4 6 0v9h-6v-9z" fill="#F2D794" stroke="#5C4012" stroke-width="1.4"/><path d="M20 11v5M18 13h4" stroke="#5C4012" stroke-width="1.5"/><path d="M17 33v-5a3 3 0 016 0v5" fill="#5C4012"/></svg>`,
    rialto: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M5 27c5-10 25-10 30 0v4H5v-4z" fill="#E6DFD2" stroke="#4A453F" stroke-width="1.5"/><path d="M11 31c2-6 16-6 18 0" fill="#4BA3C7" stroke="#1F5B78" stroke-width="1.4"/><path d="M16 19l4-5 4 5" fill="#D99B52" stroke="#4A453F" stroke-width="1.4"/><path d="M5 33c4 2 8-2 12 0s8-2 12 0 6-1 6-1" fill="none" stroke="#2D7DA1" stroke-width="2" stroke-linecap="round"/></svg>`,
    burano: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="6" y="16" width="9" height="15" fill="#E05A47" stroke="#333" stroke-width="1.3"/><rect x="15" y="13" width="10" height="18" fill="#F2C14E" stroke="#333" stroke-width="1.3"/><rect x="25" y="17" width="9" height="14" fill="#3B82C4" stroke="#333" stroke-width="1.3"/><path d="M5 33h30" stroke="#2D7DA1" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    panteon: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M11 16c1-6 17-6 18 0" fill="#D99B52" stroke="#5A3718" stroke-width="1.5"/><polygon points="7,19 20,11 33,19" fill="#E8D8BE" stroke="#5A3718" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 19v13M16 19v13M24 19v13M29 19v13M7 32h26" stroke="#5A3718" stroke-width="2" stroke-linecap="round"/></svg>`,
    trevi: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="8" y="10" width="24" height="14" fill="#EDE6DA" stroke="#4A453F" stroke-width="1.4"/><path d="M16 24v-7a4 4 0 018 0v7" fill="#C9C0B1" stroke="#4A453F" stroke-width="1.3"/><path d="M6 25h28v6a4 4 0 01-4 4H10a4 4 0 01-4-4v-6z" fill="#52B2D8" stroke="#1F5B78" stroke-width="1.5"/><path d="M12 29h16" stroke="#FFF" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    vaticano: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M11 22c0-8 18-8 18 0v11H11V22z" fill="#EDE6DA" stroke="#5C4012" stroke-width="1.5"/><path d="M20 7v6M18 9h4" stroke="#C28B2E" stroke-width="1.7" stroke-linecap="round"/><path d="M11 24h18M15 24v9M20 24v9M25 24v9" stroke="#5C4012" stroke-width="1.4"/></svg>`,
    coliseo: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M7 15h17l4 4h5v14H7V15z" fill="#D9A76A" stroke="#5A3718" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 23h26" stroke="#5A3718" stroke-width="1.4"/><path d="M11 33v-5a2 2 0 014 0v5M18 33v-5a2 2 0 014 0v5M25 33v-5a2 2 0 014 0v5" fill="#5A3718"/><circle cx="13" cy="19" r="1.4" fill="#5A3718"/><circle cx="20" cy="19" r="1.4" fill="#5A3718"/></svg>`,
    sol: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><polygon points="20,6 28,22 25,22 31,32 9,32 15,22 12,22" fill="#2E7D52" stroke="#1B4D32" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="7" r="2.5" fill="#F2C14E"/><circle cx="17" cy="18" r="1.5" fill="#E05A47"/><circle cx="23" cy="25" r="1.5" fill="#F2C14E"/><circle cx="16" cy="27" r="1.5" fill="#FFF"/></svg>`,
    palacio: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="7" y="15" width="26" height="17" fill="#F2ECE1" stroke="#4A453F" stroke-width="1.5"/><path d="M16 15l4-6 4 6" fill="#C28B2E" stroke="#5C4012" stroke-width="1.4"/><path d="M11 20h3v4h-3zM18.5 20h3v4h-3zM26 20h3v4h-3zM17 32v-5a3 3 0 016 0v5" fill="#4A453F"/></svg>`,
    debod: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><circle cx="29" cy="12" r="5" fill="#F2A541"/><path d="M10 16h12v15H10z" fill="#E0C394" stroke="#6E4E12" stroke-width="1.5"/><path d="M14 31v-9h4v9" fill="#6E4E12"/><path d="M6 33h28" stroke="#2D7DA1" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    prado: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect x="8" y="9" width="24" height="22" rx="2" fill="#C28B2E" stroke="#5C4012" stroke-width="1.6"/><rect x="12" y="13" width="16" height="14" fill="#FFFDF8"/><circle cx="17" cy="18" r="2.2" fill="#E05A47"/><path d="M12 27l5-5 4 3 3-4 4 6z" fill="#2E6B57"/></svg>`,
    retiro: `<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><path d="M10 27c0-9 20-9 20 0v5H10v-5z" fill="#CBE7F5" stroke="#234E7D" stroke-width="1.5"/><path d="M20 18v14M14 21v11M26 21v11" stroke="#234E7D" stroke-width="1.2"/><circle cx="9" cy="21" r="4" fill="#2E7D52"/><circle cx="31" cy="21" r="4" fill="#2E7D52"/></svg>`
  };

  function buildDefaultTicketsState() {
    const bought = {};
    const times = {};
    if (typeof TRIP_DATA !== "undefined" && Array.isArray(TRIP_DATA.tickets)) {
      TRIP_DATA.tickets.forEach((t) => {
        if (t.defaultBought) bought[t.id] = true;
        if (t.confirmedTime) times[t.id] = t.confirmedTime;
      });
    }
    return { bought, times };
  }

  function loadState() {
    const defaults = buildDefaultTicketsState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          fontLevel: parsed.fontLevel || 0, // 0 = normal, 1 = large, 2 = xlarge
          favorites: parsed.favorites || {},
          visited: parsed.visited || {},
          boughtTickets: { ...defaults.bought, ...(parsed.boughtTickets || {}) },
          ticketTimes: { ...defaults.times, ...(parsed.ticketTimes || {}) },
          checkedItems: parsed.checkedItems || {},
          customChecklist: Array.isArray(parsed.customChecklist) ? parsed.customChecklist : [],
          dayRouteOrder: parsed.dayRouteOrder || {},
          omittedSpots: parsed.omittedSpots || {}
        };
      }
    } catch (e) {
      // Ignorar si localStorage no está disponible
    }
    return {
      fontLevel: 0,
      favorites: {},
      visited: {},
      boughtTickets: defaults.bought,
      ticketTimes: defaults.times,
      checkedItems: {},
      customChecklist: [],
      dayRouteOrder: {},
      omittedSpots: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignorar errores de almacenamiento
    }
  }

  function mapsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  // ---------- Tamaño de letra accesible ----------
  function applyFontLevel() {
    const html = document.documentElement;
    html.classList.remove("font-large", "font-xlarge");
    if (state.fontLevel === 1) html.classList.add("font-large");
    if (state.fontLevel === 2) html.classList.add("font-xlarge");
  }

  function setupFontControls() {
    applyFontLevel();
    document.getElementById("btn-font-up").addEventListener("click", () => {
      if (state.fontLevel < 2) {
        state.fontLevel++;
        applyFontLevel();
        saveState();
        showToast(state.fontLevel === 1 ? "Letra grande activada" : "Letra extra grande activada");
      } else {
        showToast("Ya estás en el tamaño máximo de letra");
      }
    });

    document.getElementById("btn-font-down").addEventListener("click", () => {
      if (state.fontLevel > 0) {
        state.fontLevel--;
        applyFontLevel();
        saveState();
        showToast(state.fontLevel === 0 ? "Letra normal activada" : "Letra grande activada");
      } else {
        showToast("Ya estás en el tamaño estándar");
      }
    });
  }

  // ---------- Navegación inferior ----------
  function switchView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === "view-" + viewName);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "mapa") {
      setTimeout(() => {
        initOrUpdateMap();
      }, 80);
    }
  }

  function setupNavigation() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
  }

  // ---------- Filtros de Itinerario ----------
  function renderCityFilters() {
    const row = document.getElementById("city-filter-row");
    const buttons = [
      `<button type="button" class="chip ${selectedCity === "all" ? "active" : ""}" data-city="all">🌍 Todo el viaje</button>`
    ];
    TRIP_DATA.cities.forEach((c) => {
      buttons.push(
        `<button type="button" class="chip ${selectedCity === c.id ? "active" : ""}" data-city="${c.id}">${c.flag} ${c.shortLabel}</button>`
      );
    });
    row.innerHTML = buttons.join("");

    row.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCity = btn.dataset.city;
        renderCityFilters();
        renderDays();
      });
    });
  }

  function setupCategoryFilters() {
    const row = document.getElementById("category-filter-row");
    row.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCategory = btn.dataset.cat;
        row.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
        renderDays();
      });
    });
  }

  function getHotelById(id) {
    return TRIP_DATA.hotels.find((h) => h.id === id) || null;
  }

  function getBoughtTicketInfoForSpot(spotId) {
    const ticket = TRIP_DATA.tickets.find(
      (t) => Array.isArray(t.spotIds) && t.spotIds.includes(spotId) && state.boughtTickets[t.id]
    );
    if (!ticket) return null;
    return {
      ticket,
      time: (state.ticketTimes && state.ticketTimes[ticket.id]) || ""
    };
  }

  function categoryEmoji(cat) {
    const map = {
      cultura: "🏛️",
      gastro: "🍷",
      paseo: "📸",
      navidad: "🎄",
      deporte: "⚽"
    };
    return map[cat] || "📍";
  }

  function spotMatchesCategory(spot) {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "excel") return Boolean(spot.fromExcel);
    if (selectedCategory === "fav") return Boolean(state.favorites[spot.id]);
    return spot.category === selectedCategory;
  }

  // ---------- Renderizado de Días ----------
  function renderDays() {
    const container = document.getElementById("days-container");
    let days = TRIP_DATA.days;

    if (selectedCity !== "all") {
      days = days.filter((d) => d.cityId === selectedCity);
    }

    const htmlParts = [];

    days.forEach((day) => {
      const filteredSpots = day.spots.filter(spotMatchesCategory);

      // Si hay filtro de categoría específico (no "all"), ocultar días sin coincidencias
      if (selectedCategory !== "all") {
        const hasExcelMatch =
          selectedCategory === "excel" &&
          (filteredSpots.length > 0 || (day.transport && day.transport.fromExcel));
        if (!hasExcelMatch && filteredSpots.length === 0) {
          return;
        }
      }

      const hotel = day.hotelId ? getHotelById(day.hotelId) : null;

      let transportHtml = "";
      if (day.transport) {
        const icon =
          day.transport.type === "avion"
            ? "✈️"
            : day.transport.type === "tren"
            ? "🚆"
            : "🛬";
        transportHtml = `
          <div class="transport-box">
            <div class="transport-head">
              <span class="transport-title">${icon} ${day.transport.label}</span>
              ${day.transport.fromExcel ? '<span class="excel-pill">📋 Del Excel</span>' : ""}
            </div>
            <div class="transport-grid">
              <div class="transport-point">
                <span>Salida</span>
                <strong>${day.transport.departure}</strong>
                <span>${day.transport.from}</span>
              </div>
              <div class="transport-point">
                <span>Llegada</span>
                <strong>${day.transport.arrival}</strong>
                <span>${day.transport.to}</span>
              </div>
            </div>
            <div class="transport-duration">⏱️ Duración / Nota: ${day.transport.duration}</div>
          </div>
        `;
      }

      let hotelBarHtml = "";
      if (hotel) {
        hotelBarHtml = `
          <div class="day-hotel-bar">
            <div class="day-hotel-info">
              <strong>🏨 ${hotel.name}</strong>
              <span>${hotel.neighborhood}</span>
            </div>
            <button type="button" class="btn-mini-link" data-jump-hotel="${hotel.id}">Ver hotel</button>
          </div>
        `;
      }

      let excelHtml = "";
      if (day.excelPlans && day.excelPlans.length > 0) {
        excelHtml = `
          <div class="excel-summary">
            <div class="excel-summary-title">📋 Anotado en nuestro Excel</div>
            <ul>
              ${day.excelPlans.map((p) => `<li>${p}</li>`).join("")}
            </ul>
          </div>
        `;
      }

      let spotsHtml = "";
      if (filteredSpots.length > 0) {
        spotsHtml = `
          <div class="spots-heading">Panoramas e imperdibles del día (${filteredSpots.length})</div>
          <div class="spots-list">
            ${filteredSpots
              .map((spot) => {
                const isFav = Boolean(state.favorites[spot.id]);
                const isVisited = Boolean(state.visited[spot.id]);
                const boughtInfo = getBoughtTicketInfoForSpot(spot.id);
                return `
                  <article class="spot-card ${isVisited ? "is-visited" : ""}">
                    <div class="spot-badges">
                      ${boughtInfo ? `<span class="bought-pill">🎟️ Entrada comprada${boughtInfo.time ? " · " + escapeHtml(boughtInfo.time) : ""}</span>` : ""}
                      ${spot.fromExcel ? '<span class="excel-pill">📋 Del Excel</span>' : ""}
                      <span class="cat-badge">${categoryEmoji(spot.category)} ${spot.categoryLabel}</span>
                      <span class="walk-badge">🚶 ${spot.walkFromHotel}</span>
                    </div>
                    <h4 class="spot-name">${spot.name}</h4>
                    ${spot.metro ? `<div class="metro-badge"><span class="metro-badge-icon">🚇</span><span>${spot.metro}</span></div>` : ""}
                    <p class="spot-desc">${spot.description}</p>
                    <div class="spot-actions">
                      <a class="btn-action btn-maps" href="${mapsUrl(spot.mapsQuery)}" target="_blank" rel="noopener">
                        📍 Cómo llegar
                      </a>
                      <button type="button" class="btn-action btn-fav ${isFav ? "active" : ""}" data-fav-id="${spot.id}">
                        ${isFav ? "⭐ Favorito" : "☆ Me interesa"}
                      </button>
                      <button type="button" class="btn-action btn-visit ${isVisited ? "active" : ""}" data-visit-id="${spot.id}">
                        ${isVisited ? "✓ Visitado" : "○ Marcar"}
                      </button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;
      }

      const flexTipHtml = day.flexTip
        ? `<div class="flex-tip"><strong>🌿 Ritmo libre y consejo del día</strong>${day.flexTip}</div>`
        : "";

      htmlParts.push(`
        <section class="day-card">
          <div class="day-header">
            <div class="day-top-row">
              <span class="day-date-badge">Día ${day.dayNumber} · ${day.dateLabel}</span>
              <span class="day-pace">${day.pace}</span>
            </div>
            <div class="day-city-label">${day.cityName}</div>
            <h3 class="day-title">${day.title}</h3>
            <p class="day-summary">${day.summary}</p>
          </div>
          <div class="day-body">
            ${transportHtml}
            ${hotelBarHtml}
            ${excelHtml}
            ${spotsHtml}
            ${flexTipHtml}
          </div>
        </section>
      `);
    });

    if (htmlParts.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>No hay panoramas con ese filtro.</strong></p>
          <p style="margin-top:6px;">Prueba eligiendo "Todos" o marcando algunos lugares con ⭐ Me interesa.</p>
        </div>
      `;
    } else {
      container.innerHTML = htmlParts.join("");
    }

    // Conectar botones de favoritos, visitados y salto a hotel
    container.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.favId;
        state.favorites[id] = !state.favorites[id];
        saveState();
        showToast(state.favorites[id] ? "Guardado en tus favoritos ⭐" : "Quitado de favoritos");
        renderDays();
      });
    });

    container.querySelectorAll("[data-visit-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.visitId;
        state.visited[id] = !state.visited[id];
        saveState();
        showToast(state.visited[id] ? "¡Marcado como visitado! ✓" : "Desmarcado");
        renderDays();
      });
    });

    container.querySelectorAll("[data-jump-hotel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hotelId = btn.dataset.jumpHotel;
        switchView("hoteles");
        setTimeout(() => {
          const el = document.getElementById("hotel-card-" + hotelId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
      });
    });
  }

  // ---------- Vista Hoteles ----------
  function renderHotels() {
    const container = document.getElementById("hotels-container");
    container.innerHTML = TRIP_DATA.hotels
      .map(
        (h, index) => `
        <article class="hotel-card" id="hotel-card-${h.id}">
          <span class="hotel-order">Estancia ${index + 1} · ${h.cityName}</span>
          <h3 class="hotel-name">${h.name}</h3>
          <div class="hotel-dates">📅 ${h.dates}</div>
          <p class="hotel-address">📍 ${h.address}</p>
          ${
            h.pendingPayment
              ? `<div class="hotel-payment-alert">💶 <strong>Pago pendiente al llegar:</strong> ${h.pendingPayment}</div>`
              : ""
          }
          <p class="hotel-why">${h.whyGreat}</p>
          ${
            h.nearestMetro
              ? `
            <div class="hotel-metro-box">
              <div class="hotel-metro-head">
                <span class="hotel-metro-badge" aria-hidden="true">${h.cityId === "venecia" ? "⛴" : "M"}</span>
                <div>
                  <strong>Transporte más cercano</strong>
                  <span>${h.nearestMetro.name} · ${h.nearestMetro.walk}</span>
                </div>
              </div>
              <a class="btn-mini-link" href="${mapsUrl(h.nearestMetro.mapsQuery)}" target="_blank" rel="noopener">📍 Ver estación en Maps</a>
            </div>
          `
              : ""
          }
          <div class="hotel-nearby">
            <strong>Qué queda cerca caminando:</strong>
            <ul>
              ${h.nearbyHighlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="hotel-tip">💡 <strong>Dato práctico:</strong> ${h.tip}</div>
          <div class="hotel-buttons">
            <a class="btn-primary-full" href="${mapsUrl(h.mapsQuery)}" target="_blank" rel="noopener">
              📍 Google Maps
            </a>
            <a class="btn-secondary-full" href="${h.bookingUrl}" target="_blank" rel="noopener">
              🔗 Ver en Booking
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // ---------- Vista Mapa y Recorrido por Día ----------
  function getDaysForCity(cityId) {
    return TRIP_DATA.days.filter((d) => d.cityId === cityId && d.spots && d.spots.length > 0);
  }

  function getDefaultDayForCity(cityId) {
    const cityDays = getDaysForCity(cityId);
    if (cityDays.length === 0) return "all";
    // Preferir el primer día con 2+ actividades para que el recorrido se vea de inmediato
    const fullDay = cityDays.find((d) => d.spots.length >= 2);
    return fullDay ? fullDay.date : cityDays[0].date;
  }

  // Planes alternativos curados por ciudad (sincronizados con el último Excel)
  const CITY_ALT_PLANS = {
    "madrid-1": {
      relaxed: {
        label: "🌿 Plan 2: Suave",
        subtitle: "Retiro + cena Barrio Letras",
        title: "Paseo suave anti jet-lag cerca del hotel",
        spotIds: ["mad1-prado-walk", "mad1-letras"]
      },
      explorer: {
        label: "🎄 Plan 3: Full Luces",
        subtitle: "Retiro, Sol, Plaza Mayor y tapas",
        title: "Circuito completo de 18h por el Madrid navideño",
        spotIds: ["mad1-prado-walk", "mad1-sol-mayor", "mad1-letras"]
      }
    },
    "barcelona": {
      relaxed: {
        label: "🌿 Plan 2: Modernista",
        subtitle: "Sagrada, Sant Pau y Paseo Gracia",
        title: "Eixample plano sin cuestas + El Nacional",
        spotIds: ["bcn-sagrada", "bcn-santpau", "bcn-paseo-gracia", "bcn-ciutat-comtal"]
      },
      explorer: {
        label: "🧭 Plan 3: Mar y Gótico",
        subtitle: "Gótico, Born, Boquería y playa",
        title: "Barrios históricos, mercado y brisa marina",
        spotIds: ["bcn-fira-santa-llucia", "bcn-born", "bcn-boqueria", "bcn-barceloneta"]
      }
    },
    "paris": {
      relaxed: {
        label: "🌿 Plan 2: Suave",
        subtitle: "Inválidos, Eiffel, Sena y Rue Cler",
        title: "París clásico a paso lento cerca del hotel",
        spotIds: ["par-invalides-ext", "par-eiffel", "par-sena", "par-ruecler"]
      },
      explorer: {
        label: "🎄 Plan 3: Navidad",
        subtitle: "Tullerías, Galeries y Campos Elíseos",
        title: "Ruta navideña: mercados, cúpula y luces",
        spotIds: ["par-tullerias", "par-galeries", "par-campos", "par-arco"]
      }
    },
    "venecia": {
      relaxed: {
        label: "🌿 Plan 2: A pie",
        subtitle: "San Marcos, Florian, Acqua Alta",
        title: "Venecia sin apuro a pasos de Ca' Brighella",
        spotIds: ["ven-sanmarcos-noche", "ven-florian", "ven-acqua-alta", "ven-rialto", "ven-cicchetti"]
      },
      explorer: {
        label: "⛴️ Plan 3: Murano + Agua",
        subtitle: "Murano, Cannaregio, Fondaco y Góndola",
        title: "Cristal soplado, canales tranquilos y góndola",
        spotIds: ["ven-murano", "ven-cannaregio", "ven-fondaco", "ven-dorsoduro"]
      }
    },
    "roma": {
      relaxed: {
        label: "🌿 Plan 2: Plazas",
        subtitle: "100% plano junto al Panteón",
        title: "Panteón, Navona, Fontana di Trevi y Plaza España",
        spotIds: ["rom-panteon", "rom-navona", "rom-trevi", "rom-espana"]
      },
      explorer: {
        label: "🏛️ Plan 3: Historia",
        subtitle: "Coliseo, Monti, Venezia y Trastevere",
        title: "Roma Imperial y cierre bohemio en Trastevere",
        spotIds: ["rom-coliseo", "rom-monti", "rom-venezia", "rom-trastevere"]
      }
    },
    "madrid-2": {
      relaxed: {
        label: "🎄 Plan 2: Navideño",
        subtitle: "San Miguel, Sol, San Ginés y Gran Vía",
        title: "Luces de Navidad, tapas y chocolate caliente",
        spotIds: ["mad2-sanmiguel", "mad2-plazamayor", "mad2-sangines", "mad2-granvia"]
      },
      explorer: {
        label: "💃 Plan 3: Arte y Flamenco",
        subtitle: "Prado, Retiro, Palacio y Tablao",
        title: "Grandes clásicos madrileños y noche flamenca",
        spotIds: ["mad2-prado", "mad2-retiro", "mad2-palacio", "mad2-flamenco"]
      }
    }
  };

  function getAllSpotsIndexForCity(cityId) {
    const map = {};
    TRIP_DATA.days
      .filter((d) => d.cityId === cityId)
      .forEach((d) => {
        (d.spots || []).forEach((s) => {
          if (!map[s.id] && typeof s.lat === "number" && typeof s.lng === "number") {
            map[s.id] = { ...s, dayLabel: d.dateLabel };
          }
        });
      });
    return map;
  }

  function getPlansForDay(cityId, day) {
    if (!day) return [];
    const spotIndex = getAllSpotsIndexForCity(cityId);
    const classicSpots = (day.spots || []).filter((s) => typeof s.lat === "number" && typeof s.lng === "number");
    const plans = [
      {
        key: "classic",
        label: "📋 Plan 1: Clásico",
        subtitle: "Propuesto del día / Excel",
        title: day.title,
        spots: classicSpots
      }
    ];

    const cityAlts = CITY_ALT_PLANS[cityId];
    if (cityAlts) {
      ["relaxed", "explorer"].forEach((k) => {
        const alt = cityAlts[k];
        if (!alt) return;
        const resolved = alt.spotIds.map((id) => spotIndex[id]).filter(Boolean);
        if (resolved.length > 0) {
          plans.push({
            key: k,
            label: alt.label,
            subtitle: alt.subtitle,
            title: alt.title,
            spots: resolved
          });
        }
      });
    }
    return plans;
  }

  function getOrderedSpotsForPlan(routeKey, baseSpots) {
    const savedOrder = state.dayRouteOrder[routeKey];
    if (!Array.isArray(savedOrder) || savedOrder.length === 0) {
      return baseSpots;
    }
    const byId = {};
    baseSpots.forEach((s) => {
      byId[s.id] = s;
    });
    const ordered = [];
    savedOrder.forEach((id) => {
      if (byId[id]) {
        ordered.push(byId[id]);
        delete byId[id];
      }
    });
    Object.values(byId).forEach((s) => ordered.push(s));
    return ordered;
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getSuggestedTimeSlot(index, total) {
    if (total <= 1) return "🕐 Paseo principal";
    if (index === 0) return "🌅 Mañana";
    if (index === total - 1 && total >= 3) return "🌆 Atardecer / Noche";
    if (index === 1 && total === 2) return "☀️ Tarde";
    if (index === 1) return "☀️ Mediodía";
    return "🌤️ Tarde";
  }

  function buildGoogleMapsRouteUrl(hotel, activeSpots) {
    if (!activeSpots || activeSpots.length === 0) {
      return hotel ? mapsUrl(hotel.mapsQuery) : "#";
    }
    const points = [];
    if (hotel) points.push(`${hotel.lat},${hotel.lng}`);
    activeSpots.forEach((s) => points.push(`${s.lat},${s.lng}`));

    if (points.length === 1) {
      return mapsUrl(activeSpots[0].mapsQuery);
    }

    const origin = points[0];
    const destination = points[points.length - 1];
    const waypoints = points.slice(1, -1);
    let url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=walking`;
    if (waypoints.length > 0) {
      url += `&waypoints=${encodeURIComponent(waypoints.join("|"))}`;
    }
    return url;
  }

  function renderMapCityChips() {
    const row = document.getElementById("map-city-row");
    row.innerHTML = TRIP_DATA.cities
      .map(
        (c) => `
        <button type="button" class="chip ${mapCityId === c.id ? "active" : ""}" data-map-city="${c.id}">
          ${c.flag} ${c.shortLabel}
        </button>
      `
      )
      .join("");

    row.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        mapCityId = btn.dataset.mapCity;
        mapDayDate = getDefaultDayForCity(mapCityId);
        mapPlanKey = "classic";
        renderMapCityChips();
        renderMapDayChips();
        renderMapPlanButtons();
        updateMapForCity(mapCityId);
      });
    });
  }

  function renderMapDayChips() {
    const row = document.getElementById("map-day-row");
    if (!row) return;
    const cityDays = getDaysForCity(mapCityId);

    const chips = [
      `<button type="button" class="chip ${mapDayDate === "all" ? "active" : ""}" data-map-day="all">🗺️ Toda la ciudad</button>`
    ];
    cityDays.forEach((d) => {
      chips.push(
        `<button type="button" class="chip ${mapDayDate === d.date ? "active" : ""}" data-map-day="${d.date}">👣 ${d.dateLabel}</button>`
      );
    });

    row.innerHTML = chips.join("");
    row.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        mapDayDate = btn.dataset.mapDay;
        mapPlanKey = "classic";
        renderMapDayChips();
        renderMapPlanButtons();
        updateMapForCity(mapCityId);
      });
    });
  }

  function renderMapPlanButtons() {
    const row = document.getElementById("map-plans-row");
    if (!row) return;
    if (mapDayDate === "all") {
      row.innerHTML = "";
      row.style.display = "none";
      return;
    }

    const day = TRIP_DATA.days.find((d) => d.cityId === mapCityId && d.date === mapDayDate);
    const plans = getPlansForDay(mapCityId, day);
    if (plans.length <= 1) {
      row.innerHTML = "";
      row.style.display = "none";
      return;
    }

    row.style.display = "";
    row.innerHTML = plans
      .map(
        (p) => `
        <button type="button" class="plan-option-btn ${mapPlanKey === p.key ? "active" : ""}" data-plan-key="${p.key}">
          <strong>${p.label}</strong>
          <span>${p.subtitle}</span>
        </button>
      `
      )
      .join("");

    row.querySelectorAll("[data-plan-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mapPlanKey = btn.dataset.planKey;
        renderMapPlanButtons();
        updateMapForCity(mapCityId);
      });
    });
  }

  function initOrUpdateMap(retryCount) {
    if (typeof L === "undefined") {
      const tries = retryCount || 0;
      if (tries < 15) {
        setTimeout(() => initOrUpdateMap(tries + 1), 250);
        return;
      }
      document.getElementById("leaflet-map").innerHTML =
        '<div style="padding:24px;text-align:center;color:#4A5568;">El mapa interactivo está cargando o requiere conexión a internet. Puedes usar el cronograma de abajo para abrir cualquier punto o la ruta completa en Google Maps.</div>';
      renderMapPlacesList(mapCityId);
      return;
    }

    if (!leafletMap) {
      leafletMap = L.map("leaflet-map", {
        zoomControl: true,
        scrollWheelZoom: false
      }).setView([41.4036, 2.1744], 13);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
        maxZoom: 18
      }).addTo(leafletMap);

      routeLayer = L.layerGroup().addTo(leafletMap);
      markersLayer = L.layerGroup().addTo(leafletMap);
    } else {
      leafletMap.invalidateSize();
    }

    updateMapForCity(mapCityId);
  }

  function getCityPlaces(cityId) {
    const hotel = TRIP_DATA.hotels.find((h) => h.cityId === cityId);
    const metros = (TRIP_DATA.metrosByCity && TRIP_DATA.metrosByCity[cityId]) || [];

    if (mapDayDate !== "all") {
      const day = TRIP_DATA.days.find((d) => d.cityId === cityId && d.date === mapDayDate);
      if (day) {
        const plans = getPlansForDay(cityId, day);
        const activePlan = plans.find((p) => p.key === mapPlanKey) || plans[0];
        const routeKey = day.date + "__" + activePlan.key;
        const orderedSpots = getOrderedSpotsForPlan(routeKey, activePlan.spots).map((s) => ({
          ...s,
          dayLabel: day.dateLabel
        }));
        return { hotel, spots: orderedSpots, metros, selectedDay: day, activePlan, routeKey };
      }
    }

    const spots = [];
    const seen = new Set();

    TRIP_DATA.days
      .filter((d) => d.cityId === cityId)
      .forEach((d) => {
        d.spots.forEach((s) => {
          if (!seen.has(s.id) && typeof s.lat === "number" && typeof s.lng === "number") {
            seen.add(s.id);
            spots.push({ ...s, dayLabel: d.dateLabel });
          }
        });
      });

    return { hotel, spots, metros, selectedDay: null, activePlan: null, routeKey: null };
  }

  function setupMetroToggle() {
    const btn = document.getElementById("btn-toggle-metros");
    if (!btn) return;
    btn.textContent = showMetros ? "🚇 Metros en el mapa: Mostrando" : "🚇 Metros en el mapa: Ocultos";
    btn.addEventListener("click", () => {
      showMetros = !showMetros;
      btn.classList.toggle("active", showMetros);
      btn.setAttribute("aria-pressed", String(showMetros));
      btn.textContent = showMetros ? "🚇 Metros en el mapa: Mostrando" : "🚇 Metros en el mapa: Ocultos";
      updateMapForCity(mapCityId);
    });
  }

  function updateMapForCity(cityId) {
    const city = TRIP_DATA.cities.find((c) => c.id === cityId);
    const { hotel, spots, metros, selectedDay } = getCityPlaces(cityId);
    markersByKey = {};

    const activeRouteSpots = selectedDay
      ? spots.filter((s) => !state.omittedSpots[s.id])
      : spots;

    if (leafletMap && markersLayer) {
      markersLayer.clearLayers();
      if (routeLayer) routeLayer.clearLayers();
      const bounds = [];

      // Dibujar línea de recorrido propuesto cuando hay un día seleccionado
      if (selectedDay && routeLayer && activeRouteSpots.length > 0) {
        const routeCoords = [];
        if (hotel) routeCoords.push([hotel.lat, hotel.lng]);
        activeRouteSpots.forEach((s) => routeCoords.push([s.lat, s.lng]));

        if (routeCoords.length >= 2) {
          // Halo blanco suave para máxima legibilidad sobre el mapa
          L.polyline(routeCoords, {
            color: "#FFFFFF",
            weight: 7,
            opacity: 0.85,
            lineJoin: "round"
          }).addTo(routeLayer);

          // Línea punteada terracota/navy del recorrido propuesto
          L.polyline(routeCoords, {
            color: "#B84A39",
            weight: 4,
            opacity: 0.95,
            dashArray: "9, 8",
            lineJoin: "round"
          }).addTo(routeLayer);
        }
      }

      if (hotel) {
        const hotelIcon = L.divIcon({
          className: "custom-pin",
          html: `<div class="landmark-pin-wrap"><div style="background:#B84A39;color:#fff;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:21px;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.38);">🏨</div><span class="landmark-label" style="background:#B84A39;">${selectedDay ? "Inicio · Hotel" : "Nuestro Hotel"}</span></div>`,
          iconSize: [110, 66],
          iconAnchor: [55, 22]
        });

        const m = L.marker([hotel.lat, hotel.lng], { icon: hotelIcon, zIndexOffset: 700 })
          .addTo(markersLayer)
          .bindPopup(
            `<strong>🏨 ${hotel.name}</strong><br>${hotel.address}${hotel.nearestMetro ? `<br>🚇 ${hotel.nearestMetro.name}` : ""}<br><a href="${mapsUrl(hotel.mapsQuery)}" target="_blank" rel="noopener" style="color:#B84A39;font-weight:700;">Abrir en Google Maps →</a>`
          );
        markersByKey["hotel-" + hotel.id] = m;
        bounds.push([hotel.lat, hotel.lng]);
      }

      if (showMetros) {
        metros.forEach((mt) => {
          const isVap = mt.type === "vaporetto";
          const shortStation = mt.name
            .replace(/^Metro y Cercanías\s+/i, "")
            .replace(/^Metro \/ RER\s+/i, "")
            .replace(/^Metro\s+/i, "")
            .replace(/^Vaporetto\s+/i, "")
            .replace(/^Estación\s+/i, "")
            .replace(/^Tranvía \/ Bus\s+/i, "")
            .split("(")[0]
            .split("–")[0]
            .trim();
          const metroIcon = L.divIcon({
            className: "custom-pin",
            html: `<div class="metro-pin-pill ${isVap ? "is-vaporetto" : ""}"><span class="metro-pin-m">${isVap ? "⛴" : "M"}</span><span>${shortStation}</span></div>`,
            iconSize: [120, 28],
            iconAnchor: [60, 14]
          });

          const m = L.marker([mt.lat, mt.lng], { icon: metroIcon, zIndexOffset: 420 })
            .addTo(markersLayer)
            .bindPopup(
              `<strong>${isVap ? "⛴️" : "🚇"} ${mt.name}</strong><br>Líneas: <strong>${mt.lines}</strong><br>${mt.note}<br><a href="${mapsUrl(mt.mapsQuery)}" target="_blank" rel="noopener" style="color:#1D5FA7;font-weight:700;">Ver estación en Google Maps →</a>`
            );
          markersByKey["metro-" + mt.id] = m;
          if (!selectedDay) bounds.push([mt.lat, mt.lng]);
        });
      }

      activeRouteSpots.forEach((s, idx) => {
        const stepNumber = idx + 1;
        const boughtInfo = getBoughtTicketInfoForSpot(s.id);
        let pinIcon;
        let zOffset = boughtInfo ? 580 : 300;

        if (s.landmarkArt && LANDMARK_SVGS[s.landmarkArt]) {
          zOffset = boughtInfo ? 600 : 500;
          const labelText = s.shortLabel || s.name.split("(")[0].trim();
          const stepBadgeHtml = selectedDay ? `<span class="route-step-badge-pin">${stepNumber}</span>` : "";
          const medalClasses = [
            "landmark-medal",
            s.fromExcel ? "is-excel" : "",
            boughtInfo ? "is-bought" : ""
          ]
            .filter(Boolean)
            .join(" ");
          const labelBg = boughtInfo ? ' style="background:#2E6B57;"' : "";
          pinIcon = L.divIcon({
            className: "custom-pin",
            html: `
              <div class="landmark-pin-wrap">
                <div class="${medalClasses}">
                  ${LANDMARK_SVGS[s.landmarkArt]}
                  ${stepBadgeHtml}
                </div>
                <span class="landmark-label"${labelBg}>${boughtInfo ? "🎟️ " : ""}${selectedDay ? stepNumber + ". " : ""}${labelText}${boughtInfo && boughtInfo.time ? " (" + escapeHtml(boughtInfo.time) + ")" : ""}</span>
              </div>
            `,
            iconSize: [140, 68],
            iconAnchor: [70, 24]
          });
        } else {
          const bg = boughtInfo ? "#2E6B57" : selectedDay ? "#1E2A3A" : s.fromExcel ? "#1E2A3A" : "#2E6B57";
          pinIcon = L.divIcon({
            className: "custom-pin",
            html: `<div style="background:${bg};color:#fff;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${stepNumber}</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
          });
        }

        const m = L.marker([s.lat, s.lng], { icon: pinIcon, zIndexOffset: zOffset })
          .addTo(markersLayer)
          .bindPopup(
            `<strong>${selectedDay ? "Paso " + stepNumber + ": " : stepNumber + ". "}${s.name}</strong>${boughtInfo ? `<br><span style="color:#2E6B57;font-weight:700;">🎟️ Entrada comprada${boughtInfo.time ? " · Hora: " + escapeHtml(boughtInfo.time) : ""}</span>` : ""}<br>${s.dayLabel} · 🚶 ${s.walkFromHotel}${s.metro ? `<br>🚇 ${s.metro}` : ""}<br><a href="${mapsUrl(s.mapsQuery)}" target="_blank" rel="noopener" style="color:#1E2A3A;font-weight:700;">Cómo llegar en Google Maps →</a>`
          );
        markersByKey["spot-" + s.id] = m;
        bounds.push([s.lat, s.lng]);
      });

      if (bounds.length > 1) {
        leafletMap.fitBounds(bounds, { padding: [46, 46], maxZoom: 15 });
      } else if (city) {
        leafletMap.setView(city.center, city.zoom);
      }
    }

    renderMapPlacesList(cityId);
  }

  function moveSpotInDay(routeKey, spots, index, delta) {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= spots.length) return;
    const ids = spots.map((s) => s.id);
    const tmp = ids[index];
    ids[index] = ids[targetIdx];
    ids[targetIdx] = tmp;
    state.dayRouteOrder[routeKey] = ids;
    saveState();
    showToast("Orden del recorrido actualizado 👣");
    updateMapForCity(mapCityId);
  }

  function renderMapPlacesList(cityId) {
    const { hotel, spots, metros, selectedDay, activePlan, routeKey } = getCityPlaces(cityId);
    const summaryEl = document.getElementById("map-route-summary");
    const listEl = document.getElementById("map-places-list");
    const items = [];

    // Resumen del recorrido propuesto para el día seleccionado
    if (summaryEl) {
      if (selectedDay && activePlan) {
        const activeSpots = spots.filter((s) => !state.omittedSpots[s.id]);
        let totalKm = 0;
        let prev = hotel ? { lat: hotel.lat, lng: hotel.lng } : null;
        activeSpots.forEach((s) => {
          if (prev) {
            totalKm += haversineKm(prev.lat, prev.lng, s.lat, s.lng) * 1.25;
          }
          prev = { lat: s.lat, lng: s.lng };
        });

        const distText =
          totalKm > 12
            ? `~${totalKm.toFixed(1)} km (incluye tramo en tren/barco/taxi)`
            : `~${totalKm.toFixed(1)} km totales (~${Math.max(10, Math.round(totalKm * 14))} min caminando repartidos en el día)`;

        const gmapsRouteUrl = buildGoogleMapsRouteUrl(hotel, activeSpots);
        const boughtCountToday = spots.filter((s) => Boolean(getBoughtTicketInfoForSpot(s.id))).length;
        const hasCustomOrder =
          Boolean(state.dayRouteOrder[routeKey]) ||
          spots.some((s) => Boolean(state.omittedSpots[s.id]));

        summaryEl.innerHTML = `
          <div class="route-summary-card">
            <div class="route-summary-top">
              <div class="route-summary-title">${activePlan.label} (${selectedDay.dateLabel}): ${activePlan.title}</div>
            </div>
            <div class="route-summary-meta">
              ${activeSpots.length} parada${activeSpots.length === 1 ? "" : "s"} activa${activeSpots.length === 1 ? "" : "s"} desde el hotel · ${distText}
              ${boughtCountToday > 0 ? `<br><strong style="color:#2E6B57;">🎟️ ${boughtCountToday} parada${boughtCountToday === 1 ? "" : "s"} con entrada ya comprada en este día</strong>` : ""}
            </div>
            <div class="route-summary-actions">
              <a class="btn-action btn-maps" href="${gmapsRouteUrl}" target="_blank" rel="noopener">
                🗺️ Abrir ruta en Google Maps
              </a>
              ${
                boughtCountToday > 0
                  ? `<button type="button" id="btn-prioritize-bought" class="btn-action">🎟️ Ajustar por entradas</button>`
                  : ""
              }
              ${
                hasCustomOrder
                  ? `<button type="button" id="btn-reset-route" class="btn-action">↺ Orden sugerido</button>`
                  : ""
              }
            </div>
          </div>
        `;

        const prioritizeBtn = document.getElementById("btn-prioritize-bought");
        if (prioritizeBtn) {
          prioritizeBtn.addEventListener("click", () => {
            const withMeta = spots.map((s, originalIdx) => {
              const info = getBoughtTicketInfoForSpot(s.id);
              if (info) delete state.omittedSpots[s.id]; // Asegurar que las entradas compradas estén incluidas
              return {
                id: s.id,
                bought: Boolean(info),
                time: info && info.time ? info.time : "99:99",
                originalIdx
              };
            });
            withMeta.sort((a, b) => {
              if (a.bought !== b.bought) return a.bought ? -1 : 1;
              if (a.bought && b.bought && a.time !== b.time) return a.time.localeCompare(b.time);
              return a.originalIdx - b.originalIdx;
            });
            state.dayRouteOrder[routeKey] = withMeta.map((x) => x.id);
            saveState();
            showToast("Cronograma ajustado con tus entradas compradas 🎟️");
            updateMapForCity(mapCityId);
          });
        }

        const resetBtn = document.getElementById("btn-reset-route");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            delete state.dayRouteOrder[routeKey];
            spots.forEach((s) => delete state.omittedSpots[s.id]);
            saveState();
            showToast("Recorrido sugerido restablecido");
            updateMapForCity(mapCityId);
          });
        }
      } else {
        summaryEl.innerHTML = "";
      }
    }

    if (hotel) {
      items.push(`
        <div class="map-place-item is-hotel" data-focus-key="hotel-${hotel.id}">
          <div class="map-place-text">
            <strong>🏨 ${selectedDay ? "Inicio: " : ""}${hotel.name}</strong>
            <span>Nuestro alojamiento · ${hotel.neighborhood}</span>
          </div>
          <a class="btn-mini-link" href="${mapsUrl(hotel.mapsQuery)}" target="_blank" rel="noopener">Maps</a>
        </div>
      `);
    }

    if (selectedDay && spots.length > 0) {
      items.push(`<div class="map-section-subtitle">👣 Cronograma del día (puedes reordenar u omitir)</div>`);
      let activeCounter = 0;
      const totalActive = spots.filter((s) => !state.omittedSpots[s.id]).length;

      spots.forEach((s, idx) => {
        const isOmitted = Boolean(state.omittedSpots[s.id]);
        const boughtInfo = getBoughtTicketInfoForSpot(s.id);
        if (!isOmitted) activeCounter++;
        const stepLabel = isOmitted ? "—" : String(activeCounter);
        const slot = isOmitted
          ? "Omitido hoy"
          : boughtInfo && boughtInfo.time
          ? `🎟️ Entrada ${escapeHtml(boughtInfo.time)}`
          : getSuggestedTimeSlot(activeCounter - 1, totalActive);

        items.push(`
          <div class="route-step-card ${isOmitted ? "is-omitted" : ""} ${boughtInfo && !isOmitted ? "is-bought-step" : ""}" data-focus-key="spot-${s.id}">
            <div class="route-step-main">
              <span class="route-step-num" ${boughtInfo && !isOmitted ? 'style="background:#2E6B57;"' : ""}>${stepLabel}</span>
              <div class="route-step-body">
                <span class="route-step-slot">${slot}</span>
                ${boughtInfo ? `<span class="bought-pill" style="margin-left:4px;">🎟️ Comprada</span>` : ""}
                <span class="route-step-name">${s.landmarkArt ? "✨ " : ""}${s.name} ${s.fromExcel ? "📋" : ""}</span>
                <span class="route-step-sub">🚶 ${s.walkFromHotel}${s.metro ? ` · 🚇 ${s.metro}` : ""}</span>
              </div>
            </div>
            <div class="route-step-controls">
              <button type="button" class="btn-step-ctrl" data-move-up="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="Subir en el recorrido">▲ Subir</button>
              <button type="button" class="btn-step-ctrl" data-move-down="${idx}" ${idx === spots.length - 1 ? "disabled" : ""} aria-label="Bajar en el recorrido">▼ Bajar</button>
              <button type="button" class="btn-step-ctrl ${isOmitted ? "is-omitted-btn" : "is-active-include"}" data-toggle-omit="${s.id}">
                ${isOmitted ? "＋ Volver a incluir" : "✓ Incluido"}
              </button>
              <a class="btn-step-ctrl" href="${mapsUrl(s.mapsQuery)}" target="_blank" rel="noopener">📍 Maps</a>
            </div>
          </div>
        `);
      });
    } else if (spots.length > 0) {
      items.push(`<div class="map-section-subtitle">✨ Atracciones y panoramas (${spots.length})</div>`);
      spots.forEach((s, idx) => {
        const starMark = s.landmarkArt ? "✨ " : "";
        items.push(`
          <div class="map-place-item" data-focus-key="spot-${s.id}">
            <div class="map-place-text">
              <strong>${starMark}${idx + 1}. ${s.name} ${s.fromExcel ? "📋" : ""}</strong>
              <span>${s.dayLabel} · 🚶 ${s.walkFromHotel}${s.metro ? ` · 🚇 ${s.metro}` : ""}</span>
            </div>
            <a class="btn-mini-link" href="${mapsUrl(s.mapsQuery)}" target="_blank" rel="noopener">Maps</a>
          </div>
        `);
      });
    }

    if (showMetros && metros.length > 0) {
      const label = cityId === "venecia" ? "⛴️ Paradas de Vaporetto cercanas" : "🚇 Estaciones de Metro cercanas";
      items.push(`<div class="map-section-subtitle">${label} (${metros.length})</div>`);
      metros.forEach((mt) => {
        const isVap = mt.type === "vaporetto";
        items.push(`
          <div class="metro-card-item ${isVap ? "is-vaporetto" : ""}" data-focus-key="metro-${mt.id}">
            <div class="metro-card-top">
              <span class="metro-card-badge" aria-hidden="true">${isVap ? "⛴" : "M"}</span>
              <div class="metro-card-info">
                <span class="metro-card-name">${mt.name}</span>
                <span class="metro-lines-pill">${mt.lines}</span>
              </div>
            </div>
            <div class="metro-card-note">${mt.note}</div>
            <div class="metro-card-actions">
              <button type="button" class="btn-step-ctrl" data-focus-btn="metro-${mt.id}">🗺️ Ver en el mapa</button>
              <a class="btn-step-ctrl" href="${mapsUrl(mt.mapsQuery)}" target="_blank" rel="noopener">📍 Abrir en Maps</a>
            </div>
          </div>
        `);
      });
    }

    listEl.innerHTML = items.join("");

    // Conectar eventos de enfoque en mapa y controles de cronograma
    listEl.querySelectorAll("[data-focus-key]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("button")) return;
        const m = markersByKey[row.dataset.focusKey];
        if (m && leafletMap) {
          leafletMap.setView(m.getLatLng(), 15, { animate: true });
          m.openPopup();
          document.getElementById("leaflet-map").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    listEl.querySelectorAll("[data-focus-btn]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const m = markersByKey[btn.dataset.focusBtn];
        if (m && leafletMap) {
          leafletMap.setView(m.getLatLng(), 16, { animate: true });
          m.openPopup();
          document.getElementById("leaflet-map").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });

    if (selectedDay) {
      listEl.querySelectorAll("[data-move-up]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          moveSpotInDay(routeKey, spots, Number(btn.dataset.moveUp), -1);
        });
      });

      listEl.querySelectorAll("[data-move-down]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          moveSpotInDay(routeKey, spots, Number(btn.dataset.moveDown), 1);
        });
      });

      listEl.querySelectorAll("[data-toggle-omit]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.dataset.toggleOmit;
          state.omittedSpots[id] = !state.omittedSpots[id];
          saveState();
          showToast(state.omittedSpots[id] ? "Parada omitida del recorrido" : "Parada incluida en el recorrido ✓");
          updateMapForCity(mapCityId);
        });
      });
    }
  }

  // ---------- Vista Entradas y Consejos ----------
  function setupTicketSubtabs() {
    const row = document.getElementById("tickets-subtabs");
    if (!row) return;
    row.querySelectorAll("[data-tkt-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ticketTab = btn.dataset.tktTab;
        renderTickets();
      });
    });
  }

  function renderTickets() {
    const total = TRIP_DATA.tickets.length;
    const boughtTickets = TRIP_DATA.tickets.filter((t) => state.boughtTickets[t.id]);
    const pendingTickets = TRIP_DATA.tickets.filter((t) => !state.boughtTickets[t.id]);
    const boughtCount = boughtTickets.length;
    const pct = Math.round((boughtCount / total) * 100);

    document.getElementById("tickets-progress").innerHTML = `
      <div>Entradas de atracciones listas: <strong>${boughtCount} de ${total}</strong> (${pct}%)</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
    `;

    // Actualizar contadores y estado activo de sub-pestañas
    const subtabsRow = document.getElementById("tickets-subtabs");
    if (subtabsRow) {
      subtabsRow.querySelectorAll("[data-tkt-tab]").forEach((btn) => {
        const key = btn.dataset.tktTab;
        btn.classList.toggle("active", key === ticketTab);
        if (key === "bought") btn.textContent = `✅ Compradas (${boughtCount})`;
        if (key === "pending") btn.textContent = `⏳ Faltan (${pendingTickets.length})`;
        if (key === "all") btn.textContent = `📋 Todas (${total})`;
      });
    }

    let listToShow = TRIP_DATA.tickets;
    if (ticketTab === "bought") listToShow = boughtTickets;
    if (ticketTab === "pending") listToShow = pendingTickets;

    const container = document.getElementById("tickets-container");
    if (listToShow.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>${
            ticketTab === "bought"
              ? "Todavía no has marcado entradas de atracciones como compradas."
              : "¡Excelente! Ya marcaste todas las entradas como compradas."
          }</strong></p>
          ${
            ticketTab === "bought"
              ? `<p style="margin-top:8px;">Toca la pestaña <strong>⏳ Faltan</strong> o <strong>📋 Todas</strong> para ir marcando las que ya compraron (y se destacarán en el Mapa).</p>`
              : ""
          }
        </div>
      `;
    } else {
      container.innerHTML = listToShow
        .map((t) => {
          const isBought = Boolean(state.boughtTickets[t.id]);
          const savedTime = (state.ticketTimes && state.ticketTimes[t.id]) || "";
          return `
            <article class="ticket-card ${isBought ? "bought" : ""}">
              <div class="ticket-top">
                <div class="ticket-name">
                  ${t.name}
                  ${t.fromExcel ? '<span class="excel-pill" style="margin-left:6px;vertical-align:middle;">📋 Excel</span>' : ""}
                </div>
                <span class="ticket-price">${t.price}</span>
              </div>
              <div class="ticket-meta">
                📍 ${t.city} · 🕒 ${t.hours}<br />
                ${t.closedNote}
              </div>
              <div class="ticket-reminder">🗓️ ${t.excelReminder}</div>
              <div class="ticket-time-row">
                <label for="time-${t.id}">⏰ Hora reservada:</label>
                <input
                  type="text"
                  id="time-${t.id}"
                  class="ticket-time-input"
                  data-ticket-time="${t.id}"
                  value="${escapeHtml(savedTime)}"
                  placeholder="ej. 09:30"
                  maxlength="16"
                />
              </div>
              <div class="ticket-actions">
                <button type="button" class="btn-action btn-visit ${isBought ? "active" : ""}" data-ticket-id="${t.id}">
                  ${isBought ? "✓ Ya comprada" : "○ Marcar comprada"}
                </button>
                <a class="btn-action" href="${t.url}" target="_blank" rel="noopener">
                  🔗 Web oficial
                </a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // En la pestaña "Ya compradas", mostrar también las reservas ya confirmadas en el Excel (vuelos, trenes y 6 hoteles)
    const confirmedBox = document.getElementById("excel-confirmed-box");
    if (confirmedBox) {
      if (ticketTab === "bought") {
        const excelTransports = TRIP_DATA.days.filter((d) => d.transport && d.transport.fromExcel);
        confirmedBox.innerHTML = `
          <section class="confirmed-excel-card">
            <h3>✈️🚆 Pasajes y Trenes ya agendados en el Excel (${excelTransports.length})</h3>
            <div class="confirmed-list">
              ${excelTransports
                .map(
                  (d) => `
                  <div class="confirmed-row">
                    <strong>${d.dateLabel} · ${d.transport.label}</strong>
                    <span>Salida ${d.transport.departure} (${d.transport.from}) → Llegada ${d.transport.arrival} (${d.transport.to})</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>
          <section class="confirmed-excel-card">
            <h3>🏨 6 Alojamientos reservados en Booking (Excel)</h3>
            <div class="confirmed-list">
              ${TRIP_DATA.hotels
                .map(
                  (h) => `
                  <div class="confirmed-row">
                    <strong>${h.cityName}: ${h.name}</strong>
                    <span>${h.dates}${h.pendingPayment ? ` · ⚠️ ${h.pendingPayment}` : " · Sin pagos pendientes anotados"}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>
        `;
      } else {
        confirmedBox.innerHTML = "";
      }
    }

    container.querySelectorAll("[data-ticket-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.ticketId;
        state.boughtTickets[id] = !state.boughtTickets[id];
        saveState();
        showToast(state.boughtTickets[id] ? "¡Marcada como comprada! Ya destaca en el Mapa 🎟️" : "Movida a pendientes");
        renderTickets();
        renderDays();
        if (leafletMap) updateMapForCity(mapCityId);
      });
    });

    container.querySelectorAll("[data-ticket-time]").forEach((input) => {
      input.addEventListener("change", () => {
        const id = input.dataset.ticketTime;
        state.ticketTimes[id] = input.value.trim();
        saveState();
        showToast("Hora guardada y sincronizada en el mapa ⏰");
        renderDays();
        if (leafletMap) updateMapForCity(mapCityId);
      });
    });
  }

  function renderTips() {
    const container = document.getElementById("tips-container");
    container.innerHTML = TRIP_DATA.practicalTips
      .map(
        (tip) => `
        <article class="tip-card">
          <div class="tip-icon" aria-hidden="true">${tip.icon}</div>
          <div>
            <h3>${tip.title}</h3>
            <p>${tip.text}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  // ---------- Vista Checklist ----------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllChecklistGroups() {
    const groups = [];
    if (state.customChecklist.length > 0) {
      groups.push({
        id: "custom",
        icon: "📝",
        title: "Agregados por nosotros",
        isCustom: true,
        items: state.customChecklist
      });
    }
    return groups.concat(TRIP_DATA.checklistGroups || []);
  }

  function setupChecklistControls() {
    const form = document.getElementById("checklist-add-form");
    const input = document.getElementById("checklist-new-input");
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        const newItem = {
          id: "custom-" + Date.now(),
          text: text
        };
        state.customChecklist.unshift(newItem);
        saveState();
        input.value = "";
        showToast("Agregado a tu checklist ✅");
        renderChecklist();
      });
    }

    const filterRow = document.getElementById("checklist-filter-row");
    if (filterRow) {
      filterRow.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          checklistFilter = btn.dataset.chkFilter;
          filterRow.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
          renderChecklist();
        });
      });
    }
  }

  function renderChecklist() {
    const groups = getAllChecklistGroups();
    let totalItems = 0;
    let doneItems = 0;

    groups.forEach((g) => {
      g.items.forEach((item) => {
        totalItems++;
        if (state.checkedItems[item.id]) doneItems++;
      });
    });

    const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
    const progressEl = document.getElementById("checklist-progress");
    if (progressEl) {
      progressEl.innerHTML = `
        <div>Listo para viajar: <strong>${doneItems} de ${totalItems}</strong> (${pct}%)</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      `;
    }

    const container = document.getElementById("checklist-container");
    if (!container) return;

    const groupHtmls = [];
    groups.forEach((g) => {
      const groupDone = g.items.filter((i) => state.checkedItems[i.id]).length;
      const visibleItems = g.items.filter((item) => {
        const isDone = Boolean(state.checkedItems[item.id]);
        if (checklistFilter === "pending") return !isDone;
        if (checklistFilter === "done") return isDone;
        return true;
      });

      if (visibleItems.length === 0) return;

      groupHtmls.push(`
        <section class="checklist-group-card">
          <div class="checklist-group-head">
            <h3 class="checklist-group-title">${g.icon} ${g.title}</h3>
            <span class="checklist-group-count">${groupDone}/${g.items.length}</span>
          </div>
          <div class="checklist-items">
            ${visibleItems
              .map((item) => {
                const isDone = Boolean(state.checkedItems[item.id]);
                return `
                  <div class="checklist-row ${isDone ? "is-checked" : ""}" data-chk-id="${item.id}" role="checkbox" aria-checked="${isDone}" tabindex="0">
                    <span class="checklist-box" aria-hidden="true">${isDone ? "✓" : ""}</span>
                    <span class="checklist-text">${escapeHtml(item.text)}</span>
                    ${
                      g.isCustom
                        ? `<button type="button" class="btn-delete-custom" data-del-custom="${item.id}" aria-label="Eliminar ítem" title="Eliminar">✕</button>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>
      `);
    });

    if (groupHtmls.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>${checklistFilter === "pending" ? "¡Excelente! No queda nada pendiente." : "Aún no has marcado elementos como listos."}</strong></p>
        </div>
      `;
    } else {
      container.innerHTML = groupHtmls.join("");
    }

    container.querySelectorAll("[data-chk-id]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-del-custom]")) return;
        const id = row.dataset.chkId;
        state.checkedItems[id] = !state.checkedItems[id];
        saveState();
        renderChecklist();
      });
    });

    container.querySelectorAll("[data-del-custom]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.delCustom;
        state.customChecklist = state.customChecklist.filter((i) => i.id !== id);
        delete state.checkedItems[id];
        saveState();
        showToast("Elemento eliminado");
        renderChecklist();
      });
    });
  }

  // ---------- Inicialización ----------
  function init() {
    // Asegurar que no quede ningún Service Worker antiguo interfiriendo
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((r) => r.unregister()))
        .catch(() => {});
    }

    const steps = [
      setupFontControls,
      setupNavigation,
      renderCityFilters,
      setupCategoryFilters,
      renderDays,
      renderHotels,
      () => {
        mapDayDate = getDefaultDayForCity(mapCityId);
      },
      renderMapCityChips,
      renderMapDayChips,
      renderMapPlanButtons,
      setupMetroToggle,
      setupTicketSubtabs,
      renderTickets,
      renderTips,
      setupChecklistControls,
      renderChecklist
    ];

    steps.forEach((fn) => {
      try {
        fn();
      } catch (err) {
        // Evitar que un error aislado bloquee el resto de la app
        console.error("Error inicializando sección:", err);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
