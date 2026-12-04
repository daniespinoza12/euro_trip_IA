// Lógica principal de Europa en Familia 2026
(function () {
  "use strict";

  const STORAGE_KEY = "europa_familia_2026_state_v1";

  const state = loadState();
  let activeView = "itinerario";
  let selectedCity = "all";
  let selectedCategory = "all";
  let mapCityId = "barcelona";
  let leafletMap = null;
  let markersLayer = null;
  let markersByKey = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          fontLevel: parsed.fontLevel || 0, // 0 = normal, 1 = large, 2 = xlarge
          favorites: parsed.favorites || {},
          visited: parsed.visited || {},
          boughtTickets: parsed.boughtTickets || {}
        };
      }
    } catch (e) {
      // Ignorar si localStorage no está disponible
    }
    return { fontLevel: 0, favorites: {}, visited: {}, boughtTickets: {} };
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
                return `
                  <article class="spot-card ${isVisited ? "is-visited" : ""}">
                    <div class="spot-badges">
                      ${spot.fromExcel ? '<span class="excel-pill">📋 Del Excel</span>' : ""}
                      <span class="cat-badge">${categoryEmoji(spot.category)} ${spot.categoryLabel}</span>
                      <span class="walk-badge">🚶 ${spot.walkFromHotel}</span>
                    </div>
                    <h4 class="spot-name">${spot.name}</h4>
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
          <p class="hotel-why">${h.whyGreat}</p>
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

  // ---------- Vista Mapa ----------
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
        renderMapCityChips();
        updateMapForCity(mapCityId);
      });
    });
  }

  function initOrUpdateMap() {
    if (typeof L === "undefined") {
      document.getElementById("leaflet-map").innerHTML =
        '<div style="padding:24px;text-align:center;color:#4A5568;">El mapa interactivo requiere conexión a internet. Puedes usar la lista de abajo para abrir cualquier punto directo en Google Maps.</div>';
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

      markersLayer = L.layerGroup().addTo(leafletMap);
    } else {
      leafletMap.invalidateSize();
    }

    updateMapForCity(mapCityId);
  }

  function getCityPlaces(cityId) {
    const hotel = TRIP_DATA.hotels.find((h) => h.cityId === cityId);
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

    return { hotel, spots };
  }

  function updateMapForCity(cityId) {
    const city = TRIP_DATA.cities.find((c) => c.id === cityId);
    const { hotel, spots } = getCityPlaces(cityId);
    markersByKey = {};

    if (leafletMap && markersLayer) {
      markersLayer.clearLayers();
      const bounds = [];

      if (hotel) {
        const hotelIcon = L.divIcon({
          className: "custom-pin",
          html: `<div style="background:#B84A39;color:#fff;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.35);">🏨</div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 18]
        });

        const m = L.marker([hotel.lat, hotel.lng], { icon: hotelIcon })
          .addTo(markersLayer)
          .bindPopup(
            `<strong>🏨 ${hotel.name}</strong><br>${hotel.address}<br><a href="${mapsUrl(hotel.mapsQuery)}" target="_blank" rel="noopener" style="color:#B84A39;font-weight:700;">Abrir en Google Maps →</a>`
          );
        markersByKey["hotel-" + hotel.id] = m;
        bounds.push([hotel.lat, hotel.lng]);
      }

      spots.forEach((s, idx) => {
        const bg = s.fromExcel ? "#1E2A3A" : "#2E6B57";
        const pinIcon = L.divIcon({
          className: "custom-pin",
          html: `<div style="background:${bg};color:#fff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${idx + 1}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        });

        const m = L.marker([s.lat, s.lng], { icon: pinIcon })
          .addTo(markersLayer)
          .bindPopup(
            `<strong>${idx + 1}. ${s.name}</strong><br>${s.dayLabel} · ${s.walkFromHotel}<br><a href="${mapsUrl(s.mapsQuery)}" target="_blank" rel="noopener" style="color:#1E2A3A;font-weight:700;">Cómo llegar en Google Maps →</a>`
          );
        markersByKey["spot-" + s.id] = m;
        bounds.push([s.lat, s.lng]);
      });

      if (bounds.length > 1) {
        leafletMap.fitBounds(bounds, { padding: [36, 36], maxZoom: 15 });
      } else if (city) {
        leafletMap.setView(city.center, city.zoom);
      }
    }

    renderMapPlacesList(cityId);
  }

  function renderMapPlacesList(cityId) {
    const { hotel, spots } = getCityPlaces(cityId);
    const listEl = document.getElementById("map-places-list");
    const items = [];

    if (hotel) {
      items.push(`
        <div class="map-place-item is-hotel" data-focus-key="hotel-${hotel.id}">
          <div class="map-place-text">
            <strong>🏨 ${hotel.name}</strong>
            <span>Nuestro alojamiento · ${hotel.neighborhood}</span>
          </div>
          <a class="btn-mini-link" href="${mapsUrl(hotel.mapsQuery)}" target="_blank" rel="noopener">Maps</a>
        </div>
      `);
    }

    spots.forEach((s, idx) => {
      items.push(`
        <div class="map-place-item" data-focus-key="spot-${s.id}">
          <div class="map-place-text">
            <strong>${idx + 1}. ${s.name} ${s.fromExcel ? "📋" : ""}</strong>
            <span>${s.dayLabel} · 🚶 ${s.walkFromHotel}</span>
          </div>
          <a class="btn-mini-link" href="${mapsUrl(s.mapsQuery)}" target="_blank" rel="noopener">Maps</a>
        </div>
      `);
    });

    listEl.innerHTML = items.join("");

    listEl.querySelectorAll("[data-focus-key]").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.tagName === "A") return;
        const m = markersByKey[row.dataset.focusKey];
        if (m && leafletMap) {
          leafletMap.setView(m.getLatLng(), 15, { animate: true });
          m.openPopup();
          document.getElementById("leaflet-map").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  // ---------- Vista Entradas y Consejos ----------
  function renderTickets() {
    const total = TRIP_DATA.tickets.length;
    const boughtCount = TRIP_DATA.tickets.filter((t) => state.boughtTickets[t.id]).length;
    const pct = Math.round((boughtCount / total) * 100);

    document.getElementById("tickets-progress").innerHTML = `
      <div>Entradas listas: <strong>${boughtCount} de ${total}</strong> (${pct}%)</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
    `;

    const container = document.getElementById("tickets-container");
    container.innerHTML = TRIP_DATA.tickets
      .map((t) => {
        const isBought = Boolean(state.boughtTickets[t.id]);
        return `
          <article class="ticket-card ${isBought ? "bought" : ""}">
            <div class="ticket-top">
              <div class="ticket-name">${t.name}</div>
              <span class="ticket-price">${t.price}</span>
            </div>
            <div class="ticket-meta">
              📍 ${t.city} · 🕒 ${t.hours}<br />
              ${t.closedNote}
            </div>
            <div class="ticket-reminder">🗓️ ${t.excelReminder}</div>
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

    container.querySelectorAll("[data-ticket-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.ticketId;
        state.boughtTickets[id] = !state.boughtTickets[id];
        saveState();
        showToast(state.boughtTickets[id] ? "¡Entrada marcada como comprada! 🎟️" : "Entrada pendiente");
        renderTickets();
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

  // ---------- Inicialización ----------
  function init() {
    setupFontControls();
    setupNavigation();
    renderCityFilters();
    setupCategoryFilters();
    renderDays();
    renderHotels();
    renderMapCityChips();
    renderTickets();
    renderTips();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
