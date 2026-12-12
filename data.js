// Datos completos del viaje Europa en Familia 2026
// Actualizado fielmente con el último Excel (incluye impuestos municipales, garantías,
// cambio de horario del vuelo del 30 dic y guías detalladas por ciudad)

const TRIP_DATA = {
  meta: {
    title: "Europa en Familia 2026",
    subtitle: "Madrid · Barcelona · París · Venecia · Roma",
    dateRange: "12 al 30 de diciembre de 2026",
    travelers: [
      { name: "Lorena", age: 53 },
      { name: "Juan", age: 56 },
      { name: "Daniel", age: 22 },
      { name: "Diego", age: 13 }
    ]
  },

  cities: [
    { id: "madrid-1", label: "Madrid (Llegada)", shortLabel: "Madrid 1", flag: "🇪🇸", dates: "13 – 14 dic", nights: 1, color: "#B84A39", center: [40.4150, -3.6960], zoom: 14 },
    { id: "barcelona", label: "Barcelona", shortLabel: "Barcelona", flag: "🇪🇸", dates: "14 – 17 dic", nights: 3, color: "#D47A2A", center: [41.4036, 2.1744], zoom: 13 },
    { id: "paris", label: "París", shortLabel: "París", flag: "🇫🇷", dates: "17 – 21 dic", nights: 4, color: "#2D4B73", center: [48.8566, 2.3300], zoom: 13 },
    { id: "venecia", label: "Venecia", shortLabel: "Venecia", flag: "🇮🇹", dates: "21 – 24 dic", nights: 3, color: "#2E6F65", center: [45.4355, 12.3410], zoom: 14 },
    { id: "roma", label: "Roma", shortLabel: "Roma", flag: "🇮🇹", dates: "24 – 27 dic", nights: 3, color: "#8C3B3B", center: [41.8986, 12.4768], zoom: 14 },
    { id: "madrid-2", label: "Madrid (Cierre)", shortLabel: "Madrid 2", flag: "🇪🇸", dates: "27 – 30 dic", nights: 3, color: "#9C3D2E", center: [40.4168, -3.7038], zoom: 14 }
  ],

  hotels: [
    {
      id: "hotel-mora",
      cityId: "madrid-1",
      cityName: "Madrid (1ª noche)",
      dates: "Dom 13 dic → Lun 14 dic (1 noche)",
      name: "Hotel Mora (by Soho Boutique)",
      address: "Paseo del Prado, 32, 28014 Madrid, España",
      neighborhood: "Paseo del Prado / Atocha",
      lat: 40.4114,
      lng: -3.6932,
      bookingUrl: "https://www.booking.com/hotel/es/mora-madrid.es.html",
      mapsQuery: "Hotel Mora Paseo del Prado 32 Madrid",
      pendingPayment: null,
      whyGreat: "Ubicación estratégica: frente al Museo del Prado y a solo 5–8 minutos caminando de la estación Atocha para tomar el tren de las 09:22 a Barcelona sin estrés.",
      nearbyHighlights: [
        "Estación Madrid Atocha (5–8 min a pie)",
        "Museo del Prado, Jardín Botánico y Fuente de Neptuno (3 min a pie)",
        "Parque del Retiro y Barrio de las Letras (6–7 min a pie)"
      ],
      tip: "Desde Barajas: Taxi tarifa fija €33 (15–25 min) o Bus Express Aeropuerto Línea 203 directo a Atocha (30–45 min). Mañana desayunen churros a las 08:00 antes del tren.",
      nearestMetro: { name: "Estación del Arte (L1) · Bus Express 203 Atocha", walk: "4 min a pie", mapsQuery: "Metro Estacion del Arte Madrid" }
    },
    {
      id: "hispanos-7",
      cityId: "barcelona",
      cityName: "Barcelona",
      dates: "Lun 14 dic → Jue 17 dic (3 noches)",
      name: "Apartaments-Hotel Hispanos 7 Suiza",
      address: "Carrer de Sicília, 255, Eixample, 08025 Barcelona, España",
      neighborhood: "Eixample (junto a Sagrada Familia)",
      lat: 41.4017,
      lng: 2.1722,
      bookingUrl: "https://www.booking.com/hotel/es/hispanos7suiza.es.html",
      mapsQuery: "Hispanos 7 Suiza Carrer de Sicilia 255 Barcelona",
      pendingPayment: "Falta pagar €94,05 de impuesto municipal al llegar.",
      whyGreat: "Apartamentos amplios y cómodos para los 4, a solo 3 cuadras de la Sagrada Familia y muy bien conectados.",
      nearbyHighlights: [
        "Sagrada Familia (3–5 min a pie)",
        "Metro Sagrada Família L2 y L5 (3 min a pie) · Bus V19 a Park Güell",
        "Paseo de Gracia (15–20 min a pie o 2 paradas de metro)"
      ],
      tip: "Desde Barcelona-Sants: Metro L5 (Azul) directo a Sagrada Família (20–25 min) o Taxi (12–15 min). Compren tarjeta T-Casual (10 viajes) en la máquina del metro.",
      nearestMetro: { name: "Sagrada Família (L2, L5) · Bus V19", walk: "3 min a pie", mapsQuery: "Metro Sagrada Familia Barcelona" }
    },
    {
      id: "tourville",
      cityId: "paris",
      cityName: "París",
      dates: "Jue 17 dic → Lun 21 dic (4 noches)",
      name: "Hôtel Le Tourville",
      address: "16 Avenue de Tourville, 75007 París, Francia",
      neighborhood: "Distrito 7 (Los Inválidos / Torre Eiffel)",
      lat: 48.8543,
      lng: 2.3077,
      bookingUrl: "https://www.booking.com/hotel/fr/tourville.es.html",
      mapsQuery: "Hotel Le Tourville 16 Avenue de Tourville Paris",
      pendingPayment: "Falta pagar €101,40 de impuesto municipal al llegar.",
      whyGreat: "Barrio elegante, plano, tranquilo y segurísimo. A pasos de Los Inválidos (RER C directo a Versalles), Rue Cler y 12–15 min caminando de la Torre Eiffel.",
      nearbyHighlights: [
        "Metro École Militaire L8 (2 min a pie)",
        "Rue Cler y Rue Saint-Dominique — bistrós y panaderías (4 min a pie)",
        "Estación RER C Invalides (8 min a pie) y Torre Eiffel (12–15 min a pie)"
      ],
      tip: "Desde Gare de Lyon (llegada del tren 16:19), un taxi oficial (~€20–25 para los 4 con maletas) es lo más cómodo. Para ir a Orly el 21 dic, salir 11:00–11:30 (taxi margen izquierda tarifa fija €36).",
      nearestMetro: { name: "École Militaire (L8) · RER C Invalides (8 min)", walk: "2 min a pie", mapsQuery: "Metro Ecole Militaire Paris" }
    },
    {
      id: "ca-brighella",
      cityId: "venecia",
      cityName: "Venecia",
      dates: "Lun 21 dic → Jue 24 dic (3 noches)",
      name: "Residenza Ca' Brighella",
      address: "Calle de la Corona, Castello 4744/a, 30122 Venecia, Italia",
      neighborhood: "Castello (a pasos de San Marcos)",
      lat: 45.4366,
      lng: 12.3422,
      bookingUrl: "https://www.booking.com/hotel/it/residenza-ca-39-brighella.es.html",
      mapsQuery: "Residenza Ca Brighella Castello 4744a Venezia",
      pendingPayment: "Llevar €300 en EFECTIVO de garantía reembolsable + €48 de impuesto municipal.",
      whyGreat: "A menos de 5 minutos a pie de la Plaza San Marcos, pero en una callejuela tranquila de Castello donde se duerme sin ruido.",
      nearbyHighlights: [
        "Parada de Vaporetto San Zaccaria (5–7 min a pie)",
        "Plaza San Marcos, Basílica y Palacio Ducal (4–5 min a pie)",
        "Puente de Rialto (7–10 min a pie) y Fondamente Nove hacia Murano (12 min)"
      ],
      tip: "Desde Marco Polo: ferry Alilaguna (Línea Azul o Arancio) hasta San Zaccaria o Rialto. ¡Recuerden llevar los €300 en efectivo para la garantía reembolsable!",
      nearestMetro: { name: "Vaporetto San Zaccaria (L1, L2, L4.1, Alilaguna)", walk: "5 min a pie", mapsQuery: "San Zaccaria Vaporetto Venezia" }
    },
    {
      id: "eve-pantheon",
      cityId: "roma",
      cityName: "Roma",
      dates: "Jue 24 dic → Dom 27 dic (3 noches)",
      name: "Eve Luxury Apartments Pantheon",
      address: "Via del Seminario, 106, 00186 Roma, Italia",
      neighborhood: "Centro Histórico (Panteón)",
      lat: 41.8992,
      lng: 12.4785,
      bookingUrl: "https://www.booking.com/hotel/it/eve-luxury-apartments-pantheon-roma.es.html",
      mapsQuery: "Eve Luxury Apartments Pantheon Via del Seminario 106 Roma",
      pendingPayment: "Falta pagar €72 de impuesto municipal al llegar.",
      whyGreat: "Ubicación insuperable en el corazón de Roma: salen por la puerta y a 100 metros está el Panteón. Casi todo el centro histórico se camina fácil.",
      nearbyHighlights: [
        "Panteón de Roma e Iglesia Sant'Ignazio di Loyola (2 min a pie)",
        "Piazza Navona y Fontana di Trevi (6–8 min a pie)",
        "Cafés históricos Tazza d'Oro y Sant'Eustachio (2–3 min a pie)"
      ],
      tip: "Al ser apartamentos independientes, coordinen por WhatsApp la llegada del 24 dic (14:30 Termini). Para el vuelo del 27 dic (09:25), reservar transfer/taxi a las 07:00 (tarifa fija €55).",
      nearestMetro: { name: "Tranvía 8 / Bus Largo Argentina (4 min) · Metro Barberini (12 min)", walk: "4 min a pie", mapsQuery: "Largo di Torre Argentina Roma" }
    },
    {
      id: "puerta-del-sol",
      cityId: "madrid-2",
      cityName: "Madrid (Cierre)",
      dates: "Dom 27 dic → Mié 30 dic (3 noches)",
      name: "Unbeatable Views of Puerta del Sol, Calle Mayor",
      address: "Calle Mayor (junto a Puerta del Sol), Centro, 28013 Madrid, España",
      neighborhood: "Puerta del Sol / Madrid de los Austrias",
      lat: 40.4167,
      lng: -3.7046,
      bookingUrl: "https://www.booking.com/hotel/es/unbeatable-views-of-puerta-del-sol-calle-mayor.es.html",
      mapsQuery: "Puerta del Sol Calle Mayor Madrid",
      pendingPayment: null,
      whyGreat: "En pleno kilómetro cero de Madrid, rodeados de luces navideñas, chocolaterías clásicas, Plaza Mayor, Palacio Real y tablaos flamencos a distancia caminable.",
      nearbyHighlights: [
        "Puerta del Sol, Plaza Mayor y Mercado de San Miguel (1–5 min a pie)",
        "Chocolatería San Ginés (3 min) y Tablaos Flamencos (8–10 min a pie)",
        "Palacio Real y Gran Vía (8–10 min a pie)"
      ],
      tip: "⚠️ OJO CAMBIO DE VUELO 30 DIC: ahora salen a las 11:05 desde Barajas. Salgan del departamento a las 07:45–08:00 en taxi oficial (tarifa fija €33).",
      nearestMetro: { name: "Metro y Cercanías Sol (L1, L2, L3)", walk: "1 min a pie", mapsQuery: "Estacion de Sol Madrid" }
    }
  ],

  metrosByCity: {
    "madrid-1": [
      { id: "m-estacion-arte", name: "Metro Estación del Arte", lines: "L1", type: "metro", note: "A 4 min del Hotel Mora", lat: 40.4090, lng: -3.6924, mapsQuery: "Metro Estacion del Arte Madrid" },
      { id: "m-atocha", name: "Estación Madrid Atocha", lines: "AVE · L1 · Bus 203", type: "metro", note: "A 5–8 min del Hotel Mora (llegada Bus Aeropuerto y tren a Barcelona)", lat: 40.4065, lng: -3.6908, mapsQuery: "Estacion de Atocha Madrid" },
      { id: "m-banco", name: "Metro Banco de España", lines: "L2", type: "metro", note: "Cerca de Cibeles, Prado y Puerta de Alcalá", lat: 40.4189, lng: -3.6948, mapsQuery: "Metro Banco de Espana Madrid" }
    ],
    "barcelona": [
      { id: "m-sagrada", name: "Metro Sagrada Família", lines: "L2 · L5 · Bus V19", type: "metro", note: "A 3 min de Hispanos 7 Suiza · L5 directa desde Sants y hacia Camp Nou", lat: 41.4039, lng: 2.1740, mapsQuery: "Metro Sagrada Familia Barcelona" },
      { id: "m-verdaguer", name: "Metro Verdaguer", lines: "L4 · L5", type: "metro", note: "A 6 min del hotel · L4 directa a Barrio Gótico (Jaume I) y Barceloneta", lat: 41.3993, lng: 2.1670, mapsQuery: "Metro Verdaguer Barcelona" },
      { id: "m-passeig", name: "Metro Passeig de Gràcia", lines: "L2 · L3 · L4", type: "metro", note: "Junto a Casa Batlló y Paseo de Gracia", lat: 41.3914, lng: 2.1652, mapsQuery: "Metro Passeig de Gracia Barcelona" },
      { id: "m-collblanc", name: "Metro Collblanc", lines: "L5 · L9S", type: "metro", note: "A 5 min del Estadio FC Barcelona", lat: 41.3756, lng: 2.1202, mapsQuery: "Metro Collblanc Barcelona" },
      { id: "m-liceu", name: "Metro Liceu", lines: "L3", type: "metro", note: "Frente a La Boquería y Las Ramblas", lat: 41.3806, lng: 2.1736, mapsQuery: "Metro Liceu Barcelona" },
      { id: "m-jaume", name: "Metro Jaume I", lines: "L4", type: "metro", note: "Puerta de entrada al Barrio Gótico, Catedral y El Born", lat: 41.3842, lng: 2.1783, mapsQuery: "Metro Jaume I Barcelona" }
    ],
    "paris": [
      { id: "m-ecole", name: "Metro École Militaire", lines: "L8", type: "metro", note: "A 2 min de Hôtel Le Tourville", lat: 48.8551, lng: 2.3065, mapsQuery: "Metro Ecole Militaire Paris" },
      { id: "m-invalides", name: "Metro / RER Invalides", lines: "L8 · L13 · RER C", type: "metro", note: "A 8 min del hotel · RER C directo a Versalles (30 min)", lat: 48.8608, lng: 2.3137, mapsQuery: "Gare des Invalides Paris" },
      { id: "m-birhakeim", name: "Metro Bir-Hakeim", lines: "L6", type: "metro", note: "Junto a la Torre Eiffel (tren elevado con vista)", lat: 48.8539, lng: 2.2892, mapsQuery: "Metro Bir-Hakeim Paris" },
      { id: "m-cite", name: "Metro Cité / Saint-Michel", lines: "L4 · RER B/C", type: "metro", note: "A 3 min de Notre Dame y Sainte-Chapelle", lat: 48.8552, lng: 2.3474, mapsQuery: "Metro Cite Paris" },
      { id: "m-anvers", name: "Metro Anvers (Funicular)", lines: "L2", type: "metro", note: "Acceso al funicular de Sacré-Cœur / Montmartre", lat: 48.8829, lng: 2.3447, mapsQuery: "Metro Anvers Paris" },
      { id: "m-palaisroyal", name: "Metro Palais Royal – Louvre", lines: "L1 · L7", type: "metro", note: "Entrada directa bajo el Museo del Louvre", lat: 48.8626, lng: 2.3364, mapsQuery: "Metro Palais Royal Musee du Louvre Paris" }
    ],
    "venecia": [
      { id: "v-sanzaccaria", name: "Vaporetto San Zaccaria", lines: "L1 · L2 · L4.1 · Alilaguna", type: "vaporetto", note: "A 5 min de Residenza Ca' Brighella (llegada desde aeropuerto)", lat: 45.4335, lng: 12.3426, mapsQuery: "San Zaccaria Vaporetto Venezia" },
      { id: "v-rialto", name: "Vaporetto Rialto", lines: "L1 · L2 · Alilaguna", type: "vaporetto", note: "Junto al Puente de Rialto y Fondaco dei Tedeschi", lat: 45.4375, lng: 12.3351, mapsQuery: "Rialto Vaporetto Venezia" },
      { id: "v-fnte", name: "Vaporetto Fondamente Nove", lines: "L4.1 · L4.2 · L12", type: "vaporetto", note: "A 12 min a pie del hotel · salida directa a Murano (10 min)", lat: 45.4437, lng: 12.3407, mapsQuery: "Fondamente Nove Vaporetto Venezia" },
      { id: "v-ferrovia", name: "Estación Venezia Santa Lucia", lines: "Trenes · Vaporetto L1/L2", type: "vaporetto", note: "Desde aquí sale el tren a Roma el 24 dic (10:26)", lat: 45.4411, lng: 12.3210, mapsQuery: "Venezia Santa Lucia" }
    ],
    "roma": [
      { id: "m-argentina", name: "Tranvía / Bus Largo Argentina", lines: "Tranvía 8 · Buses centro", type: "metro", note: "A 4 min de Eve Luxury Apartments · directo a Trastevere", lat: 41.8955, lng: 12.4767, mapsQuery: "Largo di Torre Argentina Roma" },
      { id: "m-barberini", name: "Metro Barberini", lines: "Línea A", type: "metro", note: "A 12 min del depto · cerca de Fontana di Trevi", lat: 41.9039, lng: 12.4888, mapsQuery: "Metro Barberini Roma" },
      { id: "m-spagna", name: "Metro Spagna", lines: "Línea A", type: "metro", note: "Junto a Plaza de España y Via Condotti", lat: 41.9061, lng: 12.4832, mapsQuery: "Metro Spagna Roma" },
      { id: "m-colosseo", name: "Metro Colosseo", lines: "Línea B", type: "metro", note: "Justo frente al Coliseo Romano", lat: 41.8914, lng: 12.4914, mapsQuery: "Metro Colosseo Roma" },
      { id: "m-ottaviano", name: "Metro Ottaviano (San Pietro)", lines: "Línea A", type: "metro", note: "A 7 min a pie de la Plaza de San Pedro (Vaticano)", lat: 41.9092, lng: 12.4581, mapsQuery: "Metro Ottaviano Roma" }
    ],
    "madrid-2": [
      { id: "m-sol", name: "Metro y Cercanías Sol", lines: "L1 · L2 · L3 · C3/C4", type: "metro", note: "A 1 min del departamento en Calle Mayor", lat: 40.4169, lng: -3.7035, mapsQuery: "Metro Sol Madrid" },
      { id: "m-opera", name: "Metro Ópera", lines: "L2 · L5 · Ramal", type: "metro", note: "A 5 min del depto · junto al Palacio Real", lat: 40.4179, lng: -3.7093, mapsQuery: "Metro Opera Madrid" },
      { id: "m-callao", name: "Metro Callao", lines: "L3 · L5", type: "metro", note: "En plena Gran Vía (luces, tiendas y teatros)", lat: 40.4202, lng: -3.7058, mapsQuery: "Metro Callao Madrid" },
      { id: "m-plazaespana", name: "Metro Plaza de España", lines: "L3 · L10", type: "metro", note: "Junto a Plaza de España y a 7 min del Templo de Debod", lat: 40.4234, lng: -3.7113, mapsQuery: "Metro Plaza de Espana Madrid" },
      { id: "m-retiro", name: "Metro Retiro / Banco de España", lines: "L2", type: "metro", note: "Junto a Puerta de Alcalá, Parque del Retiro y Museo del Prado", lat: 40.4206, lng: -3.6865, mapsQuery: "Metro Retiro Madrid" },
      { id: "m-bernabeu", name: "Metro Santiago Bernabéu", lines: "L10", type: "metro", note: "Frente al Estadio Santiago Bernabéu", lat: 40.4519, lng: -3.6907, mapsQuery: "Metro Santiago Bernabeu Madrid" }
    ]
  },

  tickets: [
    {
      id: "tkt-sagrada",
      spotIds: ["bcn-sagrada"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "15:45",
      name: "Sagrada Familia CON TORRES (Nacimiento)",
      city: "Barcelona · Lun 14 dic",
      price: "€140 (4 pers.)",
      hours: "Acceso 15:45 · Torre 16:00",
      closedNote: "Acceso por Carrer de la Marina · Llevar pasaportes · Descargar app Sagrada Familia Oficial para audioguía incluida.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 14 dic · 15:45 (Torre 16:00)",
      url: "https://sagradafamilia.org/es/tickets"
    },
    {
      id: "tkt-parkguell",
      spotIds: ["bcn-parkguell"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "09:30",
      name: "Park Güell (Zona Monumental)",
      city: "Barcelona · Mié 16 dic",
      price: "€72 (4× €18)",
      hours: "Entrada 09:30 (tolerancia 30 min)",
      closedNote: "4 entradas Generales · Llevar pasaportes · Tiempo ilimitado adentro (no se permite salir y volver a entrar).",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 16 dic · 09:30",
      url: "https://parkguell.barcelona/es"
    },
    {
      id: "tkt-versalles",
      spotIds: ["par-versalles"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "09:00",
      name: "Palacio de Versalles (Passeport + VR sin fila)",
      city: "París · Vie 18 dic",
      price: "€128 (4× €32)",
      hours: "Entrada 09:00",
      closedNote: "Incluye experiencia VR «Lumière de la liberté» · Entrada por Pavillon d'Orléans (a la izquierda de Entrada A). Tomar RER C desde Invalides ~08:05.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 18 dic · 09:00 (Pavillon d'Orléans)",
      url: "https://en.chateauversailles.fr/"
    },
    {
      id: "tkt-eiffel",
      spotIds: ["par-eiffel", "par-eiffel-dia"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "12:30",
      name: "Torre Eiffel (Cima ascensores + 8 Macarons Pierre Hermé)",
      city: "París · Sáb 19 dic",
      price: "€140,80 total",
      hours: "Entrada 12:30 (llegar 12:10)",
      closedNote: "Llegar 15–20 min antes por controles · 🎁 Retirar caja de 8 Macarons Pierre Hermé en la 2ª planta (nivel inferior) ANTES de bajar.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 19 dic · 12:30 + Macarons 2ª planta",
      url: "https://www.toureiffel.paris/es"
    },
    {
      id: "tkt-louvre",
      spotIds: ["par-louvre"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "09:00",
      name: "Museo del Louvre + 4 Audioguías",
      city: "París · Dom 20 dic",
      price: "€120 total (Diego €0)",
      hours: "Entrada 09:00",
      closedNote: "Acceso Carrusel o Pirámide · 🎧 Retirar las 4 audioguías en Planta -1 debajo de la Pirámide (junto a alas Denon y Sully). Llevar pasaportes.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 20 dic · 09:00 + 4 Audioguías",
      url: "https://www.ticketlouvre.fr/"
    },
    {
      id: "tkt-sanmarcos-torre",
      spotIds: ["ven-basilica"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "09:30",
      name: "Campanile (Torre) de San Marcos",
      city: "Venecia · Mar 22 dic",
      price: "4 entradas (€15 ad.)",
      hours: "09:30 – 10:00 (estricto ±5 min)",
      closedNote: "Subida y bajada solo por ascensor (~45 seg) · Visita ~35 min · No permiten mochilas > 40×30×20 cm.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 22 dic · 09:30 (estricto ±5 min)",
      url: "https://basilicasanmarco.skiperformance.com/"
    },
    {
      id: "tkt-venecia",
      spotIds: ["ven-basilica", "ven-ducal"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "11:00",
      name: "Basílica San Marcos + Pala d'Oro + Museo y Loggia Cavalli",
      city: "Venecia · Mar 22 dic",
      price: "4 entradas (€30 ad.)",
      hours: "11:00 – 11:30 (tolerancia ±15 min)",
      closedNote: "Complete Experience (Basílica + Pala d'Oro + Museo + Terraza Caballos) · Hombros y rodillas cubiertos · No mochilas > 40×30×20 cm.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 22 dic · 11:00",
      url: "https://basilicasanmarco.skiperformance.com/"
    },
    {
      id: "tkt-coliseo",
      spotIds: ["rom-coliseo"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "14:45",
      name: "Coliseo + Foro Romano + Palatino",
      city: "Roma · Sáb 26 dic",
      price: "€54 (3×€18 + Diego €0)",
      hours: "Coliseo 14:45 (llegar 14:30)",
      closedNote: "Entrada 1: Piazza del Colosseo > Valadier (75 min adentro) · Foro Romano y Palatino válidos 24h antes/después: hacerlos en la MAÑANA (10:30) por Via di San Gregorio! Llevar pasaportes.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 26 dic · Coliseo 14:45 (Foro en la mañana)",
      url: "https://ticketing.colosseo.it/es/categorie/singoli-1-8-persone/"
    },
    {
      id: "tkt-prado",
      spotIds: ["mad2-prado"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "10:00",
      name: "Museo Nacional del Prado + 4 Audioguías",
      city: "Madrid · Lun 28 dic",
      price: "€65 (Diego €0 + 4 audios)",
      hours: "Entrada 10:00",
      closedNote: "⚠️ Retirar entradas físicas con el localizador + pasaportes en Taquillas 1 y 2 el día de la visita · Venir sin mochila para pasar rápido · Prohibido fotos/video.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 28 dic · 10:00 (retirar en Taquillas 1 y 2)",
      url: "https://www.museodelprado.es/"
    },
    {
      id: "tkt-palacio-real",
      spotIds: ["mad2-palacio"],
      fromExcel: true,
      defaultBought: true,
      confirmedTime: "12:15",
      name: "Palacio Real + Galería Colecciones Reales + 4 Tablets",
      city: "Madrid · Mar 29 dic",
      price: "€127,08 total",
      hours: "Entrada 12:15 (Calle de Bailén)",
      closedNote: "Pase Distrito Real Esencial (incluye Galería Colecciones Reales válida ±7 días) · 🎧 Validar las 4 audioguías tablet en taquilla GVAM.",
      priority: "alta",
      excelReminder: "✅ COMPRADA · 29 dic · 12:15 + 4 Tablets GVAM",
      url: "https://www.patrimonionacional.es/"
    },
    {
      id: "tkt-notredame",
      spotIds: ["par-notredame", "par-sainte-chapelle"],
      fromExcel: true,
      defaultBought: false,
      name: "Catedral de Notre Dame (Gratis) + Sainte-Chapelle (opc.)",
      city: "París · Sáb 19 dic (mañana)",
      price: "Gratis / ~€13",
      hours: "8:00 – 19:00 aprox.",
      closedNote: "Notre Dame: sacar franja gratuita en su app oficial 48h antes (17 dic) para ir el sábado 19 temprano antes de la Torre Eiffel (12:30).",
      priority: "media",
      excelReminder: "⏳ PENDIENTE · Sacar gratis 48h antes (17 dic)",
      url: "https://www.notredamedeparis.fr/"
    },
    {
      id: "tkt-estadio",
      spotIds: ["bcn-campnou"],
      fromExcel: true,
      defaultBought: false,
      name: "Estadio FC Barcelona / Tablao Flamenco (Opcionales)",
      city: "Barcelona (16 dic) · Madrid (28 dic noche)",
      price: "€69 / ~€45",
      hours: "A elección",
      closedNote: "Opcionales si quieren sumar el Tour del Barça la tarde del 16 dic (tras Park Güell 09:30) o Tablao Flamenco (1911 / Cardamomo) la noche del 28 dic.",
      priority: "media",
      excelReminder: "⏳ OPCIONAL · Decidir si reservan",
      url: "https://www.fcbarcelona.es/es/entradas/camp-nou-experience"
    }
  ],

  days: [
    {
      dayNumber: 1,
      date: "2026-12-12",
      dateLabel: "Sáb 12 dic",
      cityId: "madrid-1",
      cityName: "Santiago → Madrid",
      title: "Despegue hacia Europa",
      summary: "Vuelo nocturno directo desde Santiago a Madrid.",
      hotelId: null,
      pace: "Viaje",
      transport: {
        type: "avion",
        label: "Vuelo LATAM LA 706 · Santiago → Madrid",
        from: "Aeropuerto Arturo Merino Benítez (SCL)",
        to: "Madrid-Barajas Intl. (MAD)",
        departure: "21:00",
        arrival: "14:55 (+1 día)",
        duration: "13h 00m · Incluye maleta 23 kg + cabina 12 kg + bolso",
        fromExcel: true
      },
      excelPlans: [
        "Vuelo Santiago → Madrid (Salida 21:00 · Duración 13h 00m)",
        "Llegar al aeropuerto 3 horas antes (18:00 aprox.)"
      ],
      spots: [],
      flexTip: "Lleven ropa cómoda en capas, calcetines, almohada de cuello y su parka a mano para aterrizar en Madrid (en diciembre hay entre 5°C y 12°C)."
    },
    {
      dayNumber: 2,
      date: "2026-12-13",
      dateLabel: "Dom 13 dic",
      cityId: "madrid-1",
      cityName: "Madrid (18 horas en la ciudad)",
      title: "Paseo del Arte, Luces de Navidad y Tapas",
      summary: "Aterrizaje 14:55, check-in en Paseo del Prado 32 y circuito a pie por el Madrid iluminado.",
      hotelId: "hotel-mora",
      pace: "Suave y festivo",
      transport: {
        type: "llegada",
        label: "Llegada a Madrid Barajas",
        from: "Vuelo desde Santiago",
        to: "Barajas Intl. (MAD)",
        departure: "—",
        arrival: "14:55",
        duration: "Taxi tarifa fija €33 (15–25 min) o Bus Express 203 a Atocha (30–45 min)",
        fromExcel: true
      },
      excelPlans: [
        "Llegada 14:55 · Alojamiento: Hotel Mora (Paseo del Prado, 32)",
        "Tarde navideña: Paseo del Prado → Cibeles → Puerta de Alcalá → Retiro → Sol → Plaza Mayor → Mercado San Miguel"
      ],
      spots: [
        {
          id: "mad1-prado-walk",
          name: "Paseo del Prado, Cibeles, Puerta de Alcalá y Retiro",
          shortLabel: "Retiro y Alcalá",
          landmarkArt: "retiro",
          metro: "Metro Estación del Arte (L1) / Banco de España (L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "3 a 10 min a pie",
          description: "15:30–17:15: Salgan del hotel frente al Prado y Jardín Botánico hacia Neptuno, Cibeles, Puerta de Alcalá y un paseo de 30 min al Palacio de Cristal en el Retiro.",
          lat: 40.4153,
          lng: -3.6845,
          mapsQuery: "Palacio de Cristal Parque del Retiro Madrid"
        },
        {
          id: "mad1-sol-mayor",
          name: "Ruta de Luces: Puerta del Sol y Mercado Navideño Plaza Mayor",
          shortLabel: "Sol y Plaza Mayor",
          landmarkArt: "sol",
          metro: "Metro Sol (L1, L2, L3)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "15 min a pie desde Retiro",
          description: "17:15–19:30: Al encenderse el alumbrado navideño, bajen por Calle de Alcalá hasta el árbol gigante de Sol y sigan por Calle Mayor al tradicional Mercado de Navidad de Plaza Mayor.",
          lat: 40.4155,
          lng: -3.7074,
          mapsQuery: "Plaza Mayor Madrid"
        },
        {
          id: "mad1-letras",
          name: "Tapas en Mercado de San Miguel y regreso por Barrio de las Letras",
          metro: "Caminando de vuelta al Hotel Mora (12 min)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "6 a 12 min a pie",
          description: "19:30+: Tapas o bocadillo de calamares junto a Plaza Mayor y vuelta tranquila por Calle de las Huertas (citas literarias en el suelo) para descansar bien antes del tren.",
          lat: 40.4143,
          lng: -3.6987,
          mapsQuery: "Barrio de las Letras Madrid"
        }
      ],
      flexTip: "Si llegan muy cansados del vuelo de 13 horas, hagan solo Retiro + cena temprana en Barrio de las Letras (a 6 min del hotel): igual volverán 3 días completos a Sol y Plaza Mayor el 27 dic."
    },
    {
      dayNumber: 3,
      date: "2026-12-14",
      dateLabel: "Lun 14 dic",
      cityId: "barcelona",
      cityName: "Madrid → Barcelona",
      title: "Tren a Barcelona, Sagrada Familia al atardecer y Paseo de Gracia",
      summary: "Desayuno con churros (08:00), tren AVE a Barcelona (09:22) y primera tarde modernista con luces navideñas.",
      hotelId: "hispanos-7",
      pace: "Moderado y mágico",
      transport: {
        type: "tren",
        label: "Tren iryo 06091 · Madrid → Barcelona",
        from: "Madrid-Puerta de Atocha",
        to: "Barcelona-Sants",
        departure: "09:22",
        arrival: "12:39",
        duration: "3h 17m · Coche 7 · Asientos 10A, 10B, 11A, 11B (llegar 30 min antes)",
        fromExcel: true
      },
      excelPlans: [
        "Tren Madrid-Barcelona (09:22 → 12:39) · Alojamiento: Hispanos 7 Suiza (⚠️ Falta pagar €94,05 impto. municipal)",
        "Tarde sugerida: Sagrada Familia (turno 15:45–16:00) + Luces en Paseo de Gracia"
      ],
      spots: [
        {
          id: "bcn-sagrada",
          name: "Basílica de la Sagrada Familia (Interior al atardecer)",
          shortLabel: "Sagrada Familia",
          landmarkArt: "sagrada",
          metro: "Metro Sagrada Família (L2, L5)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "3 min a pie",
          description: "15:45 (Torre del Nacimiento 16:00): ✅ ENTRADAS COMPRADAS (acceso por Carrer de la Marina, llevar pasaportes). Descarguen la app oficial de Sagrada Familia para escuchar la audioguía incluida.",
          lat: 41.4036,
          lng: 2.1744,
          mapsQuery: "Sagrada Familia Barcelona"
        },
        {
          id: "bcn-paseo-gracia",
          name: "Paseo de Gracia iluminado (La Pedrera y Casa Batlló)",
          shortLabel: "Casa Batlló",
          landmarkArt: "batllo",
          metro: "Metro Passeig de Gràcia (L2, L3, L4)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "15 min a pie bajando por Diagonal",
          description: "18:00–21:00: Una de las mejores iluminaciones navideñas de Europa con las fachadas de Gaudí encendidas. Si quieren entrar a una, Casa Batlló es colorida y La Pedrera destaca por su azotea.",
          lat: 41.3917,
          lng: 2.1649,
          mapsQuery: "Casa Batllo Passeig de Gracia Barcelona"
        },
        {
          id: "bcn-ciutat-comtal",
          name: "Cena de tapas en El Nacional o Eixample",
          metro: "Metro Passeig de Gràcia (L2, L3, L4)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "18 min a pie / 8 min taxi",
          description: "Espacio gastronómico cubierto precioso en Paseo de Gracia donde los 4 pueden elegir tapas, pescados o carnes al gusto.",
          lat: 41.3905,
          lng: 2.1683,
          mapsQuery: "El Nacional Barcelona"
        }
      ],
      flexTip: "Si prefieren dejar Sagrada Familia para mañana martes 15 (como estaba en la tabla inicial del Excel), hoy pueden caminar tranquilos por Avinguda de Gaudí hasta el Recinto Modernista de Sant Pau y ver las luces de Paseo de Gracia."
    },
    {
      dayNumber: 4,
      date: "2026-12-15",
      dateLabel: "Mar 15 dic",
      cityId: "barcelona",
      cityName: "Barcelona",
      title: "Corazón Histórico, Navidad en el Gótico, El Born y Ciutadella",
      summary: "Barrio Gótico y Fira de Santa Llúcia por la mañana, tapas en El Born y tarde en Parque de la Ciutadella.",
      hotelId: "hispanos-7",
      pace: "Activo con pausas",
      transport: null,
      excelPlans: [
        "Excel: Park Güell (€18), Sagrada Familia y Paseo de Gracia (flexibles entre días 14, 15 y 16)",
        "Guía detallada Día 2: Barrio Gótico + Fira de Santa Llúcia + El Born + Ciutadella y Arco de Triunfo"
      ],
      spots: [
        {
          id: "bcn-fira-santa-llucia",
          name: "Barrio Gótico, Catedral y Fira de Santa Llúcia",
          shortLabel: "Barrio Gótico",
          landmarkArt: "batllo",
          metro: "Metro Jaume I (L4 desde Verdaguer/Girona)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "15 min en metro L4",
          description: "09:30–13:00: Plaza del Rey, Pont del Bisbe, Catedral de Barcelona y el mercadillo navideño más antiguo de la ciudad (ideal para ver el Tió de Nadal y los curiosos Caganers).",
          lat: 41.3840,
          lng: 2.1762,
          mapsQuery: "Catedral de Barcelona Fira de Santa Llucia"
        },
        {
          id: "bcn-born",
          name: "Almuerzo en El Born y Basílica Santa Maria del Mar",
          metro: "Metro Jaume I (L4)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "A 5 min a pie del Barrio Gótico",
          description: "13:00–15:00: Crucen Vía Laietana hacia las calles bohemias de El Born llenas de diseño local, excelentes bares de tapas y la hermosa basílica gótica.",
          lat: 41.3851,
          lng: 2.1829,
          mapsQuery: "Basilica de Santa Maria del Mar El Born Barcelona"
        },
        {
          id: "bcn-ciutadella",
          name: "Parque de la Ciutadella y Arco de Triunfo",
          metro: "Metro Arc de Triomf (L1)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "15 min a pie de regreso al hotel",
          description: "15:30–18:00: Cascada monumental, paseo central arbolado hasta el Arco de Triunfo y regreso caminando cómodo a Sicília 255.",
          lat: 41.3881,
          lng: 2.1860,
          mapsQuery: "Parque de la Ciutadella Barcelona"
        },
        {
          id: "bcn-santpau",
          name: "Opcional cercano al hotel: Recinto Modernista de Sant Pau",
          metro: "Metro Sant Pau | Dos de Maig (L5)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "12 min a pie por Avinguda Gaudí",
          description: "Antiguo hospital modernista espectacular y menos masificado, ideal si les queda energía o prefieren un plan relajado cerca del departamento.",
          lat: 41.4117,
          lng: 2.1743,
          mapsQuery: "Recinto Modernista de Sant Pau Barcelona"
        }
      ],
      flexTip: "Compren la tarjeta T-Casual (10 viajes) en el metro de Sagrada Família: sirve para combinar metro y bus (como el V19 al Park Güell) de forma muy económica."
    },
    {
      dayNumber: 5,
      date: "2026-12-16",
      dateLabel: "Mié 16 dic",
      cityId: "barcelona",
      cityName: "Barcelona",
      title: "Park Güell, Estadio del Barça, La Boquería y Barceloneta",
      summary: "Vistas de Gaudí temprano, pasión futbolera en el Camp Nou y tarde mediterránea junto al mar.",
      hotelId: "hispanos-7",
      pace: "Flexible (ideal para repartir gustos)",
      transport: null,
      excelPlans: [
        "Park Güell (€18 · Turno 09:30 · Bus V19 directo desde cerca del hotel)",
        "Estadio FC Barcelona (€69) · Las Ramblas, Boquería y Barceloneta"
      ],
      spots: [
        {
          id: "bcn-parkguell",
          name: "Park Güell (Zona Monumental)",
          shortLabel: "Park Güell",
          landmarkArt: "parkguell",
          metro: "Bus V19 directo desde cerca del hotel (o taxi ~€10)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "12 min en Bus V19 o taxi",
          description: "09:00–11:30: Empiecen temprano (turno 09:30) para evitar multitudes. Suban en Bus V19 o taxi para evitar la cuesta, disfruten la salamandra de mosaico y la vista al mar.",
          lat: 41.4145,
          lng: 2.1527,
          mapsQuery: "Park Guell Barcelona"
        },
        {
          id: "bcn-campnou",
          name: "Estadio FC Barcelona (Spotify Camp Nou / Barça Immersive)",
          shortLabel: "Camp Nou",
          landmarkArt: "estadio",
          metro: "Metro Collblanc (L5 directa desde Sagrada Família)",
          category: "deporte",
          categoryLabel: "Deporte y Moderno",
          fromExcel: true,
          walkFromHotel: "25 min en metro L5 directo",
          description: "Museo interactivo, historia del club y mirador del estadio (€69 en Excel). ¡Panoramazo especialmente para Diego y Daniel!",
          lat: 41.3809,
          lng: 2.1228,
          mapsQuery: "Spotify Camp Nou Barcelona"
        },
        {
          id: "bcn-boqueria",
          name: "Las Ramblas y Mercado de La Boquería",
          metro: "Metro Liceu (L3)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "15 min en metro",
          description: "12:30–14:30: Almuerzo tapeando en sus barras míticas (como El Quim de la Boqueria o Bar Central), frutas frescas y jamón ibérico.",
          lat: 41.3817,
          lng: 2.1716,
          mapsQuery: "Mercado de la Boqueria Barcelona"
        },
        {
          id: "bcn-barceloneta",
          name: "Paseo Marítimo, Port Vell y La Barceloneta",
          metro: "Metro Barceloneta (L4)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "Caminando desde Colón por Rambla del Mar",
          description: "15:00–17:30: Bajar por Las Ramblas hasta Colón, cruzar la pasarela sobre el puerto y caminar plano junto al Mediterráneo con el sol de la tarde.",
          lat: 41.3784,
          lng: 2.1925,
          mapsQuery: "La Barceloneta Barcelona"
        }
      ],
      flexTip: "Día perfecto para dividirse 2 horas si quieren: quienes quieran ir al Estadio pueden hacerlo mientras los demás recorren tranquilos Las Ramblas/Boquería, y luego se juntan todos a caminar por el mar en Barceloneta."
    },
    {
      dayNumber: 6,
      date: "2026-12-17",
      dateLabel: "Jue 17 dic",
      cityId: "paris",
      cityName: "Barcelona → París",
      title: "Tren a París y primer destello nocturno de la Torre Eiffel",
      summary: "Viaje en tren de alta velocidad a París y primera salida nocturna a pasos del hotel.",
      hotelId: "tourville",
      pace: "Viaje + Paseo nocturno",
      transport: {
        type: "tren",
        label: "Tren TGV INOUI 9708 · Barcelona → París",
        from: "Barcelona-Sants",
        to: "Paris Gare de Lyon",
        departure: "09:20",
        arrival: "16:19",
        duration: "6h 59m · Coche 18 (piso alto) Club Quatre · Asientos 872, 873, 876, 877 · Etiquetar maletas",
        fromExcel: true
      },
      excelPlans: [
        "Tren a París (09:20 → 16:19) · Alojamiento: Hôtel Le Tourville (⚠️ Falta pagar €101,40 impto. municipal)",
        "Excel: Torre Eiffel + Campos Elíseos (Montmartre mejor dejarlo con luz para el Sáb 19)"
      ],
      spots: [
        {
          id: "par-invalides-ext",
          name: "Explanada de Los Inválidos iluminada",
          metro: "Metro École Militaire (L8) / Invalides",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "17:45: Apenas dejen las maletas, salgan a admirar la cúpula dorada de Los Inválidos iluminada a metros del hotel.",
          lat: 48.8566,
          lng: 2.3127,
          mapsQuery: "Hotel des Invalides Paris"
        },
        {
          id: "par-eiffel",
          name: "Torre Eiffel iluminada (Campo de Marte / Trocadero)",
          shortLabel: "Torre Eiffel",
          landmarkArt: "eiffel",
          metro: "Metro École Militaire (L8) / Bir-Hakeim (L6)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "12–15 min a pie",
          description: "18:30: Primer encuentro con la Torre Eiffel de noche. ¡A cada hora en punto centellea durante 5 minutos! Pueden verla desde el Campo de Marte o cruzar al Trocadero.",
          lat: 48.8584,
          lng: 2.2945,
          mapsQuery: "Torre Eiffel Paris"
        },
        {
          id: "par-ruecler",
          name: "Cena de bienvenida en Brasserie Le Tourville, Rue Cler o Rue Saint-Dominique",
          metro: "Metro École Militaire (L8)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "2 a 5 min a pie",
          description: "20:30: Calles encantadoras del Distrito 7 a pasos del hotel para probar sopa de cebolla, crêpes o bistró francés clásico sin tomar metro.",
          lat: 48.8568,
          lng: 2.3060,
          mapsQuery: "Rue Cler Paris"
        }
      ],
      flexTip: "Como el tren dura 7 horas y llegan a las 16:19 ya casi de noche, esta ruta a pie alrededor del hotel les da el mayor impacto visual con el menor cansancio."
    },
    {
      dayNumber: 7,
      date: "2026-12-18",
      dateLabel: "Vie 18 dic",
      cityId: "paris",
      cityName: "París",
      title: "Palacio de Versalles, Campos Elíseos y Arco del Triunfo",
      summary: "Mañana real en Versalles (RER C directo desde Invalides) y atardecer navideño en Campos Elíseos.",
      hotelId: "tourville",
      pace: "Excursión + Luces navideñas",
      transport: {
        type: "tren",
        label: "Tren RER C a Versalles",
        from: "Invalides (a 8 min a pie del hotel)",
        to: "Versailles Château – Rive Gauche",
        departure: "08:15 aprox. (cada 15 min)",
        arrival: "08:45",
        duration: "30 min directo",
        fromExcel: false
      },
      excelPlans: [
        "Excel (intercambiable Vie 18 / Sáb 19): Palacio de Versalles (€42 · 09:00–13:00)",
        "Tarde: Campos Elíseos iluminados + Atardecer en Arco del Triunfo (16:30–17:00)"
      ],
      spots: [
        {
          id: "par-versalles",
          name: "Palacio de Versalles y Galería de los Espejos",
          shortLabel: "Versalles",
          landmarkArt: "versalles",
          metro: "RER C directo desde Invalides (30 min)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "30 min en RER C",
          description: "09:00–13:00: ✅ ENTRADAS COMPRADAS (Passeport + VR «Lumière de la liberté» sin fila). Acceso por Pavillon d'Orléans (a la izquierda de Entrada A). Tomar RER C en Invalides ~08:05.",
          lat: 48.8049,
          lng: 2.1204,
          mapsQuery: "Chateau de Versailles"
        },
        {
          id: "par-campos",
          name: "Campos Elíseos con luces de Navidad",
          shortLabel: "Campos Elíseos",
          landmarkArt: "arco",
          metro: "Metro Franklin D. Roosevelt (L1, L9)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "Regreso en RER C a Invalides",
          description: "14:30–16:30: Almuerzo rápido al volver de Versalles y caminata por los árboles decorados con millones de luces LED navideñas.",
          lat: 48.8698,
          lng: 2.3075,
          mapsQuery: "Avenue des Champs-Elysees Paris"
        },
        {
          id: "par-arco",
          name: "Atardecer desde la terraza del Arco del Triunfo",
          shortLabel: "Arco del Triunfo",
          landmarkArt: "arco",
          metro: "Metro Charles de Gaulle–Étoile (L1, L2, L6)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "10 min en taxi o metro",
          description: "16:30–17:30: Subir justo antes de que caiga el sol (~17:00) para ver las 12 avenidas en estrella iluminadas y la Torre Eiffel al fondo.",
          lat: 48.8738,
          lng: 2.2950,
          mapsQuery: "Arc de Triomphe Paris"
        }
      ],
      flexTip: "Ojo: el Arco del Triunfo tiene escaleras de caracol (~280 peldaños, aunque existe ascensor para quien necesite asistencia). Si prefieren no subir, la vista desde la avenida y el puente Alejandro III es igual de espectacular."
    },
    {
      dayNumber: 8,
      date: "2026-12-19",
      dateLabel: "Sáb 19 dic",
      cityId: "paris",
      cityName: "París",
      title: "Notre Dame, Sainte-Chapelle, Torre Eiffel de día y Montmartre",
      summary: "Mañana histórica en la Isla de la Cité, subida a la Torre Eiffel al mediodía y tarde bohemia en Montmartre.",
      hotelId: "tourville",
      pace: "Completo (usar bus/funicular)",
      transport: null,
      excelPlans: [
        "Excel: Catedral de Notre Dame (reserva gratuita 48h antes) + Basílica de Sacré-Cœur (Montmartre)",
        "Guía detallada: Sainte-Chapelle + Subida Torre Eiffel (12:30) + Montmartre al atardecer"
      ],
      spots: [
        {
          id: "par-notredame",
          name: "Catedral de Notre Dame (recién restaurada)",
          shortLabel: "Notre Dame",
          landmarkArt: "notredame",
          metro: "Metro Cité (L4) / Saint-Michel (RER C)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "15 min en taxi o metro",
          description: "08:30–10:30: Recién reabierta por completo. Reserven la franja gratuita en la app oficial de Notre-Dame 48 horas antes para entrar sin fila larga.",
          lat: 48.8530,
          lng: 2.3499,
          mapsQuery: "Cathedrale Notre-Dame de Paris"
        },
        {
          id: "par-sainte-chapelle",
          name: "Sainte-Chapelle (Vitrales góticos)",
          metro: "Metro Cité (L4)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "A 4 min a pie de Notre Dame",
          description: "10:30–11:45: A pasos de Notre Dame, famosa por sus 15 ventanales góticos medievales impresionantes (requiere entrada con hora fija).",
          lat: 48.8554,
          lng: 2.3450,
          mapsQuery: "Sainte-Chapelle Paris"
        },
        {
          id: "par-eiffel-dia",
          name: "Subida a la Torre Eiffel de día y almuerzo en Distrito 7",
          shortLabel: "Torre Eiffel",
          landmarkArt: "eiffel",
          metro: "Bus 72 directo bordeando el Sena desde Isla de la Cité",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "12 min a pie",
          description: "12:30–15:30: ✅ ENTRADAS COMPRADAS a la Cima por ascensores (llegar 12:10 por seguridad). 🎁 Incluye caja de 8 Macarons Pierre Hermé: retirar en 2ª planta (nivel inferior) ANTES de bajar.",
          lat: 48.8584,
          lng: 2.2945,
          mapsQuery: "Torre Eiffel Paris"
        },
        {
          id: "par-sacrecoeur",
          name: "Montmartre, Sacré-Cœur y Place du Tertre",
          shortLabel: "Sacré-Cœur",
          landmarkArt: "sacrecoeur",
          metro: "Metro Anvers (L2) + Funicular de Montmartre",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "20 min en taxi/Uber",
          description: "16:30+: TIP CÓMODO: Suban en el funicular (usa boleto de metro) para evitar los 220 escalones. Atardecer en las escalinatas, pintores y bistró bohemio en Abbesses.",
          lat: 48.8867,
          lng: 2.3431,
          mapsQuery: "Basilique du Sacre-Coeur de Montmartre Paris"
        }
      ],
      flexTip: "Si prefieren un sábado más tranquilo, pueden cambiar la subida a la Torre Eiffel por un paseo sin prisa por el barrio de Le Marais y la Plaza de los Vosgos (muy cerca de Notre Dame)."
    },
    {
      dayNumber: 9,
      date: "2026-12-20",
      dateLabel: "Dom 20 dic",
      cityId: "paris",
      cityName: "París",
      title: "Museo del Louvre, Mercado de Tullerías, Galeries Lafayette y Sena",
      summary: "Obras maestras en el Louvre, ambiente navideño al mediodía y broche de oro navegando por el Sena.",
      hotelId: "tourville",
      pace: "Moderado y disfrutable",
      transport: null,
      excelPlans: [
        "Excel: Museo del Louvre (€32 · bloque 09:00) + Caminata / Crucero por el Sena",
        "Guía detallada: Mercado Navideño de Tullerías + Galeries Lafayette (árbol gigante) + Crucero 17:30"
      ],
      spots: [
        {
          id: "par-louvre",
          name: "Museo del Louvre",
          shortLabel: "Louvre",
          landmarkArt: "louvre",
          metro: "Metro Palais Royal – Musée du Louvre (L1, L7)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "15 min en metro L8+L1 o taxi",
          description: "09:00–12:30: ✅ ENTRADAS COMPRADAS + 4 Audioguías (acceso Carrusel o Pirámide, llevar pasaportes). Retirar audioguías en Planta -1 debajo de la Pirámide (junto a alas Denon y Sully).",
          lat: 48.8606,
          lng: 2.3376,
          mapsQuery: "Musee du Louvre Paris"
        },
        {
          id: "par-tullerias",
          name: "Mercado de Navidad en Jardín de las Tullerías",
          metro: "Metro Tuileries (L1)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "Justo al salir del Louvre",
          description: "12:30–14:30: Almuerzo entretenido en 'La Magie de Noël' probando raclette, tartiflette, crêpes y vino caliente especiado (vin chaud).",
          lat: 48.8635,
          lng: 2.3275,
          mapsQuery: "Jardin des Tuileries Paris"
        },
        {
          id: "par-galeries",
          name: "Ópera Garnier y Galeries Lafayette (Árbol de Navidad)",
          metro: "Metro Chaussée d'Antin – La Fayette (L7, L9)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "12 min a pie desde Tullerías",
          description: "15:00–16:45: Admiren el gigantesco árbol navideño suspendido bajo la cúpula art nouveau, sus vitrinas animadas y suban gratis a la terraza panorámica.",
          lat: 48.8738,
          lng: 2.3320,
          mapsQuery: "Galeries Lafayette Haussmann Paris"
        },
        {
          id: "par-sena",
          name: "Caminata o Crucero nocturno por el Sena (Bateaux Parisiens)",
          metro: "Muelle junto a la Torre Eiffel o Pont de l'Alma",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "10–12 min a pie desde el hotel",
          description: "17:30–18:45: Barco panorámico de 1 hora calefaccionado (billete abierto, no exige hora fija) para despedir París viendo todos los monumentos iluminados desde el río.",
          lat: 48.8615,
          lng: 2.2932,
          mapsQuery: "Bateaux Parisiens Port de la Bourdonnais Paris"
        }
      ],
      flexTip: "El crucero desde Port de la Bourdonnais (a los pies de la Torre Eiffel) los deja a 12 minutos caminando del hotel para ir directo a cenar y descansar."
    },
    {
      dayNumber: 10,
      date: "2026-12-21",
      dateLabel: "Lun 21 dic",
      cityId: "venecia",
      cityName: "París → Venecia",
      title: "Desayuno en Rue Cler, vuelo a Venecia y magia nocturna",
      summary: "Croissants de despedida en París, vuelo a Venecia y primer paseo nocturno por San Marcos y Rialto.",
      hotelId: "ca-brighella",
      pace: "Viaje + Paseo nocturno",
      transport: {
        type: "avion",
        label: "Vuelo easyJet U24957 · París → Venecia",
        from: "Paris Orly Airport (ORY)",
        to: "Venice Marco Polo Airport (VCE)",
        departure: "14:05",
        arrival: "15:45",
        duration: "1h 40m · 4× maleta 23 kg incluidas · Hacer check-in online (salir del hotel 11:00)",
        fromExcel: true
      },
      excelPlans: [
        "Vuelo a Venecia (14:05 Orly → 15:45 Marco Polo) · Alojamiento: Residenza Ca' Brighella",
        "⚠️ Llevar €300 efectivo (garantía reembolsable) + €48 impto. municipal · Caminata por Venecia"
      ],
      spots: [
        {
          id: "ven-sanmarcos-noche",
          name: "Plaza San Marcos iluminada con árbol de Navidad",
          shortLabel: "San Marcos",
          landmarkArt: "sanmarcos",
          metro: "Vaporetto San Zaccaria (Alilaguna Azul / Arancio)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "17:30–19:00: Sin multitudes del verano, la plaza iluminada con su gran árbol de Navidad y música de cafés clásicos bajo los pórticos es inolvidable.",
          lat: 45.4342,
          lng: 12.3388,
          mapsQuery: "Piazza San Marco Venezia"
        },
        {
          id: "ven-rialto",
          name: "Paseo por Le Mercerie hasta Puente de Rialto de noche",
          shortLabel: "Puente Rialto",
          landmarkArt: "rialto",
          metro: "Vaporetto Rialto (L1, L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "10 min a pie",
          description: "19:00–20:30: Cruzar el puente más famoso del Gran Canal viendo las góndolas descansando y los reflejos navideños en el agua.",
          lat: 45.4380,
          lng: 12.3359,
          mapsQuery: "Ponte di Rialto Venezia"
        },
        {
          id: "ven-cicchetti",
          name: "Cena de bienvenida en bacaro veneciano (Cicchetti + Ombra)",
          metro: "Cerca de Rialto o Castello",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "5 a 10 min a pie",
          description: "20:30: Taberna tradicional veneciana para probar cicchetti (tapas locales), pasta o risotto en ambiente acogedor.",
          lat: 45.4362,
          lng: 12.3450,
          mapsQuery: "Bacaro Castello Venezia"
        }
      ],
      flexTip: "En Venecia en diciembre anochece a las 16:30 y hace frío húmedo: abriguen bien cuello, manos y pies antes de salir a caminar de noche."
    },
    {
      dayNumber: 11,
      date: "2026-12-22",
      dateLabel: "Mar 22 dic",
      cityId: "venecia",
      cityName: "Venecia",
      title: "Esplendor de San Marcos, Palacio Ducal y atardecer en Dorsoduro",
      summary: "Mañana en los grandes monumentos de San Marcos y tarde fotogénica cruzando el Puente de la Academia.",
      hotelId: "ca-brighella",
      pace: "Moderado y caminable",
      transport: null,
      excelPlans: [
        "Excel: Plaza San Marcos, Basílica y Palacio Ducal (y Murano, ideal mañana Mié 23 o hoy)",
        "Guía detallada: Basílica (09:30) + Palacio Ducal (11:00) + Puente Academia (16:15) y Dorsoduro"
      ],
      spots: [
        {
          id: "ven-basilica",
          name: "Basílica de San Marcos (con Museo y Terraza de los Caballos)",
          shortLabel: "San Marcos",
          landmarkArt: "sanmarcos",
          metro: "Vaporetto San Zaccaria / San Marco (L1, L2)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "09:30 Torre (Campanile, ascensor, ±5 min estricto) y 11:00 Basílica Complete Experience (Pala d'Oro + Museo + Loggia dei Cavalli). ✅ AMBAS COMPRADAS. No mochilas > 40×30×20 cm.",
          lat: 45.4345,
          lng: 12.3397,
          mapsQuery: "Basilica di San Marco Venezia"
        },
        {
          id: "ven-ducal",
          name: "Palacio Ducal y Puente de los Suspiros",
          metro: "Vaporetto San Marco / San Zaccaria",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "11:00–13:00: Salones fastuosos climatizados (ideal si hace frío afuera) y cruce interior por el famoso Puente de los Suspiros hacia las antiguas prisiones.",
          lat: 45.4337,
          lng: 12.3404,
          mapsQuery: "Palazzo Ducale Venezia"
        },
        {
          id: "ven-florian",
          name: "Pausa en Café Florian o almuerzo local en Castello",
          metro: "A 3 min de San Marcos",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "3–5 min a pie",
          description: "13:00–14:30: Aléjense 2 calles hacia Castello para almorzar auténtico a buen precio, o dense el gusto de un cappuccino en el Café Florian (1720).",
          lat: 45.4337,
          lng: 12.3380,
          mapsQuery: "Caffe Florian Venezia"
        },
        {
          id: "ven-dorsoduro",
          name: "Puente de la Academia (atardecer 16:15) y Barrio Dorsoduro",
          shortLabel: "Dorsoduro",
          landmarkArt: "rialto",
          metro: "Vaporetto Accademia (L1, L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "15 min a pie o Vaporetto L1",
          description: "14:30–19:00: La postal más famosa de Venecia con la Basílica Santa Maria della Salute al fondo, paseo junto a Peggy Guggenheim y Spritz en Campo Santa Margherita.",
          lat: 45.4317,
          lng: 12.3289,
          mapsQuery: "Ponte dell'Accademia Venezia"
        }
      ],
      flexTip: "Si prefieren descansar las piernas a la vuelta desde Dorsoduro, tomen el Vaporetto Línea 1 por el Gran Canal de regreso a San Zaccaria: es un paseo panorámico cubierto y abrigado."
    },
    {
      dayNumber: 12,
      date: "2026-12-23",
      dateLabel: "Mié 23 dic",
      cityId: "venecia",
      cityName: "Venecia (Murano y Rincones)",
      title: "Isla de Murano, Cannaregio, Acqua Alta y Paseo en Góndola",
      summary: "Mañana artesanal en Murano (a 10 min en barco), canales tranquilos de Cannaregio y góndola al atardecer.",
      hotelId: "ca-brighella",
      pace: "Flexible y fotogénico",
      transport: null,
      excelPlans: [
        "Excel: Murano + Paseo en Góndola (€90 oficial por 30 min en efectivo, hasta 5 personas)",
        "Guía detallada: Cannaregio + Librería Acqua Alta + Scala del Bovolo + Terraza Fondaco (16:00)"
      ],
      spots: [
        {
          id: "ven-murano",
          name: "Isla de Murano (maestros del vidrio soplado)",
          shortLabel: "Murano",
          landmarkArt: "burano",
          metro: "Vaporetto L4.1 / L4.2 desde Fondamente Nove (10 min)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "12 min a pie a Fondamente Nove + 10 min barco",
          description: "09:00–11:30: Bajar en Murano Colonna o Faro, ver demostración en vivo junto a los hornos (¡se entra en calor!), Fondamenta dei Vetrai y Basílica Santa María y San Donato.",
          lat: 45.4586,
          lng: 12.3568,
          mapsQuery: "Murano Colonna Venezia"
        },
        {
          id: "ven-cannaregio",
          name: "Almuerzo en Cannaregio (Fondamenta Misericordia y Ghetto)",
          metro: "Vaporetto Madonna dell'Orto / Fondamente Nove",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "De vuelta desde Murano",
          description: "12:00–14:00: El barrio más genuino y local de Venecia, con restaurantes a la orilla del canal y el Ghetto Judío más antiguo del mundo.",
          lat: 45.4448,
          lng: 12.3292,
          mapsQuery: "Fondamenta della Misericordia Venezia"
        },
        {
          id: "ven-acqua-alta",
          name: "Librería Acqua Alta y Scala Contarini del Bovolo",
          metro: "Caminando hacia el centro",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "6 min a pie del hotel",
          description: "14:00–15:30: Libros apilados en góndolas y bañeras (¡les encantará a los 4!) y la escondida escalera de caracol gótico-renacentista.",
          lat: 45.4380,
          lng: 12.3422,
          mapsQuery: "Libreria Acqua Alta Venezia"
        },
        {
          id: "ven-fondaco",
          name: "Mirador gratuito T Fondaco dei Tedeschi (16:00) y Paseo en Góndola",
          shortLabel: "Góndola / Mirador",
          landmarkArt: "rialto",
          metro: "Vaporetto Rialto (L1, L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "8–10 min a pie",
          description: "16:00–17:30: Terraza panorámica sobre el Gran Canal (reservar gratis 21 días antes = 2 dic) y broche de oro en Góndola (€90 tarifa oficial diurna en efectivo hasta las 19:00, no contratar por internet).",
          lat: 45.4381,
          lng: 12.3364,
          mapsQuery: "T Fondaco dei Tedeschi Venezia"
        }
      ],
      flexTip: "Si compran el pase ACTV de 24h (o billetes sencillos si solo van a Murano), pueden subirse a cualquier vaporetto para entrar en calor. Opcional: si tienen energía extra, desde Murano salen barcos a Burano (casas de colores)."
    },
    {
      dayNumber: 13,
      date: "2026-12-24",
      dateLabel: "Jue 24 dic",
      cityId: "roma",
      cityName: "Venecia → Roma (Nochebuena)",
      title: "Tren a Roma y Nochebuena iluminada junto al Panteón",
      summary: "Llegada a Roma 14:30 y caminata navideña por Panteón, Fontana di Trevi y Plaza de España.",
      hotelId: "eve-pantheon",
      pace: "Viaje + Nochebuena especial",
      transport: {
        type: "tren",
        label: "Tren Frecciarossa 9413 · Venecia → Roma",
        from: "Venezia Santa Lucia",
        to: "Roma Termini",
        departure: "10:26",
        arrival: "14:30",
        duration: "4h 04m · Coche 5 · Asientos 17A, 17B, 18A, 18B (salir del hotel ~08:45)",
        fromExcel: true
      },
      excelPlans: [
        "Tren a Roma (10:26 → 14:30) · Alojamiento: Eve Luxury Apartments (⚠️ Falta pagar €72 impto. municipal)",
        "Excel: Caminata por Fontana di Trevi y Panteón (Nota: Coliseo conviene el Sáb 26 a las 09:00 porque hoy llegan a las 14:30)"
      ],
      spots: [
        {
          id: "rom-panteon",
          name: "Panteón de Roma e Iglesia Sant'Ignazio (a pasos del depto)",
          shortLabel: "Panteón",
          landmarkArt: "panteon",
          metro: "Tranvía/Bus Largo Argentina (4 min)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "2 min a pie",
          description: "16:30: Apenas hagan check-in, salen a la puerta y tienen el Panteón iluminado. A la vuelta está la iglesia de Sant'Ignazio di Loyola (su techo 3D es increíble y ofrece Misa del Gallo).",
          lat: 41.8986,
          lng: 12.4768,
          mapsQuery: "Pantheon Roma"
        },
        {
          id: "rom-trevi",
          name: "Fontana di Trevi iluminada",
          shortLabel: "Fontana Trevi",
          landmarkArt: "trevi",
          metro: "Metro Barberini (Línea A, 6 min)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "7–8 min a pie",
          description: "17:30: Verla iluminada con las luces navideñas de Via del Corso y lanzar la moneda en Nochebuena.",
          lat: 41.9009,
          lng: 12.4833,
          mapsQuery: "Fontana di Trevi Roma"
        },
        {
          id: "rom-espana",
          name: "Plaza de España y vitrinas navideñas de Via Condotti",
          metro: "Metro Spagna (Línea A)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "12 min a pie",
          description: "18:30: Escalinata barroca y calles de moda vestidas de fiesta antes de la cena.",
          lat: 41.9057,
          lng: 12.4823,
          mapsQuery: "Piazza di Spagna Roma"
        },
        {
          id: "rom-cena-24",
          name: "Cena de Nochebuena (Vigilia) — ¡RESERVAR CON SEMANAS!",
          metro: "Zona Panteón / Campo de' Fiori",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "3–8 min a pie",
          description: "20:00: En Italia el 70% de los restaurantes cierra el 24 dic o pide reserva anticipada (usar TheFork o Quandoo en octubre/noviembre). Opcional 23:30: Misa del Gallo.",
          lat: 41.8956,
          lng: 12.4722,
          mapsQuery: "Campo de' Fiori Roma"
        }
      ],
      flexTip: "Como llegan a Termini a las 14:30 y oscurece a las 16:40, el Coliseo ya no alcanza hoy: queda perfecto para el sábado 26 a las 09:00 con luz de mañana."
    },
    {
      dayNumber: 14,
      date: "2026-12-25",
      dateLabel: "Vie 25 dic",
      cityId: "roma",
      cityName: "Roma (FERIADO · Navidad)",
      title: "Navidad en el Vaticano (Urbi et Orbi) y tarde en Trastevere",
      summary: "Día festivo a pie: Bendición del Papa al mediodía, almuerzo navideño y encanto bohemio en Trastevere.",
      hotelId: "eve-pantheon",
      pace: "Caminata libre y festiva",
      transport: null,
      excelPlans: [
        "FERIADO NAVIDAD: Coliseo y Museos Vaticanos CERRADOS (Museos Vaticanos cierran 25 y 26 dic)",
        "Excel + Guía: Bendición Urbi et Orbi en Plaza San Pedro (12:00, GRATIS) + Trastevere + opcional Concierto Gospel"
      ],
      spots: [
        {
          id: "rom-santangelo",
          name: "Paseo por el Tíber y Castel Sant'Angelo",
          metro: "Caminando plano desde el Panteón",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "12 min a pie",
          description: "10:30: Caminata preciosa cruzando el Puente de los Ángeles rumbo al Vaticano (el transporte público el 25 dic opera reducido hasta mediodía).",
          lat: 41.9031,
          lng: 12.4663,
          mapsQuery: "Castel Sant'Angelo Roma"
        },
        {
          id: "rom-sanpedro",
          name: "Plaza de San Pedro: Bendición Urbi et Orbi del Papa (12:00)",
          shortLabel: "Vaticano",
          landmarkArt: "vaticano",
          metro: "Metro Ottaviano (Línea A)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "22 min a pie plano",
          description: "11:00–12:45: Acceso GRATUITO sin entrada (llegar 10:45–11:00 por controles). Árbol de Navidad gigante, pesebre monumental y bendición navideña desde el balcón.",
          lat: 41.9022,
          lng: 12.4573,
          mapsQuery: "Piazza San Pietro Vaticano"
        },
        {
          id: "rom-trastevere",
          name: "Almuerzo navideño reservado y atardecer en Trastevere",
          metro: "Tranvía 8 desde Largo Argentina",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "15 min a pie",
          description: "13:30–17:30: Trattoria tradicional (reservar antes: Cappelletti in brodo o Cacio e Pepe) y paseo sin apuro por las calles adoquinadas y tranquilas de Trastevere.",
          lat: 41.8897,
          lng: 12.4694,
          mapsQuery: "Santa Maria in Trastevere Roma"
        },
        {
          id: "rom-gospel",
          name: "Opcional 17:30: Concierto Gospel de Navidad (Harlem Gospel Choir)",
          metro: "Taxi desde el centro (~15 min)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "15 min en taxi",
          description: "Plan estrella navideño de los romanos en el Auditorium Parco della Musica (entradas anticipadas en TicketOne).",
          lat: 41.9293,
          lng: 12.4744,
          mapsQuery: "Auditorium Parco della Musica Roma"
        }
      ],
      flexTip: "Dato importante del Excel: como los Museos Vaticanos y la Capilla Sixtina cierran tanto el 25 como el 26 dic, no intenten comprar entradas para ellos; disfruten la Plaza de San Pedro, el Pesebre y la Bendición Urbi et Orbi."
    },
    {
      dayNumber: 15,
      date: "2026-12-26",
      dateLabel: "Sáb 26 dic",
      cityId: "roma",
      cityName: "Roma (FERIADO · San Esteban)",
      title: "Roma Imperial: Coliseo, Foro Romano y Mercado de Piazza Navona",
      summary: "El gran día arqueológico (Coliseo ABIERTO el 26 dic) y última tarde festiva en Piazza Navona.",
      hotelId: "eve-pantheon",
      pace: "Activo",
      transport: null,
      excelPlans: [
        "FERIADO SAN ESTEBAN: Coliseo, Foro Romano y Palatino ABIERTOS (09:00 · Diego 13 años GRATIS Under 18)",
        "Tarde: Barrio Monti + Piazza Venezia + Mercado Navideño de Piazza Navona"
      ],
      spots: [
        {
          id: "rom-coliseo",
          name: "Coliseo Romano, Foro Romano y Monte Palatino",
          shortLabel: "Coliseo",
          landmarkArt: "coliseo",
          metro: "Metro Colosseo (Línea B)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "18–20 min a pie o 7 min taxi",
          description: "14:45 Coliseo (✅ COMPRADAS · llegar 14:30 a Entrada 1: Piazza del Colosseo > Valadier, llevar pasaportes). ¡TIP CLAVE! Como el Coliseo es a las 14:45, hagan el Foro Romano y Palatino en la MAÑANA (10:30, entrada Via di San Gregorio) con luz natural, almuercen en Monti y entren al Coliseo a las 14:45.",
          lat: 41.8902,
          lng: 12.4922,
          mapsQuery: "Colosseo Roma"
        },
        {
          id: "rom-monti",
          name: "Almuerzo en Barrio Monti (pizza al taglio o trattoria)",
          metro: "Metro Cavour (Línea B)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "A 5 min a pie del Coliseo",
          description: "13:00–14:45: Barrio pintoresco justo detrás del Foro Romano para descansar las piernas y comer riquísimo.",
          lat: 41.8950,
          lng: 12.4905,
          mapsQuery: "Rione Monti Roma"
        },
        {
          id: "rom-venezia",
          name: "Piazza Venezia, Vittoriano y Gran Árbol de Navidad",
          metro: "Caminando por Via dei Fori Imperiali",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "8 min a pie del depto",
          description: "15:00–16:15: Monumento a Víctor Manuel II y el gran árbol navideño de Roma (pueden subir en ascensor panorámico a la terraza si quieren).",
          lat: 41.8947,
          lng: 12.4829,
          mapsQuery: "Altare della Patria Piazza Venezia Roma"
        },
        {
          id: "rom-navona",
          name: "Mercado Navideño de Piazza Navona y Café Tazza d'Oro",
          shortLabel: "Piazza Navona",
          landmarkArt: "trevi",
          metro: "A 5 min a pie del depto",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "5 min a pie",
          description: "16:30–20:00: Puestos navideños tradicionales, carrusel antiguo, dulces italianos y la bruja Befana. De pasada, café en grano en Tazza d'Oro (a 2 min del depto).",
          lat: 41.8992,
          lng: 12.4731,
          mapsQuery: "Piazza Navona Roma"
        }
      ],
      flexTip: "Dejen reservado un transfer privado (Welcome Pickups) o taxi oficial tarifa fija (€55) para mañana domingo a las 07:00 en la puerta de Via del Seminario 106 rumbo a Fiumicino."
    },
    {
      dayNumber: 16,
      date: "2026-12-27",
      dateLabel: "Dom 27 dic",
      cityId: "madrid-2",
      cityName: "Roma → Madrid",
      title: "Regreso a Madrid, Mercado de San Miguel y Luces de Gran Vía",
      summary: "Vuelo matutino a Madrid y tarde navideña saliendo desde Calle Mayor.",
      hotelId: "puerta-del-sol",
      pace: "Viaje + Paseo navideño",
      transport: {
        type: "avion",
        label: "Vuelo Ryanair FR5316 · Roma → Madrid",
        from: "Roma Fiumicino (FCO)",
        to: "Madrid-Barajas Intl. (MAD)",
        departure: "09:25",
        arrival: "12:00",
        duration: "2h 35m · 4× maleta 23 kg + bolso bajo asiento (40×30×20) · Check-in online obligatorio",
        fromExcel: true
      },
      excelPlans: [
        "Vuelo a Madrid (09:25 → 12:00) · Alojamiento: Puerta del Sol, Calle Mayor",
        "Tarde: Mercado San Miguel + Plaza Mayor + Puerta del Sol + Luces de Gran Vía (18:00)"
      ],
      spots: [
        {
          id: "mad2-sanmiguel",
          name: "Almuerzo de bienvenida en Mercado de San Miguel",
          metro: "Metro Sol (L1, L2, L3)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "14:00–15:30: Justo al lado de Calle Mayor. Jamón ibérico, croquetas, quesos y aceitunas en el histórico mercado de hierro.",
          lat: 40.4154,
          lng: -3.7090,
          mapsQuery: "Mercado de San Miguel Madrid"
        },
        {
          id: "mad2-plazamayor",
          name: "Mercado Navideño de Plaza Mayor y Puerta del Sol",
          shortLabel: "Plaza Mayor",
          landmarkArt: "sol",
          metro: "Metro Sol (L1, L2, L3)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "1 a 3 min a pie",
          description: "15:30–17:30: Mercado navideño, Kilómetro Cero, Oso y el Madroño y el árbol gigante de Sol.",
          lat: 40.4155,
          lng: -3.7074,
          mapsQuery: "Plaza Mayor Madrid"
        },
        {
          id: "mad2-granvia",
          name: "Atardecer y Luces de Navidad en Gran Vía (Callao a Metrópolis)",
          metro: "Metro Callao (L3, L5)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "7 min a pie",
          description: "17:30–20:00: A las 18:00 se encienden las luces navideñas. Cena clásica de bocadillo de calamares en La Campana o tapas en Casa Labra.",
          lat: 40.4202,
          lng: -3.7058,
          mapsQuery: "Gran Via Callao Madrid"
        }
      ],
      flexTip: "Como madrugaron en Roma, aprovechen que el departamento está a 2 minutos de todo para subir a descansar un rato antes de salir a ver las luces de las 18:00."
    },
    {
      dayNumber: 17,
      date: "2026-12-28",
      dateLabel: "Lun 28 dic",
      cityId: "madrid-2",
      cityName: "Madrid",
      title: "Museo del Prado, Retiro, Barrio de las Letras y Tablao Flamenco",
      summary: "Mañana de arte universal y parques, descanso a media tarde y noche inolvidable de flamenco.",
      hotelId: "puerta-del-sol",
      pace: "Equilibrado y cultural",
      transport: null,
      excelPlans: [
        "Guía detallada Día 28: Museo del Prado (10:00) + Retiro y Puerta de Alcalá + Barrio de las Letras + Tablao Flamenco (20:30/21:00)"
      ],
      spots: [
        {
          id: "mad2-prado",
          name: "Museo Nacional del Prado (Velázquez, Goya, El Bosco)",
          shortLabel: "Museo Prado",
          landmarkArt: "prado",
          metro: "Metro Banco de España (L2) / Estación del Arte (L1)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "14 min a pie",
          description: "10:00–12:00: ✅ COMPRADAS + 4 Audioguías. ⚠️ Retirar entradas físicas con el localizador + pasaportes en Taquillas 1 y 2. Venir sin mochila para acceso rápido; no fotos ni video.",
          lat: 40.4138,
          lng: -3.6921,
          mapsQuery: "Museo Nacional del Prado Madrid"
        },
        {
          id: "mad2-retiro",
          name: "Parque del Retiro, Palacio de Cristal y Puerta de Alcalá",
          shortLabel: "Retiro",
          landmarkArt: "retiro",
          metro: "Metro Retiro (L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "18 min a pie",
          description: "12:00–14:00: Subir desde el Prado por calle Felipe IV para pasear junto al Estanque Grande y el Palacio de Cristal.",
          lat: 40.4136,
          lng: -3.6820,
          mapsQuery: "Palacio de Cristal del Retiro Madrid"
        },
        {
          id: "mad2-flamenco",
          name: "Noche de Tablao Flamenco (1911 / Cardamomo / Corral de la Morería)",
          shortLabel: "Tablao Flamenco",
          landmarkArt: "sol",
          metro: "Metro Sol / Sevilla / Antón Martín",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "8–10 min a pie",
          description: "20:30 o 21:00: Reserven espectáculo + consumición (y cenen tapas antes/después en Barrio de las Letras). Opciones top cerca del depto: Tablao Flamenco 1911 (Plaza Santa Ana), Cardamomo (Echegaray), Corral de la Morería o Torres Bermejas.",
          lat: 40.4148,
          lng: -3.7008,
          mapsQuery: "Tablao Flamenco 1911 Plaza Santa Ana Madrid"
        },
        {
          id: "mad2-bernabeu",
          name: "Opcional deporte: Tour Estadio Santiago Bernabéu",
          shortLabel: "Bernabéu",
          landmarkArt: "estadio",
          metro: "Metro Santiago Bernabéu (L10)",
          category: "deporte",
          categoryLabel: "Deporte y Moderno",
          fromExcel: false,
          walkFromHotel: "15 min en metro o taxi",
          description: "Si Diego y Daniel quieren completar el doblete futbolero después de Barcelona, encaja perfecto en la tarde antes del flamenco.",
          lat: 40.4531,
          lng: -3.6883,
          mapsQuery: "Estadio Santiago Bernabeu Madrid"
        }
      ],
      flexTip: "Regresen al departamento en Calle Mayor de 17:00 a 19:30 para descansar las piernas antes del tablao flamenco: ¡todos los tablaos recomendados están a menos de 10 minutos caminando!"
    },
    {
      dayNumber: 18,
      date: "2026-12-29",
      dateLabel: "Mar 29 dic",
      cityId: "madrid-2",
      cityName: "Madrid",
      title: "Palacio Real, Tapas en La Latina, Templo de Debod y San Ginés",
      summary: "Último día completo en Europa: realeza, huevos estrellados en Cava Baja, puesta de sol y churros.",
      hotelId: "puerta-del-sol",
      pace: "Disfrutable y clásico",
      transport: null,
      excelPlans: [
        "Guía detallada Día 29: Plaza de España + Palacio Real (€18) y Almudena + Tapas La Latina + Templo de Debod (17:55) + San Ginés"
      ],
      spots: [
        {
          id: "mad2-palacio",
          name: "Palacio Real y Catedral de la Almudena",
          shortLabel: "Palacio Real",
          landmarkArt: "palacio",
          metro: "Metro Ópera (L2, L5)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "9 min bajando por Calle Mayor",
          description: "12:15–14:30: ✅ COMPRADAS (Pase Distrito Real Esencial: Palacio Real + Galería Colecciones Reales + 4 Audioguías Tablet). Validar tablets en taquilla GVAM (Calle de Bailén). Almudena es gratis sin reserva.",
          lat: 40.4180,
          lng: -3.7143,
          mapsQuery: "Palacio Real de Madrid"
        },
        {
          id: "mad2-despedida",
          name: "Almuerzo de tapas en La Latina / Cava Baja (ej. Casa Lucio)",
          metro: "Metro La Latina (L5)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "8 min a pie",
          description: "14:15–16:00: Famosa calle de tabernas para probar huevos estrellados (reservar Casa Lucio si quieren ir) o tapear de bar en bar.",
          lat: 40.4126,
          lng: -3.7096,
          mapsQuery: "Calle de la Cava Baja Madrid"
        },
        {
          id: "mad2-debod",
          name: "Atardecer en el Templo de Debod y Plaza de España",
          shortLabel: "Templo Debod",
          landmarkArt: "debod",
          metro: "Metro Plaza de España (L3, L10)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "18 min a pie o 6 min taxi",
          description: "16:30–18:15: Templo egipcio auténtico y la mejor puesta de sol de Madrid mirando el Palacio Real iluminado (~17:55).",
          lat: 40.4240,
          lng: -3.7178,
          mapsQuery: "Templo de Debod Madrid"
        },
        {
          id: "mad2-sangines",
          name: "Chocolatería San Ginés y cena de despedida (turrones en Casa Mira)",
          metro: "Metro Sol / Ópera",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: true,
          walkFromHotel: "3 min a pie",
          description: "19:00–21:00: Clásicos churros con chocolate caliente a 3 min del depto y últimas compras de turrón navideño (Casa Mira o El Corte Inglés con Tax Free).",
          lat: 40.4167,
          lng: -3.7069,
          mapsQuery: "Chocolateria San Gines Madrid"
        }
      ],
      flexTip: "Dejen las maletas cerradas y listas esta noche: mañana el vuelo tuvo cambio de horario y sale temprano a las 11:05."
    },
    {
      dayNumber: 19,
      date: "2026-12-30",
      dateLabel: "Mié 30 dic",
      cityId: "madrid-2",
      cityName: "Madrid → Santiago",
      title: "⚠️ Vuelo de regreso a casa (Nuevo horario: 11:05)",
      summary: "Tuvo cambio de horario de salida: despegue 11:05 desde Barajas y llegada 20:45 a Santiago.",
      hotelId: null,
      pace: "Regreso",
      transport: {
        type: "avion",
        label: "Vuelo LATAM LA 707 · Madrid → Santiago (NUEVO HORARIO)",
        from: "Madrid-Barajas Intl. (MAD)",
        to: "Aeropuerto Arturo Merino Benítez (SCL)",
        departure: "11:05",
        arrival: "20:45",
        duration: "13h 00m (antes salía 12:10)",
        fromExcel: true
      },
      excelPlans: [
        "⚠️ CAMBIO DE HORARIO: Salida 11:05 Barajas Intl. → Llegada 20:45 Santiago (SCL)",
        "Salir del departamento en Calle Mayor a las 07:45–08:00 en taxi oficial (€33 tarifa fija)"
      ],
      spots: [],
      flexTip: "Como ahora despegan a las 11:05 (antes 12:10), no da tiempo de pasear en la mañana: desayunen rápido a las 07:15 y salgan puntual a las 07:45–08:00 para hacer Tax Free y despachar maletas sin apuro."
    }
  ],

  practicalTips: [
    {
      icon: "💶",
      title: "Pagos pendientes en alojamientos (del Excel)",
      text: "Lleven contemplado: €94,05 impto. municipal en Barcelona, €101,40 en París, €48 + €300 EN EFECTIVO de garantía reembolsable en Venecia y €72 en Roma. Total impuestos: €315,45 + €300 garantía."
    },
    {
      icon: "🎟️",
      title: "Beneficio Diego (13 años — Under 18)",
      text: "En el Coliseo, Museo del Louvre, Museo del Prado y Palacio Real de Madrid, los menores de 18 años entran GRATIS, pero igual deben reservar su ticket €0 con horario fijo junto al de los adultos."
    },
    {
      icon: "🎄",
      title: "Feriados en Roma (24, 25 y 26 dic)",
      text: "El 25 dic cierran Coliseo y Museos Vaticanos (y el transporte opera reducido hasta mediodía). Los Museos Vaticanos también cierran el 26 dic, pero el Coliseo SÍ abre el 26 dic. Reserven cenas del 24 y 25 con semanas de anticipación."
    },
    {
      icon: "✈️",
      title: "Cambio de horario del vuelo de vuelta (30 dic)",
      text: "El regreso Madrid → Santiago se adelantó a las 11:05 (llegada 20:45 a Chile). Salir del depto en Calle Mayor a las 07:45–08:00 en taxi tarifa fija €33."
    },
    {
      icon: "🧥",
      title: "Clima en diciembre (3°C a 14°C)",
      text: "París y Venecia son más fríos y húmedos (3°C–8°C, anochece ~16:30–17:00); Barcelona y Madrid suelen ser más soleados pero frescos al caer el sol. Ropa en capas, calzado cómodo impermeable y guantes."
    }
  ],

  checklistGroups: [
    {
      id: "pagos-excel",
      icon: "💶",
      title: "Pagos Pendientes y Efectivo (Según Excel)",
      items: [
        { id: "chk-gtia-ven", text: "€300 en EFECTIVO para garantía reembolsable en Venecia (Residenza Ca' Brighella)" },
        { id: "chk-imp-bcn", text: "€94,05 impuesto municipal pendiente en Barcelona (Hispanos 7 Suiza)" },
        { id: "chk-imp-par", text: "€101,40 impuesto municipal pendiente en París (Hôtel Le Tourville)" },
        { id: "chk-imp-ven", text: "€48,00 impuesto municipal pendiente en Venecia (Residenza Ca' Brighella)" },
        { id: "chk-imp-rom", text: "€72,00 impuesto municipal pendiente en Roma (Eve Luxury Apartments)" },
        { id: "chk-gondola-cash", text: "€90 en efectivo para el paseo oficial en Góndola en Venecia (no reservar online)" }
      ]
    },
    {
      id: "reservas",
      icon: "🗓️",
      title: "Reservas Clave y Fechas de Compra",
      items: [
        { id: "chk-ent-sep", text: "SEPTIEMBRE: Comprar Versalles (€42), Louvre (€32 · Diego €0) y Torre Eiffel (€36,70)" },
        { id: "chk-ent-bcn", text: "Semanas antes: Sagrada Familia (turno 15:45/16:00), Park Güell (09:30) y Estadio Barça (€69)" },
        { id: "chk-ent-coliseo", text: "26 NOV (estándar) o 19 DIC 06:00 hora Chile (Arena €24 · Diego €0): Coliseo + Foro para el 26 dic" },
        { id: "chk-ent-ven", text: "2 DIC (21 días antes): Terraza gratuita T Fondaco dei Tedeschi (Venecia 23 dic 16:00) + San Marcos y Palacio Ducal" },
        { id: "chk-cena24", text: "Reservar cena de Nochebuena (24 dic) y almuerzo de Navidad (25 dic) en Roma (TheFork / Quandoo)" },
        { id: "chk-ent-mad", text: "Reservar Museo del Prado (€15), Palacio Real (€18) y Tablao Flamenco (1911 / Cardamomo / Corral de la Morería)" },
        { id: "chk-notredame", text: "48 horas antes (17 dic): sacar franja gratuita de Notre Dame en su app oficial" },
        { id: "chk-transfer-rom", text: "Reservar transfer/taxi en Roma para el 27 dic a las 07:00 rumbo a Fiumicino (€55 tarifa fija)" },
        { id: "chk-checkin-apt", text: "Coordinar check-in por WhatsApp con Eve Luxury Apartments (Roma) y Puerta del Sol (Madrid)" }
      ]
    },
    {
      id: "maleta-ropa",
      icon: "🧥",
      title: "Maleta por persona — 19 días / 17 noches (Invierno)",
      items: [
        { id: "chk-parka", text: "1 parka o abrigo principal abrigado e impermeable (puesto en el avión)" },
        { id: "chk-chaqueta2", text: "1 chaqueta intermedia liviana o polar/pluma delgado para capas" },
        { id: "chk-termica", text: "3 primeras capas térmicas (poleras manga larga + 1–2 calzas térmicas para París/Venecia)" },
        { id: "chk-poleras", text: "6 a 7 poleras o camisas manga larga (con 1 lavado a mitad del viaje)" },
        { id: "chk-chalecos", text: "3 a 4 chalecos, sweaters o polerones cómodos" },
        { id: "chk-pantalones", text: "3 pantalones cómodos (2 jeans/gabardina + 1 más relajado)" },
        { id: "chk-navidad", text: "1 tenida arreglada para Nochebuena (24 dic), Navidad (25 dic) y Tablao Flamenco (28 dic)" },
        { id: "chk-interior", text: "10 a 12 prendas de ropa interior + 8 a 10 pares de calcetines abrigados" },
        { id: "chk-pijama", text: "2 pijamas cómodos (hoteles y deptos tienen calefacción)" },
        { id: "chk-zapatillas", text: "2 pares de calzado ya amoldados (1 zapatilla caminadora + 1 botín/calzado impermeable)" },
        { id: "chk-guantes", text: "1 gorro, 1 bufanda y 1 par de guantes táctiles + paraguas compacto plegable" }
      ]
    },
    {
      id: "docs",
      icon: "📄",
      title: "Documentos, Salud y Tecnología",
      items: [
        { id: "chk-pasaporte", text: "4 pasaportes vigentes (mínimo 6 meses desde el 30 dic) + foto en cada celular" },
        { id: "chk-seguro", text: "Seguro de viaje obligatorio Schengen (≥ €30.000) en PDF e impreso + revisar ETIAS" },
        { id: "chk-bancos", text: "Avisar viaje a los bancos + eSIM Europa (20 días) + carpeta offline de reservas y QRs" },
        { id: "chk-adaptador", text: "3 a 4 adaptadores enchufe europeo Tipo C + 2 Power Banks + cargador múltiple USB + audífonos" },
        { id: "chk-remedios", text: "Medicamentos diarios para 22 días en cabina (+ receta), botiquín básico, parches ampollas y crema hidratante" },
        { id: "chk-mano", text: "Equipaje de mano: 1 muda completa, almohada de cuello, mochila cruzada segura y botella reutilizable" }
      ]
    }
  ]
};
