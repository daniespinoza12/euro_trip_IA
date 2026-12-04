// Datos completos del viaje Europa en Familia 2026
// Basado fielmente en el Excel del viaje + los 6 alojamientos de Booking.com

const TRIP_DATA = {
  meta: {
    title: "Europa en Familia 2026",
    subtitle: "Madrid · Barcelona · París · Venecia · Roma",
    dateRange: "12 al 30 de diciembre de 2026",
    travelers: [
      { name: "Lorena", fullName: "Lorena Manríquez" },
      { name: "Juan", fullName: "Juan Espinoza" },
      { name: "Daniel", fullName: "Daniel Espinoza" },
      { name: "Diego", fullName: "Diego Espinoza" }
    ]
  },

  cities: [
    { id: "madrid-1", label: "Madrid (Llegada)", shortLabel: "Madrid 1", flag: "🇪🇸", dates: "13 – 14 dic", nights: 1, color: "#B84A39", center: [40.4125, -3.6930], zoom: 14 },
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
      whyGreat: "Ubicación estratégica: a solo 8 minutos caminando de la estación Atocha para tomar el tren de las 09:22 a Barcelona sin estrés.",
      nearbyHighlights: [
        "Estación Madrid Atocha (8 min a pie)",
        "Museo del Prado y Jardín Botánico (3 min a pie)",
        "Parque del Retiro (7 min a pie)"
      ],
      tip: "Ideal dejar las maletas listas la noche del domingo para salir tranquilos a las 08:30 rumbo a Atocha.",
      nearestMetro: { name: "Estación del Arte (L1)", walk: "4 min a pie", mapsQuery: "Metro Estacion del Arte Madrid" }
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
      whyGreat: "Apartamentos amplios y cómodos para los 4, a solo 2 cuadras de la Sagrada Familia. Perfecto para descansar entre paseos.",
      nearbyHighlights: [
        "Sagrada Familia (3 min a pie)",
        "Metro Sagrada Família L2 y L5 (3 min a pie)",
        "Paseo de Gracia (15-20 min a pie o 2 paradas de metro)"
      ],
      tip: "Al tener formato apartamento, pueden comprar fruta, café o pan en el barrio para desayunar a su propio ritmo.",
      nearestMetro: { name: "Sagrada Família (L2, L5)", walk: "3 min a pie", mapsQuery: "Metro Sagrada Familia Barcelona" }
    },
    {
      id: "tourville",
      cityId: "paris",
      cityName: "París",
      dates: "Jue 17 dic → Lun 21 dic (4 noches)",
      name: "Hôtel Le Tourville",
      address: "16 Avenue de Tourville, 75007 París, Francia",
      neighborhood: "Distrito 7 (Torre Eiffel / Los Inválidos)",
      lat: 48.8543,
      lng: 2.3077,
      bookingUrl: "https://www.booking.com/hotel/fr/tourville.es.html",
      mapsQuery: "Hotel Le Tourville 16 Avenue de Tourville Paris",
      whyGreat: "Barrio elegante, plano, tranquilo y segurísimo. Pueden ir caminando a la Torre Eiffel y a la Rue Cler (calle gastronómica preciosa).",
      nearbyHighlights: [
        "Metro École Militaire L8 (2 min a pie)",
        "Rue Cler — cafés y queserías (4 min a pie)",
        "Campo de Marte y Torre Eiffel (10-12 min a pie)"
      ],
      tip: "Desde Gare de Lyon (donde llega el tren), un taxi oficial (tarifa fija o taxímetro ~20-25€ para los 4 con maletas) es mucho más cómodo que hacer transbordos de metro.",
      nearestMetro: { name: "École Militaire (L8)", walk: "2 min a pie", mapsQuery: "Metro Ecole Militaire Paris" }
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
      whyGreat: "A menos de 5 minutos a pie de la Plaza San Marcos, pero en una callejuela tranquila donde se duerme sin ruido.",
      nearbyHighlights: [
        "Parada de Vaporetto San Zaccaria (5 min a pie)",
        "Plaza San Marcos y Basílica (4-5 min a pie)",
        "Puente de Rialto (10 min a pie)"
      ],
      tip: "Desde el aeropuerto Marco Polo, tomen el barco Alilaguna (Línea Azul) hasta San Zaccaria (~1h 15m): llegan por agua directo a 5 minutos del alojamiento sin subir muchos puentes con maletas.",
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
      whyGreat: "Ubicación insuperable en el corazón de Roma: salen por la puerta y a 100 metros está el Panteón. Todo el centro histórico se camina fácil.",
      nearbyHighlights: [
        "Panteón de Roma (2 min a pie)",
        "Piazza Navona y Fontana di Trevi (6-7 min a pie)",
        "Cafés históricos Tazza d'Oro y Sant'Eustachio (2-3 min a pie)"
      ],
      tip: "Al ser apartamentos independientes (sin recepción 24h), coordinen por WhatsApp la hora exacta de llegada del tren el 24 de diciembre.",
      nearestMetro: { name: "Barberini (Línea A) · Bus/Tranvía Largo Argentina (4 min)", walk: "12 min a pie / Bus a 4 min", mapsQuery: "Largo di Torre Argentina Roma" }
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
      whyGreat: "En pleno kilómetro cero de Madrid, rodeados de luces navideñas, chocolaterías clásicas, Plaza Mayor y tiendas para los últimos días.",
      nearbyHighlights: [
        "Puerta del Sol (1 min a pie)",
        "Plaza Mayor y Mercado de San Miguel (3-5 min a pie)",
        "Palacio Real y Gran Vía (8-10 min a pie)"
      ],
      tip: "En diciembre hay mucho ambiente navideño en Sol: si algún día quieren descansar las piernas, suben al depto un par de horas y vuelven a bajar.",
      nearestMetro: { name: "Sol (L1, L2, L3 y Cercanías)", walk: "1 min a pie", mapsQuery: "Estacion de Sol Madrid" }
    }
  ],

  metrosByCity: {
    "madrid-1": [
      { id: "m-estacion-arte", name: "Metro Estación del Arte", lines: "L1", type: "metro", note: "A 4 min del Hotel Mora", lat: 40.4090, lng: -3.6924, mapsQuery: "Metro Estacion del Arte Madrid" },
      { id: "m-atocha", name: "Estación Madrid Atocha", lines: "AVE · L1 · Cercanías", type: "metro", note: "A 8 min del Hotel Mora (tren a Barcelona)", lat: 40.4065, lng: -3.6908, mapsQuery: "Estacion de Atocha Madrid" },
      { id: "m-banco", name: "Metro Banco de España", lines: "L2", type: "metro", note: "Cerca del Prado y Cibeles", lat: 40.4189, lng: -3.6948, mapsQuery: "Metro Banco de Espana Madrid" }
    ],
    "barcelona": [
      { id: "m-sagrada", name: "Metro Sagrada Família", lines: "L2 · L5", type: "metro", note: "A 3 min de Hispanos 7 Suiza · L5 directa al Camp Nou", lat: 41.4039, lng: 2.1740, mapsQuery: "Metro Sagrada Familia Barcelona" },
      { id: "m-verdaguer", name: "Metro Verdaguer", lines: "L4 · L5", type: "metro", note: "A 6 min del hotel · conecta con Barrio Gótico y Barceloneta", lat: 41.3993, lng: 2.1670, mapsQuery: "Metro Verdaguer Barcelona" },
      { id: "m-passeig", name: "Metro Passeig de Gràcia", lines: "L2 · L3 · L4", type: "metro", note: "Junto a Casa Batlló y Paseo de Gracia", lat: 41.3914, lng: 2.1652, mapsQuery: "Metro Passeig de Gracia Barcelona" },
      { id: "m-collblanc", name: "Metro Collblanc", lines: "L5 · L9S", type: "metro", note: "A 5 min del Estadio FC Barcelona", lat: 41.3756, lng: 2.1202, mapsQuery: "Metro Collblanc Barcelona" },
      { id: "m-liceu", name: "Metro Liceu", lines: "L3", type: "metro", note: "Frente a La Boquería y Las Ramblas", lat: 41.3806, lng: 2.1736, mapsQuery: "Metro Liceu Barcelona" },
      { id: "m-alfons", name: "Metro Alfons X / Lesseps", lines: "L4 / L3", type: "metro", note: "Acceso a Park Güell (conviene subir en taxi desde el hotel)", lat: 41.4114, lng: 2.1656, mapsQuery: "Metro Alfons X Barcelona" }
    ],
    "paris": [
      { id: "m-ecole", name: "Metro École Militaire", lines: "L8", type: "metro", note: "A 2 min de Hôtel Le Tourville", lat: 48.8551, lng: 2.3065, mapsQuery: "Metro Ecole Militaire Paris" },
      { id: "m-invalides", name: "Metro / RER Invalides", lines: "L8 · L13 · RER C", type: "metro", note: "A 8 min del hotel · RER C directo a Versalles", lat: 48.8608, lng: 2.3137, mapsQuery: "Gare des Invalides Paris" },
      { id: "m-birhakeim", name: "Metro Bir-Hakeim", lines: "L6", type: "metro", note: "Junto a la Torre Eiffel (vista panorámica en tren elevado)", lat: 48.8539, lng: 2.2892, mapsQuery: "Metro Bir-Hakeim Paris" },
      { id: "m-cite", name: "Metro Cité / Saint-Michel", lines: "L4 · RER B/C", type: "metro", note: "A 3 min de Notre Dame y Sainte-Chapelle", lat: 48.8552, lng: 2.3474, mapsQuery: "Metro Cite Paris" },
      { id: "m-anvers", name: "Metro Anvers (Funicular)", lines: "L2", type: "metro", note: "Acceso al funicular de Sacré-Cœur / Montmartre", lat: 48.8829, lng: 2.3447, mapsQuery: "Metro Anvers Paris" },
      { id: "m-palaisroyal", name: "Metro Palais Royal – Musée du Louvre", lines: "L1 · L7", type: "metro", note: "Entrada directa bajo el Museo del Louvre", lat: 48.8626, lng: 2.3364, mapsQuery: "Metro Palais Royal Musee du Louvre Paris" }
    ],
    "venecia": [
      { id: "v-sanzaccaria", name: "Vaporetto San Zaccaria", lines: "L1 · L2 · L4.1 · Alilaguna", type: "vaporetto", note: "A 5 min de Residenza Ca' Brighella (llegada desde aeropuerto)", lat: 45.4335, lng: 12.3426, mapsQuery: "San Zaccaria Vaporetto Venezia" },
      { id: "v-rialto", name: "Vaporetto Rialto", lines: "L1 · L2", type: "vaporetto", note: "Junto al Puente de Rialto sobre el Gran Canal", lat: 45.4375, lng: 12.3351, mapsQuery: "Rialto Vaporetto Venezia" },
      { id: "v-fnte", name: "Vaporetto Fondamente Nove", lines: "L4.1 · L12", type: "vaporetto", note: "Salida directa de barcos hacia Murano y Burano", lat: 45.4437, lng: 12.3407, mapsQuery: "Fondamente Nove Vaporetto Venezia" },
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
      { id: "m-callao", name: "Metro Callao", lines: "L3 · L5", type: "metro", note: "En plena Gran Vía (compras y teatros)", lat: 40.4202, lng: -3.7058, mapsQuery: "Metro Callao Madrid" },
      { id: "m-plazaespana", name: "Metro Plaza de España", lines: "L3 · L10", type: "metro", note: "A 7 min a pie del Templo de Debod", lat: 40.4234, lng: -3.7113, mapsQuery: "Metro Plaza de Espana Madrid" },
      { id: "m-retiro", name: "Metro Retiro / Banco de España", lines: "L2", type: "metro", note: "Junto a Puerta de Alcalá, Parque del Retiro y Prado", lat: 40.4206, lng: -3.6865, mapsQuery: "Metro Retiro Madrid" },
      { id: "m-bernabeu", name: "Metro Santiago Bernabéu", lines: "L10", type: "metro", note: "Frente al Estadio Santiago Bernabéu", lat: 40.4519, lng: -3.6907, mapsQuery: "Metro Santiago Bernabeu Madrid" }
    ]
  },

  tickets: [
    {
      id: "tkt-versalles",
      name: "Palacio de Versalles",
      city: "París (Sáb 19 dic)",
      price: "€42",
      hours: "9:30 – 17:30",
      closedNote: "Cerrado el lunes (Excel sugiere revisar en SEPTIEMBRE)",
      priority: "alta",
      excelReminder: "Revisar en SEPTIEMBRE",
      url: "https://en.chateauversailles.fr/"
    },
    {
      id: "tkt-louvre",
      name: "Museo del Louvre",
      city: "París (Dom 20 dic)",
      price: "€32",
      hours: "9:00 – 18:00",
      closedNote: "Martes cerrado · Reservar horario de entrada",
      priority: "alta",
      excelReminder: "Revisar en SEPTIEMBRE",
      url: "https://www.ticketlouvre.fr/"
    },
    {
      id: "tkt-eiffel",
      name: "Torre Eiffel",
      city: "París (Jue 17 o Vie 18 dic)",
      price: "€36,70",
      hours: "9:00 – 00:00",
      closedNote: "Entradas a la cima se agotan rápido (salen 60 días antes)",
      priority: "alta",
      excelReminder: "Revisar en SEPTIEMBRE",
      url: "https://www.toureiffel.paris/es"
    },
    {
      id: "tkt-notredame",
      name: "Catedral de Notre Dame",
      city: "París (Vie 18 dic)",
      price: "Gratis",
      hours: "8:00 – 19:00 aprox.",
      closedNote: "Entrada gratuita con reserva de horario online (2-3 días antes)",
      priority: "media",
      excelReminder: "Reservar gratis online días antes",
      url: "https://www.notredamedeparis.fr/"
    },
    {
      id: "tkt-parkguell",
      name: "Park Güell",
      city: "Barcelona (Mar 15 dic)",
      price: "€18",
      hours: "9:00 – 17:00",
      closedNote: "Abierto todos los días · Comprar con horario anticipado",
      priority: "media",
      excelReminder: "Comprar online antes de viajar",
      url: "https://parkguell.barcelona/es"
    },
    {
      id: "tkt-sagrada",
      name: "Sagrada Familia",
      city: "Barcelona (Mar 15 dic)",
      price: "~€26 – €36",
      hours: "9:00 – 18:00",
      closedNote: "Imprescindible comprar con 1-2 meses de anticipación (no se vende en puerta)",
      priority: "alta",
      excelReminder: "Reservar con 2 meses de anticipación",
      url: "https://sagradafamilia.org/es/tickets"
    },
    {
      id: "tkt-estadio",
      name: "Estadio FC Barcelona (Camp Nou / Tour)",
      city: "Barcelona (Mié 16 dic)",
      price: "€69",
      hours: "10:00 – 18:00 aprox.",
      closedNote: "Revisar modalidad disponible (Tour / Museo / partido) en diciembre 2026",
      priority: "media",
      excelReminder: "Confirmar entradas y obras/tour",
      url: "https://www.fcbarcelona.es/es/entradas/camp-nou-experience"
    },
    {
      id: "tkt-coliseo",
      name: "Coliseo + Foro Romano (Roma)",
      city: "Roma (Sáb 26 dic)",
      price: "~€18",
      hours: "8:30 – 16:30",
      closedNote: "Cerrado el 25 dic · Abierto el 26 dic. Salen 30 días antes (26 nov).",
      priority: "alta",
      excelReminder: "Comprar el 26 de noviembre (30 días antes)",
      url: "https://ticketing.colosseo.it/en/"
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
        label: "Vuelo Santiago → Madrid",
        from: "Aeropuerto Arturo Merino Benítez (SCL)",
        to: "Madrid-Barajas Intl. (MAD)",
        departure: "21:00",
        arrival: "14:55 (+1 día)",
        duration: "13h 00m",
        fromExcel: true
      },
      excelPlans: [
        "Presentarse en el aeropuerto de Santiago 3 horas antes (18:00 aprox.)"
      ],
      spots: [],
      flexTip: "Lleven calcetines cómodos, almohada de cuello, audífonos y una chaqueta abrigada a mano para al llegar a Madrid (en diciembre hace entre 5°C y 12°C)."
    },
    {
      dayNumber: 2,
      date: "2026-12-13",
      dateLabel: "Dom 13 dic",
      cityId: "madrid-1",
      cityName: "Madrid (Llegada)",
      title: "Llegada tranquila y primer paseo",
      summary: "Aterrizaje en Madrid, instalarse cerca de Atocha y estirar las piernas sin apuro.",
      hotelId: "hotel-mora",
      pace: "Suave (anti jet-lag)",
      transport: {
        type: "llegada",
        label: "Llegada a Madrid Barajas",
        from: "Vuelo desde Santiago",
        to: "Barajas Intl. (MAD)",
        departure: "—",
        arrival: "14:55",
        duration: "Taxi oficial tarifa fija €33 al centro (~25 min)",
        fromExcel: true
      },
      excelPlans: [
        "Llegada a Barajas Intl. a las 14:55"
      ],
      spots: [
        {
          id: "mad1-prado-walk",
          name: "Paseo del Prado y Parque del Retiro",
          shortLabel: "Retiro",
          landmarkArt: "retiro",
          metro: "Metro Estación del Arte (L1) / Retiro (L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "3 a 7 min a pie",
          description: "Caminata plana y muy agradable justo frente al hotel para recibir luz natural y adaptarse al horario europeo.",
          lat: 40.4153,
          lng: -3.6845,
          mapsQuery: "Parque del Retiro Madrid"
        },
        {
          id: "mad1-letras",
          name: "Cena temprana en Barrio de las Letras",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "6 min a pie",
          description: "Calles peatonales llenas de tabernas clásicas (Calle de las Huertas) para comer unas tapas ricas y acostarse temprano.",
          lat: 40.4143,
          lng: -3.6987,
          mapsQuery: "Barrio de las Letras Madrid"
        }
      ],
      flexTip: "No se exijan mucho hoy: volverán a Madrid 3 días completos al final del viaje. Prioricen cenar rico y dormir bien para el tren de mañana."
    },
    {
      dayNumber: 3,
      date: "2026-12-14",
      dateLabel: "Lun 14 dic",
      cityId: "barcelona",
      cityName: "Madrid → Barcelona",
      title: "Tren de alta velocidad y bienvenida a Barcelona",
      summary: "Viaje cómodo en tren desde Atocha a Barcelona-Sants y primera tarde libre por el Eixample.",
      hotelId: "hispanos-7",
      pace: "Relajado",
      transport: {
        type: "tren",
        label: "Tren Madrid → Barcelona",
        from: "Madrid Atocha",
        to: "Barcelona-Sants",
        departure: "09:22",
        arrival: "12:39",
        duration: "3h 17m",
        fromExcel: true
      },
      excelPlans: [
        "Tren a Barcelona (09:22 Atocha → 12:39 Barcelona-Sants)"
      ],
      spots: [
        {
          id: "bcn-sagrada-ext",
          name: "Primer vistazo a la Sagrada Familia (exterior)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "3 min a pie",
          description: "Al dejar las maletas en Hispanos 7 Suiza, salgan a rodear la basílica y verla iluminada al atardecer (~17:30).",
          lat: 41.4036,
          lng: 2.1744,
          mapsQuery: "Sagrada Familia Barcelona"
        },
        {
          id: "bcn-santpau",
          name: "Recinto Modernista de Sant Pau",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "12 min a pie",
          description: "Un antiguo hospital modernista espectacular, menos concurrido y conectado por una avenida peatonal preciosa (Avinguda de Gaudí).",
          lat: 41.4117,
          lng: 2.1743,
          mapsQuery: "Recinto Modernista de Sant Pau Barcelona"
        },
        {
          id: "bcn-fira-santa-llucia",
          name: "Feria de Navidad (Fira de Santa Llúcia) y Barrio Gótico",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "15 min en metro",
          description: "El mercado navideño más antiguo de Barcelona frente a la Catedral, lleno de artesanía, luces y tradición catalana.",
          lat: 41.3840,
          lng: 2.1762,
          mapsQuery: "Catedral de Barcelona Fira de Santa Llucia"
        }
      ],
      flexTip: "La Avinguda de Gaudí (entre Sagrada Familia y Sant Pau) es peatonal y llena de terrazas para almorzar tranquilos apenas lleguen del tren."
    },
    {
      dayNumber: 4,
      date: "2026-12-15",
      dateLabel: "Mar 15 dic",
      cityId: "barcelona",
      cityName: "Barcelona",
      title: "Día de Gaudí: Park Güell, Sagrada Familia y Paseo de Gracia",
      summary: "El gran día arquitectónico del Excel, todo conectado y a buen ritmo.",
      hotelId: "hispanos-7",
      pace: "Activo (con pausas)",
      transport: null,
      excelPlans: [
        "Park Güell (€18 · 9:00–17:00)",
        "Sagrada Familia",
        "Paseo de Gracia"
      ],
      spots: [
        {
          id: "bcn-sagrada",
          name: "Basílica de la Sagrada Familia (Interior)",
          shortLabel: "Sagrada Familia",
          landmarkArt: "sagrada",
          metro: "Metro Sagrada Família (L2, L5)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "3 min a pie",
          description: "Entrar temprano (09:30–10:30) cuando el sol entra por los vitrales. Usen la audioguía incluida en el celular.",
          lat: 41.4036,
          lng: 2.1744,
          mapsQuery: "Sagrada Familia Barcelona"
        },
        {
          id: "bcn-parkguell",
          name: "Park Güell",
          shortLabel: "Park Güell",
          landmarkArt: "parkguell",
          metro: "Metro Alfons X (L4) / Lesseps (L3) + taxi",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "12 min en taxi (~€10 para los 4)",
          description: "Jardines de Gaudí con mosaicos y vista panorámica de toda Barcelona. Recomendamos subir en taxi para evitar la cuesta empinada y luego bajar caminando suave.",
          lat: 41.4145,
          lng: 2.1527,
          mapsQuery: "Park Guell Barcelona"
        },
        {
          id: "bcn-paseo-gracia",
          name: "Paseo de Gracia (Casa Batlló y La Pedrera)",
          shortLabel: "Casa Batlló",
          landmarkArt: "batllo",
          metro: "Metro Passeig de Gràcia (L2, L3, L4)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "15 min a pie",
          description: "Avenida elegante, amplia y plana. Pueden ver las fachadas de Gaudí (o entrar a una si les dan ganas), tomar un café y ver las luces de Navidad.",
          lat: 41.3917,
          lng: 2.1649,
          mapsQuery: "Casa Batllo Passeig de Gracia Barcelona"
        },
        {
          id: "bcn-ciutat-comtal",
          name: "Tapas clásicas en el Eixample (El Nacional o Ciutat Comtal)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "20 min a pie / 10 min taxi",
          description: "El Nacional es un espacio gastronómico cubierto precioso donde cada uno elige lo que quiere (pescados, tapas, carnes o vinos).",
          lat: 41.3905,
          lng: 2.1683,
          mapsQuery: "El Nacional Barcelona"
        }
      ],
      flexTip: "Si se enamoran de Paseo de Gracia, no hace falta entrar a ambas casas de Gaudí: elegir solo una (o admirarlas por fuera tomando un chocolate caliente) deja el día mucho más disfrutable."
    },
    {
      dayNumber: 5,
      date: "2026-12-16",
      dateLabel: "Mié 16 dic",
      cityId: "barcelona",
      cityName: "Barcelona",
      title: "Estadio del Barça y Barcelona a su aire",
      summary: "Mañana futbolera según el Excel y tarde completamente libre para descubrir el lado más local y costero.",
      hotelId: "hispanos-7",
      pace: "Flexible",
      transport: null,
      excelPlans: [
        "Estadio FC Barcelona (€69)"
      ],
      spots: [
        {
          id: "bcn-campnou",
          name: "Estadio FC Barcelona (Spotify Camp Nou / Barça Immersive)",
          shortLabel: "Camp Nou",
          landmarkArt: "estadio",
          metro: "Metro Collblanc (L5 directa desde hotel)",
          category: "deporte",
          categoryLabel: "Deporte y Moderno",
          fromExcel: true,
          walkFromHotel: "25 min en metro L5 directo (sin transbordos)",
          description: "Museo interactivo, historia del club y mirador del estadio. Desde Sagrada Família la línea azul (L5) los deja directo en Collblanc.",
          lat: 41.3809,
          lng: 2.1228,
          mapsQuery: "Spotify Camp Nou Barcelona"
        },
        {
          id: "bcn-boqueria",
          name: "Mercado de La Boquería y Las Ramblas",
          metro: "Metro Liceu (L3)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "15 min en metro",
          description: "Colores, frutas frescas, jamón ibérico y barras para picotear al paso. Ideal para almorzar informal.",
          lat: 41.3817,
          lng: 2.1716,
          mapsQuery: "Mercado de la Boqueria Barcelona"
        },
        {
          id: "bcn-born",
          name: "Barrio El Born y Parque de la Ciutadella",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "20 min en metro o bus",
          description: "Calles con diseño local, cafés acogedores, el Museo Picasso (opcional) y la Basílica de Santa María del Mar.",
          lat: 41.3851,
          lng: 2.1829,
          mapsQuery: "El Born Barcelona"
        },
        {
          id: "bcn-barceloneta",
          name: "Atardecer frente al mar en Barceloneta o Port Vell",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "20 min en taxi/bus",
          description: "Paseo marítimo plano para respirar brisa mediterránea y comer una buena paella frente al puerto.",
          lat: 41.3784,
          lng: 2.1925,
          mapsQuery: "La Barceloneta Barcelona"
        }
      ],
      flexTip: "Si alguien de la familia no es tan fanático del fútbol, puede aprovechar esa mañana para recorrer tranquilo el Barrio Gótico o hacer compras en el Eixample y luego juntarse a almorzar en La Boquería."
    },
    {
      dayNumber: 6,
      date: "2026-12-17",
      dateLabel: "Jue 17 dic",
      cityId: "paris",
      cityName: "Barcelona → París",
      title: "Tren panorámico a París y primera noche iluminada",
      summary: "Cruce a Francia en tren de alta velocidad y primer encuentro con la Torre Eiffel de noche.",
      hotelId: "tourville",
      pace: "Viaje + Paseo nocturno",
      transport: {
        type: "tren",
        label: "Tren Barcelona → París",
        from: "Barcelona-Sants",
        to: "Paris Gare de Lyon",
        departure: "09:20",
        arrival: "16:19",
        duration: "6h 59m",
        fromExcel: true
      },
      excelPlans: [
        "Tren a París (09:20 → 16:19)",
        "Torre Eiffel + Campos Elíseos",
        "Montmartre (sugerimos dejarlo para el Vie 18 por horario de llegada)"
      ],
      spots: [
        {
          id: "par-eiffel",
          name: "Torre Eiffel (brillando de noche)",
          shortLabel: "Torre Eiffel",
          landmarkArt: "eiffel",
          metro: "Metro École Militaire (L8) / Bir-Hakeim (L6)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "10-12 min a pie",
          description: "A cada hora en punto al anochecer, la Torre centellea durante 5 minutos. ¡Al estar a 10 minutos de su hotel, es el mejor recibimiento posible!",
          lat: 48.8584,
          lng: 2.2945,
          mapsQuery: "Torre Eiffel Paris"
        },
        {
          id: "par-campos",
          name: "Campos Elíseos y Arco del Triunfo (luces navideñas)",
          shortLabel: "Arco del Triunfo",
          landmarkArt: "arco",
          metro: "Metro Charles de Gaulle–Étoile (L1, L2, L6)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: true,
          walkFromHotel: "10 min en taxi o 20 min a pie",
          description: "En diciembre toda la avenida está decorada con miles de luces navideñas hasta el Arco del Triunfo.",
          lat: 48.8698,
          lng: 2.3075,
          mapsQuery: "Avenue des Champs-Elysees Paris"
        },
        {
          id: "par-ruecler",
          name: "Cena acogedora en Rue Cler (al lado del hotel)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "4 min a pie",
          description: "Calle semi-peatonal parisina con bistrós clásicos (sopa de cebolla, pato confitado, crêpes) a pasos de Hôtel Le Tourville.",
          lat: 48.8568,
          lng: 2.3060,
          mapsQuery: "Rue Cler Paris"
        }
      ],
      flexTip: "Como llegan a las 16:19 y el tren dura 7 horas, no intenten meter Montmartre esta misma noche: mejor disfruten la Torre Eiffel a pasos del hotel y hagan Montmartre con calma mañana viernes."
    },
    {
      dayNumber: 7,
      date: "2026-12-18",
      dateLabel: "Vie 18 dic",
      cityId: "paris",
      cityName: "París",
      title: "Notre Dame y el encanto bohemio de Montmartre",
      summary: "Historia en la Isla de la Cité por la mañana y arte, cafés y vistas en Montmartre por la tarde.",
      hotelId: "tourville",
      pace: "Moderado",
      transport: null,
      excelPlans: [
        "Catedral de Notre Dame",
        "Basílica del Sagrado Corazón (Sacré-Cœur) y Montmartre"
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
          description: "Recién reabierta y luminosa. Reserven el horario gratuito en su web 2-3 días antes para entrar sin hacer fila larga.",
          lat: 48.8530,
          lng: 2.3499,
          mapsQuery: "Cathedrale Notre-Dame de Paris"
        },
        {
          id: "par-sainte-chapelle",
          name: "Sainte-Chapelle y Barrio Latino",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "A 4 min a pie de Notre Dame",
          description: "Vitrales góticos impresionantes y librerías icónicas como Shakespeare and Company justo cruzando el puente.",
          lat: 48.8554,
          lng: 2.3450,
          mapsQuery: "Sainte-Chapelle Paris"
        },
        {
          id: "par-sacrecoeur",
          name: "Basílica de Sacré-Cœur y Montmartre",
          shortLabel: "Sacré-Cœur",
          landmarkArt: "sacrecoeur",
          metro: "Metro Anvers (L2) + Funicular de Montmartre",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "20 min en taxi/Uber",
          description: "TIP PARA ADULTOS: Suban en el funicular de Montmartre (usa el mismo boleto de metro) para evitar los 220 escalones. Luego paseen por Place du Tertre (pintores) y tomen un chocolate caliente.",
          lat: 48.8867,
          lng: 2.3431,
          mapsQuery: "Basilique du Sacre-Coeur de Montmartre Paris"
        },
        {
          id: "par-galeries",
          name: "Galeries Lafayette (árbol de Navidad gigante)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "De bajada desde Montmartre",
          description: "Su cúpula art nouveau con el árbol de Navidad suspendido es gratuita y uno de los espectáculos más bonitos de París en diciembre.",
          lat: 48.8738,
          lng: 2.3320,
          mapsQuery: "Galeries Lafayette Haussmann Paris"
        }
      ],
      flexTip: "Montmartre invita a perderse sin reloj: si les encanta la plaza de los pintores y sus callecitas, quédense toda la tarde ahí y cenen en un bistró del barrio."
    },
    {
      dayNumber: 8,
      date: "2026-12-19",
      dateLabel: "Sáb 19 dic",
      cityId: "paris",
      cityName: "París (Excursión)",
      title: "Palacio de Versalles",
      summary: "Excursión real al Palacio de Versalles y regreso relajado a París.",
      hotelId: "tourville",
      pace: "Excursión de medio día / día completo",
      transport: {
        type: "tren",
        label: "Tren RER C a Versalles",
        from: "Estación Pont de l'Alma o Invalides (a 10 min del hotel)",
        to: "Versailles Château – Rive Gauche",
        departure: "Cada 15 min",
        arrival: "Directo",
        duration: "35 min",
        fromExcel: false
      },
      excelPlans: [
        "Palacio de Versalles (€42 · 9:30–17:30)"
      ],
      spots: [
        {
          id: "par-versalles",
          name: "Palacio de Versalles y Galería de los Espejos",
          shortLabel: "Versalles",
          landmarkArt: "versalles",
          metro: "RER C directo desde Invalides (35 min)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: true,
          walkFromHotel: "35 min en RER C directo",
          description: "Reserven horario de mañana (09:30 o 10:00). Por dentro es majestuoso y calefaccionado; afuera los jardines en invierno son gratuitos y tranquilos.",
          lat: 48.8049,
          lng: 2.1204,
          mapsQuery: "Chateau de Versailles"
        },
        {
          id: "par-angelina",
          name: "Pausa en Café Angelina (dentro de Versalles) o pueblo de Versalles",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "Dentro del recinto",
          description: "Famoso por su chocolate caliente espeso y pastelería francesa. Ideal para descansar las piernas a mitad de visita.",
          lat: 48.8046,
          lng: 2.1211,
          mapsQuery: "Angelina Chateau de Versailles"
        },
        {
          id: "par-invalides",
          name: "Tarde libre por Saint-Germain-des-Prés",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "15 min a pie desde el hotel",
          description: "De vuelta en París, paseo sin apuro por cafés históricos (Café de Flore, Les Deux Magots) y librerías.",
          lat: 48.8540,
          lng: 2.3325,
          mapsQuery: "Saint-Germain-des-Pres Paris"
        }
      ],
      flexTip: "Versalles cansa bastante las piernas: planifiquen volver a París cerca de las 15:30, descansar un rato en el hotel y salir sin prisa a cenar cerca."
    },
    {
      dayNumber: 9,
      date: "2026-12-20",
      dateLabel: "Dom 20 dic",
      cityId: "paris",
      cityName: "París",
      title: "Museo del Louvre y caminata junto al Sena",
      summary: "Arte universal en el Louvre y tarde romántica junto al río Sena y Jardín de las Tullerías.",
      hotelId: "tourville",
      pace: "Moderado y disfrutable",
      transport: null,
      excelPlans: [
        "Museo del Louvre (€32 · 9:00–18:00)",
        "Caminata por el Sena"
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
          walkFromHotel: "15 min en bus/metro o 25 min a pie",
          description: "Consejo de oro: el Louvre es inmenso. Elijan 2 o 3 alas (Mona Lisa, Venus de Milo, Victoria de Samotracia, Egipto) y dedíquenle 3 horas de calidad sin agotarse.",
          lat: 48.8606,
          lng: 2.3376,
          mapsQuery: "Musee du Louvre Paris"
        },
        {
          id: "par-tullerias",
          name: "Jardín de las Tullerías y Mercado de Navidad",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "Al salir del Louvre",
          description: "A pasos del Louvre, en diciembre se instala el gran mercado navideño 'La Magie de Noël' con vino caliente especiado (vin chaud) y puestos artesanales.",
          lat: 48.8635,
          lng: 2.3275,
          mapsQuery: "Jardin des Tuileries Paris"
        },
        {
          id: "par-sena",
          name: "Caminata por el Sena (o crucero Bateaux Mouches)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "Cruza desde el Louvre hacia su hotel",
          description: "Caminar por el Puente Alejandro III y las orillas del Sena al atardecer. Opción muy cómoda si están cansados: crucero panorámico de 1 hora en barco calefaccionado.",
          lat: 48.8639,
          lng: 2.3135,
          mapsQuery: "Pont Alexandre III Paris"
        },
        {
          id: "par-orsay",
          name: "Opcional: Museo de Orsay (Impresionistas)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "15 min a pie",
          description: "Si a alguien le apasiona Monet y Van Gogh, está justo frente al Louvre cruzando el río, en una antigua estación de tren bellísima.",
          lat: 48.8600,
          lng: 2.3266,
          mapsQuery: "Musee d'Orsay Paris"
        }
      ],
      flexTip: "Si hace mucho frío para caminar largo junto al Sena, el crucero en barco cubierto desde el Puente del Alma les muestra todos los monumentos iluminados sentados y abrigados."
    },
    {
      dayNumber: 10,
      date: "2026-12-21",
      dateLabel: "Lun 21 dic",
      cityId: "venecia",
      cityName: "París → Venecia",
      title: "Vuelo a Venecia y primer paseo entre canales",
      summary: "Mañana tranquila en París, vuelo a Venecia y llegada mágica por agua.",
      hotelId: "ca-brighella",
      pace: "Viaje + Paseo libre",
      transport: {
        type: "avion",
        label: "Vuelo París → Venecia",
        from: "Paris Orly Airport (ORY)",
        to: "Venice Marco Polo Airport (VCE)",
        departure: "14:05",
        arrival: "15:45",
        duration: "1h 40m",
        fromExcel: true
      },
      excelPlans: [
        "Vuelo a Venecia (14:05 Orly → 15:45 Marco Polo)",
        "Caminata por Venecia"
      ],
      spots: [
        {
          id: "ven-sanmarcos-noche",
          name: "Plaza San Marcos de noche",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: true,
          walkFromHotel: "4 min a pie",
          description: "De noche Venecia se vacía de turistas del día y se vuelve mágica. La plaza iluminada está a 4 minutos de su alojamiento.",
          lat: 45.4342,
          lng: 12.3388,
          mapsQuery: "Piazza San Marco Venezia"
        },
        {
          id: "ven-cicchetti",
          name: "Cena veneciana tranquila en Castello",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "3-5 min a pie",
          description: "Su barrio (Castello) tiene trattorias auténticas y menos turísticas. Prueben pasta al nero di seppia, risotto o cicchetti (tapas venecianas).",
          lat: 45.4362,
          lng: 12.3450,
          mapsQuery: "Castello Venezia restaurants"
        }
      ],
      flexTip: "Salgan del hotel en París hacia Orly alrededor de las 11:00 (taxi tarifa fija margen izquierda: €36). Al llegar a Venecia, disfruten el trayecto en barco hasta San Zaccaria como su primer paseo."
    },
    {
      dayNumber: 11,
      date: "2026-12-22",
      dateLabel: "Mar 22 dic",
      cityId: "venecia",
      cityName: "Venecia",
      title: "Corazón de Venecia: San Marcos, Rialto y Gran Canal",
      summary: "Día completo sin apuros para vivir lo más icónico de Venecia a pie y en vaporetto.",
      hotelId: "ca-brighella",
      pace: "Libre y caminable",
      transport: null,
      excelPlans: [
        "Día completo libre en Venecia"
      ],
      spots: [
        {
          id: "ven-basilica",
          name: "Basílica de San Marcos y Palacio Ducal",
          shortLabel: "San Marcos",
          landmarkArt: "sanmarcos",
          metro: "Vaporetto San Zaccaria / San Marco (L1, L2)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "4 min a pie",
          description: "Mosaicos dorados impresionantes y el famoso Puente de los Suspiros. Conviene llegar temprano (09:30).",
          lat: 45.4345,
          lng: 12.3397,
          mapsQuery: "Basilica di San Marco Venezia"
        },
        {
          id: "ven-florian",
          name: "Café Florian (o café histórico bajo los pórticos)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "5 min a pie",
          description: "El café más antiguo de Italia (1720). Un gusto inolvidable tomar un cappuccino o chocolate caliente en sus salones históricos.",
          lat: 45.4337,
          lng: 12.3380,
          mapsQuery: "Caffe Florian Venezia"
        },
        {
          id: "ven-rialto",
          name: "Puente de Rialto y Mercado de Rialto",
          shortLabel: "Puente Rialto",
          landmarkArt: "rialto",
          metro: "Vaporetto Rialto (L1, L2)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "10 min a pie",
          description: "Cruzar el puente más famoso del Gran Canal y recorrer las callecitas de alrededor llenas de tienditas y bacari.",
          lat: 45.4380,
          lng: 12.3359,
          mapsQuery: "Ponte di Rialto Venezia"
        },
        {
          id: "ven-vaporetto",
          name: "Paseo en Vaporetto Línea 1 por todo el Gran Canal",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "Parada San Zaccaria (5 min)",
          description: "El mejor 'tour panorámico' de Venecia: sentados en la proa o cubierta del barco público viendo todos los palacios desde el agua.",
          lat: 45.4332,
          lng: 12.3424,
          mapsQuery: "San Zaccaria Vaporetto Venezia"
        },
        {
          id: "ven-acqua-alta",
          name: "Librería Acqua Alta",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "6 min a pie",
          description: "Una librería única en el mundo con libros apilados en góndolas y bañeras para protegerlos de la marea alta. ¡Les va a encantar a los 4!",
          lat: 45.4380,
          lng: 12.3422,
          mapsQuery: "Libreria Acqua Alta Venezia"
        }
      ],
      flexTip: "En Venecia lo mejor es guardar el celular un rato y perderse por puentes pequeños. Si les da frío o cansancio, su alojamiento está siempre a 5-10 minutos."
    },
    {
      dayNumber: 12,
      date: "2026-12-23",
      dateLabel: "Mié 23 dic",
      cityId: "venecia",
      cityName: "Venecia (Islas y Barrios)",
      title: "Islas de Murano y Burano + tarde en Dorsoduro",
      summary: "Excursión en barco a las islas de colores y el cristal soplado, más barrios locales venecianos.",
      hotelId: "ca-brighella",
      pace: "Flexible y fotogénico",
      transport: null,
      excelPlans: [
        "Día completo libre en Venecia"
      ],
      spots: [
        {
          id: "ven-murano",
          name: "Isla de Murano (maestros del vidrio)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "Vaporetto directo desde Fondamente Nove o San Zaccaria",
          description: "Pueden ver una demostración en vivo de vidrio soplado en hornos artesanales (¡además se entra en calor!) y comprar recuerdos genuinos.",
          lat: 45.4586,
          lng: 12.3568,
          mapsQuery: "Murano Venezia"
        },
        {
          id: "ven-burano",
          name: "Isla de Burano (casas de colores)",
          shortLabel: "Burano",
          landmarkArt: "burano",
          metro: "Vaporetto Línea 12 desde Fondamente Nove",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "30 min en vaporetto desde Murano",
          description: "Un pueblito de pescadores pintado de colores vibrantes, plano, muy fácil de caminar y famoso por sus encajes y galletas bussolai.",
          lat: 45.4854,
          lng: 12.4167,
          mapsQuery: "Burano Venezia"
        },
        {
          id: "ven-dorsoduro",
          name: "Barrio Dorsoduro y Basílica Santa Maria della Salute",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "15 min en vaporetto o 20 min a pie",
          description: "El barrio más tranquilo y artístico de Venecia, con el Puente de la Academia (la vista más fotografiada del Gran Canal).",
          lat: 45.4307,
          lng: 12.3347,
          mapsQuery: "Basilica di Santa Maria della Salute Venezia"
        },
        {
          id: "ven-gondola",
          name: "Opcional: Paseo en Góndola por canales tranquilos",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "Cerca de San Marcos o Dorsoduro",
          description: "Tarifa oficial regulada (€90 por góndola de hasta 5 personas, ~30 min). Al dividirse entre los 4, es un recuerdo precioso.",
          lat: 45.4328,
          lng: 12.3390,
          mapsQuery: "Gondola San Marco Venezia"
        }
      ],
      flexTip: "Si el día amanece con mucha neblina o lluvia, pueden cambiar las islas por la Colección Peggy Guggenheim, el Teatro La Fenice y paseos por Cannaregio (el barrio judío más antiguo del mundo)."
    },
    {
      dayNumber: 13,
      date: "2026-12-24",
      dateLabel: "Jue 24 dic",
      cityId: "roma",
      cityName: "Venecia → Roma (Nochebuena)",
      title: "Tren a Roma y Nochebuena junto al Panteón",
      summary: "Viaje en tren de alta velocidad a Roma y tarde mágica de Nochebuena caminando desde el Panteón.",
      hotelId: "eve-pantheon",
      pace: "Viaje + Nochebuena especial",
      transport: {
        type: "tren",
        label: "Tren Venecia → Roma",
        from: "Venezia Santa Lucia",
        to: "Roma Termini",
        departure: "10:26",
        arrival: "14:30",
        duration: "4h 04m",
        fromExcel: true
      },
      excelPlans: [
        "Tren a Roma (10:26 Venezia S. Lucia → 14:30 Roma Termini)"
      ],
      spots: [
        {
          id: "rom-panteon",
          name: "Panteón de Roma (a 100 metros del depto)",
          shortLabel: "Panteón",
          landmarkArt: "panteon",
          metro: "Tranvía/Bus Largo Argentina (4 min) · Metro Barberini",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "2 min a pie",
          description: "Apenas dejen las maletas, salgan a admirar la cúpula romana más grande del mundo y su plaza vibrante.",
          lat: 41.8986,
          lng: 12.4768,
          mapsQuery: "Pantheon Roma"
        },
        {
          id: "rom-navona",
          name: "Piazza Navona (Mercado Navideño)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "5 min a pie",
          description: "Fuentes de Bernini rodeadas de luces, puestos navideños tradicionales y ambiente festivo familiar.",
          lat: 41.8992,
          lng: 12.4731,
          mapsQuery: "Piazza Navona Roma"
        },
        {
          id: "rom-trevi",
          name: "Fontana di Trevi iluminada",
          shortLabel: "Fontana Trevi",
          landmarkArt: "trevi",
          metro: "Metro Barberini (Línea A, 6 min a pie)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "7 min a pie",
          description: "A 7 minutos caminando desde el Panteón. Lanzar la moneda en Nochebuena es un recuerdo imborrable.",
          lat: 41.9009,
          lng: 12.4833,
          mapsQuery: "Fontana di Trevi Roma"
        },
        {
          id: "rom-cena-24",
          name: "Cena de Nochebuena (IMPORTANTE: reservar con tiempo)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "3-10 min a pie",
          description: "En Italia el 24 de diciembre muchos restaurantes cierran temprano o hacen menú especial de Nochebuena (pescado/mariscos). Reserven mesa en octubre/noviembre.",
          lat: 41.8980,
          lng: 12.4760,
          mapsQuery: "Ristorante cerca Pantheon Roma"
        }
      ],
      flexTip: "AVISO NAVIDAD: Para ir a Venezia Santa Lucia por la mañana, tomen el vaporetto con 1 hora de holgura (salgan ~08:45 de Ca' Brighella). En Roma, disfruten la tarde a pie: todo está a 5 minutos del departamento."
    },
    {
      dayNumber: 14,
      date: "2026-12-25",
      dateLabel: "Vie 25 dic",
      cityId: "roma",
      cityName: "Roma (Navidad)",
      title: "Navidad en Roma: Vaticano, Trastevere y plazas",
      summary: "Un día de Navidad inolvidable al aire libre, adaptado a los horarios festivos de Roma.",
      hotelId: "eve-pantheon",
      pace: "Caminata libre y festiva",
      transport: null,
      excelPlans: [
        "Día completo en Roma (Navidad — monumentos cerrados como Coliseo y Museos Vaticanos)"
      ],
      spots: [
        {
          id: "rom-sanpedro",
          name: "Plaza de San Pedro (Bendición Urbi et Orbi a las 12:00)",
          shortLabel: "Vaticano",
          landmarkArt: "vaticano",
          metro: "Metro Ottaviano (Línea A, 7 min a pie)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "22 min a pie plano (o 8 min taxi)",
          description: "Al mediodía el Papa da la bendición navideña desde el balcón central. El árbol gigante y el pesebre de la plaza son espectaculares (llegar 10:45-11:00).",
          lat: 41.9022,
          lng: 12.4573,
          mapsQuery: "Piazza San Pietro Vaticano"
        },
        {
          id: "rom-santangelo",
          name: "Castel Sant'Angelo y Puente de los Ángeles",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "12 min a pie",
          description: "De camino entre el Panteón y el Vaticano: un puente peatonal lleno de estatuas sobre el río Tíber.",
          lat: 41.9031,
          lng: 12.4663,
          mapsQuery: "Castel Sant'Angelo Roma"
        },
        {
          id: "rom-trastevere",
          name: "Almuerzo y paseo navideño por Trastevere",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "15 min a pie cruzando el puente",
          description: "El barrio más pintoresco de Roma: calles empedradas, ropa tendida, plazas con música y trattorias familiares (reservar almuerzo de Navidad con anticipación).",
          lat: 41.8897,
          lng: 12.4694,
          mapsQuery: "Santa Maria in Trastevere Roma"
        },
        {
          id: "rom-espana",
          name: "Plaza de España y Via Condotti al atardecer",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "12 min a pie",
          description: "Escalinata icónica y vitrinas navideñas preciosas para pasear tranquilos con un gelato (sí, en Roma se come gelato todo el año).",
          lat: 41.9057,
          lng: 12.4823,
          mapsQuery: "Piazza di Spagna Roma"
        }
      ],
      flexTip: "El 25 de diciembre el Coliseo y los Museos Vaticanos están CERRADOS, así que es el día perfecto para vivir la Roma al aire libre, comer sin apuro y disfrutar la Navidad en el Vaticano y Trastevere."
    },
    {
      dayNumber: 15,
      date: "2026-12-26",
      dateLabel: "Sáb 26 dic",
      cityId: "roma",
      cityName: "Roma",
      title: "Roma Imperial: Coliseo, Foro Romano y miradores",
      summary: "El gran día de historia antigua (Coliseo abierto el 26 dic) y despedida gastronómica de Italia.",
      hotelId: "eve-pantheon",
      pace: "Activo",
      transport: null,
      excelPlans: [
        "Día completo en Roma (Nota: Museos Vaticanos cierran el 26 dic por San Esteban, pero Coliseo y Foro están ABIERTOS)"
      ],
      spots: [
        {
          id: "rom-coliseo",
          name: "Coliseo Romano, Foro Romano y Monte Palatino",
          shortLabel: "Coliseo",
          landmarkArt: "coliseo",
          metro: "Metro Colosseo (Línea B, justo enfrente)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "18 min a pie o 7 min en taxi",
          description: "Imprescindible comprar entradas exactamente 30 días antes (26 de noviembre) en la web oficial. El Coliseo tiene ascensor para subir al segundo nivel sin esfuerzo.",
          lat: 41.8902,
          lng: 12.4922,
          mapsQuery: "Colosseo Roma"
        },
        {
          id: "rom-venezia",
          name: "Piazza Venezia y Monumento a Víctor Manuel II",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "8 min a pie",
          description: "De regreso hacia el Panteón: pueden subir en ascensor panorámico a la terraza (o solo mirar desde las escaleras) para ver toda Roma antigua desde arriba.",
          lat: 41.8947,
          lng: 12.4829,
          mapsQuery: "Altare della Patria Piazza Venezia Roma"
        },
        {
          id: "rom-monti",
          name: "Almuerzo en el Barrio Monti",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "A 5 min a pie del Coliseo",
          description: "Barrio bohemio y súper auténtico justo detrás del Coliseo, ideal para comer una carbonara o cacio e pepe espectacular.",
          lat: 41.8950,
          lng: 12.4905,
          mapsQuery: "Rione Monti Roma"
        },
        {
          id: "rom-tazza",
          name: "Café histórico y últimas compras alrededor del Panteón",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "2 min a pie",
          description: "La Casa del Caffè Tazza d'Oro (a 1 cuadra del depto) es famosa por su espresso y granita di caffè, y venden café en grano para llevar a Chile.",
          lat: 41.8992,
          lng: 12.4777,
          mapsQuery: "La Casa del Caffe Tazza d'Oro Roma"
        }
      ],
      flexTip: "Mañana el vuelo a Madrid sale temprano (09:25 desde Fiumicino). Dejen acordado un taxi oficial (tarifa fija €55 desde el centro de Roma al aeropuerto) para salir a las 06:45."
    },
    {
      dayNumber: 16,
      date: "2026-12-27",
      dateLabel: "Dom 27 dic",
      cityId: "madrid-2",
      cityName: "Roma → Madrid",
      title: "Regreso a Madrid y magia navideña en Puerta del Sol",
      summary: "Vuelo matutino a Madrid y tarde relajada estrenando el departamento en plena Puerta del Sol.",
      hotelId: "puerta-del-sol",
      pace: "Viaje + Paseo libre",
      transport: {
        type: "avion",
        label: "Vuelo Roma → Madrid",
        from: "Roma Fiumicino (FCO)",
        to: "Madrid-Barajas Intl. (MAD)",
        departure: "09:25",
        arrival: "12:00",
        duration: "2h 35m",
        fromExcel: true
      },
      excelPlans: [
        "Vuelo a Madrid (09:25 Fiumicino → 12:00 Barajas Intl.)"
      ],
      spots: [
        {
          id: "mad2-plazamayor",
          name: "Puerta del Sol y Mercado de Navidad de Plaza Mayor",
          shortLabel: "Plaza Mayor",
          landmarkArt: "sol",
          metro: "Metro Sol (L1, L2, L3)",
          category: "navidad",
          categoryLabel: "Ambiente Navideño",
          fromExcel: false,
          walkFromHotel: "1 a 3 min a pie",
          description: "Justo bajando del departamento: la Plaza Mayor se llena de casetas navideñas tradicionales y luces espectaculares.",
          lat: 40.4155,
          lng: -3.7074,
          mapsQuery: "Plaza Mayor Madrid"
        },
        {
          id: "mad2-sanmiguel",
          name: "Mercado de San Miguel",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "5 min a pie",
          description: "Mercado histórico de hierro y cristal ideal para picotear jamón ibérico, croquetas, aceitunas y un vermut o vino español.",
          lat: 40.4154,
          lng: -3.7090,
          mapsQuery: "Mercado de San Miguel Madrid"
        },
        {
          id: "mad2-sangines",
          name: "Chocolatería San Ginés (churros con chocolate)",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "3 min a pie",
          description: "Clásico madrileño desde 1894, a 3 minutos del depto. Perfecto para la once o después de caminar con el frío de diciembre.",
          lat: 40.4167,
          lng: -3.7069,
          mapsQuery: "Chocolateria San Gines Madrid"
        }
      ],
      flexTip: "Hoy llegan a mediodía después de madrugar en Roma: almuercen rico cerca de Sol, descansen un rato en el depto y salgan al caer la tarde (18:00) cuando se encienden todas las luces de Madrid."
    },
    {
      dayNumber: 17,
      date: "2026-12-28",
      dateLabel: "Lun 28 dic",
      cityId: "madrid-2",
      cityName: "Madrid",
      title: "Madrid de los Austrias: Palacio Real, Debod y Gran Vía",
      summary: "Día completo caminando a paso cómodo por el corazón monumental y comercial de Madrid.",
      hotelId: "puerta-del-sol",
      pace: "Moderado y variado",
      transport: null,
      excelPlans: [
        "Día completo en Madrid"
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
          fromExcel: false,
          walkFromHotel: "9 min a pie",
          description: "Uno de los palacios reales más impresionantes de Europa, bajando directo por Calle Mayor desde el alojamiento.",
          lat: 40.4180,
          lng: -3.7143,
          mapsQuery: "Palacio Real de Madrid"
        },
        {
          id: "mad2-debod",
          name: "Templo de Debod y Mirador del Parque del Oeste",
          shortLabel: "Templo Debod",
          landmarkArt: "debod",
          metro: "Metro Plaza de España (L3, L10)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "18 min a pie o 6 min taxi",
          description: "Un auténtico templo egipcio regalado a España, rodeado de jardines con la mejor puesta de sol de Madrid (~17:50).",
          lat: 40.4240,
          lng: -3.7178,
          mapsQuery: "Templo de Debod Madrid"
        },
        {
          id: "mad2-granvia",
          name: "Gran Vía y Azotea del Círculo de Bellas Artes",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "7 min a pie",
          description: "Arquitectura monumental, tiendas, teatros y una vista de 360° de todo Madrid desde la azotea (subida en ascensor).",
          lat: 40.4184,
          lng: -3.6966,
          mapsQuery: "Circulo de Bellas Artes Madrid"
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
          description: "Si quieren completar el 'doblete futbolero' después de Barcelona, el recién renovado Bernabéu es un espectáculo aparte.",
          lat: 40.4531,
          lng: -3.6883,
          mapsQuery: "Estadio Santiago Bernabeu Madrid"
        }
      ],
      flexTip: "Madrid es ideal para dividirse un par de horas si tienen gustos distintos: unos pueden ir al Bernabéu o tiendas de Gran Vía mientras otros disfrutan el Palacio Real y un café tranquilo en Plaza de Oriente."
    },
    {
      dayNumber: 18,
      date: "2026-12-29",
      dateLabel: "Mar 29 dic",
      cityId: "madrid-2",
      cityName: "Madrid",
      title: "Arte, Retiro, compras o escapada a Toledo",
      summary: "Último día completo en Europa: elijan entre disfrutar Madrid a fondo o una escapada de medio día a Toledo.",
      hotelId: "puerta-del-sol",
      pace: "100% a elección",
      transport: null,
      excelPlans: [
        "Último día completo en Madrid"
      ],
      spots: [
        {
          id: "mad2-prado",
          name: "Museo del Prado (Velázquez, Goya, El Bosco)",
          shortLabel: "Museo Prado",
          landmarkArt: "prado",
          metro: "Metro Banco de España (L2) / Estación del Arte (L1)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "14 min a pie",
          description: "Una de las mejores pinacotecas del mundo. Conviene ver las obras maestras en 2 horas tranquilas para disfrutarlo sin fatiga.",
          lat: 40.4138,
          lng: -3.6921,
          mapsQuery: "Museo Nacional del Prado Madrid"
        },
        {
          id: "mad2-retiro",
          name: "Palacio de Cristal y Parque del Retiro",
          shortLabel: "Retiro",
          landmarkArt: "retiro",
          metro: "Metro Retiro (L2) / Ibiza (L9)",
          category: "paseo",
          categoryLabel: "Miradores y Paseos",
          fromExcel: false,
          walkFromHotel: "18 min a pie",
          description: "Paseo invernal precioso junto al estanque y el Palacio de Cristal, y luego salida por la Puerta de Alcalá hacia el barrio de Salamanca.",
          lat: 40.4136,
          lng: -3.6820,
          mapsQuery: "Palacio de Cristal del Retiro Madrid"
        },
        {
          id: "mad2-toledo",
          name: "Plan alternativo: Escapada a Toledo (33 min en tren)",
          category: "cultura",
          categoryLabel: "Cultura e Historia",
          fromExcel: false,
          walkFromHotel: "Tren AVE desde Atocha (33 min)",
          description: "Si todavía tienen energía de sobra, Toledo es una ciudad medieval amurallada de cuento a solo media hora de Madrid.",
          lat: 39.8628,
          lng: -4.0273,
          mapsQuery: "Toledo Casco Historico"
        },
        {
          id: "mad2-despedida",
          name: "Cena de despedida en La Latina o Casa Botín",
          category: "gastro",
          categoryLabel: "Gastronomía y Cafés",
          fromExcel: false,
          walkFromHotel: "5-10 min a pie",
          description: "Brinden por los 18 días en Europa en Cava Baja (tapas y vinos) o en Sobrino de Botín (el restaurante más antiguo del mundo, a 5 min del depto).",
          lat: 40.4141,
          lng: -3.7080,
          mapsQuery: "Restaurante Botin Madrid"
        }
      ],
      flexTip: "Aprovechen la tarde para las últimas compras (El Corte Inglés de Sol/Preciados está a 2 minutos y tramita devolución de IVA / Tax Free con pasaporte) y ordenar maletas sin apuro."
    },
    {
      dayNumber: 19,
      date: "2026-12-30",
      dateLabel: "Mié 30 dic",
      cityId: "madrid-2",
      cityName: "Madrid → Santiago",
      title: "Vuelo de regreso a casa",
      summary: "Traslado al aeropuerto de Barajas y regreso a Santiago justo para recibir el Año Nuevo en familia.",
      hotelId: null,
      pace: "Regreso",
      transport: {
        type: "avion",
        label: "Vuelo Madrid → Santiago",
        from: "Madrid-Barajas Intl. (MAD)",
        to: "Aeropuerto Arturo Merino Benítez (SCL)",
        departure: "12:10",
        arrival: "23:30",
        duration: "13h 20m aprox.",
        fromExcel: true
      },
      excelPlans: [
        "Salida desde Madrid: 12:10",
        "Llegada a Santiago: 23:30"
      ],
      spots: [],
      flexTip: "Salgan del departamento a las 08:30 en taxi oficial (€33 tarifa fija al aeropuerto) para llegar con calma a hacer Tax Free (si compraron) y despachar maletas."
    }
  ],

  practicalTips: [
    {
      icon: "🧥",
      title: "Clima en diciembre (vestirse en capas)",
      text: "Esperen entre 3°C y 13°C. Lo más cómodo es primera capa térmica liviana, chaleco y una buena parka cortaviento + bufanda y guantes. Adentro de museos y trenes hay buena calefacción."
    },
    {
      icon: "👟",
      title: "Ritmo cómodo para los 4",
      text: "En Europa se camina bastante sobre adoquines. Usen zapatillas ya amoldadas y cómodas. Cada tarde pueden hacer una pausa de 45 min en un café calentito o volver al alojamiento (todos están muy bien ubicados)."
    },
    {
      icon: "🎄",
      title: "Clave de Navidad en Roma (24, 25 y 26 dic)",
      text: "El 25 dic cierran Coliseo y Museos Vaticanos (y los Museos Vaticanos también cierran el 26 dic). Reserven sus cenas de 24 y 25 de diciembre con al menos 1 mes de anticipación."
    },
    {
      icon: "☀️",
      title: "Horas de luz en invierno",
      text: "En París y Venecia anochece cerca de las 16:45–17:00; en Madrid y Roma cerca de las 17:45. Aprovechen las mañanas para exteriores/miradores y dejen museos, cafés o luces navideñas para las tardes."
    },
    {
      icon: "🚆",
      title: "Trenes con equipaje",
      text: "Lleven maletas medianas fáciles de subir a los compartimentos del tren. En Atocha y Barcelona-Sants hay control de equipaje tipo aeropuerto (llegar 30-40 min antes); en Italia y Francia se sube directo al andén (llegar 20-25 min antes)."
    }
  ],

  checklistGroups: [
    {
      id: "maleta-ropa",
      icon: "🧥",
      title: "Maleta por persona — 19 días / 17 noches (Invierno 3°C a 13°C)",
      items: [
        { id: "chk-parka", text: "1 parka o abrigo principal abrigado, liviano y resistente a lluvia/viento (llévalo puesto en el avión)" },
        { id: "chk-chaqueta2", text: "1 chaqueta intermedia liviana o polar/pluma delgado (para combinar en capas o días soleados)" },
        { id: "chk-termica", text: "3 primeras capas térmicas (poleras manga larga térmicas + 1 o 2 calzas térmicas para París/Venecia)" },
        { id: "chk-poleras", text: "6 a 7 poleras o camisas manga larga (reutilizables con 1 lavado a mitad del viaje)" },
        { id: "chk-chalecos", text: "3 a 4 chalecos, sweaters o polerones cómodos" },
        { id: "chk-pantalones", text: "3 pantalones cómodos (ej. 2 jeans/gabardina + 1 pantalón más relajado/viaje)" },
        { id: "chk-navidad", text: "1 tenida un poco más arreglada para la cena de Nochebuena (24 dic) y Navidad (25 dic) en Roma" },
        { id: "chk-interior", text: "10 a 12 prendas de ropa interior (pensando en hacer 1 lavado rápido a mitad del viaje)" },
        { id: "chk-calcetines", text: "8 a 10 pares de calcetines abrigados (ojalá lana merino o térmicos, secan rápido)" },
        { id: "chk-pijama", text: "2 pijamas cómodos (adentro de hoteles y deptos hay calefacción, no hace falta pijama polar grueso)" },
        { id: "chk-zapatillas", text: "2 pares de calzado ya amoldados (1 zapatilla muy cómoda caminadora + 1 botín o segunda zapatilla por si llueve)" },
        { id: "chk-guantes", text: "1 gorro, 1 bufanda/cuello abrigado y 1 par de guantes (ojalá táctiles para usar el celular)" },
        { id: "chk-paraguas", text: "1 paraguas compacto plegable por cada 2 personas + 1 bolsa plegable para ropa sucia" },
        { id: "chk-lavado", text: "Plan de 1 lavado a mitad del viaje (en Barcelona/Roma tienen depto, o lavandería rápida en París) para no cargar maletas gigantes en los trenes" }
      ]
    },
    {
      id: "mano-vuelo",
      icon: "🎒",
      title: "Mochila / Equipaje de Mano (Vuelo 13h + Día a Día)",
      items: [
        { id: "chk-muda-mano", text: "1 muda completa (ropa interior, calcetines y polera) en equipaje de mano por si se retrasa la maleta" },
        { id: "chk-ropa-vuelo", text: "Ropa cómoda para el vuelo nocturno de 13h + calcetines extras" },
        { id: "chk-almohada", text: "Almohada de cuello, tapones de oídos y antifaz para dormir en el avión" },
        { id: "chk-mochila", text: "Mochila liviana o cartera cruzada con cierre seguro para caminar (anti-carteristas en metro)" },
        { id: "chk-botella", text: "1 botella reutilizable vacía (se rellena tras seguridad y en las fuentes de agua potable de Roma)" }
      ]
    },
    {
      id: "docs",
      icon: "📄",
      title: "Documentos, Trámites y Dinero",
      items: [
        { id: "chk-pasaporte", text: "4 pasaportes vigentes (mínimo 6 meses desde el 30 dic) + foto guardada en cada celular" },
        { id: "chk-seguro", text: "Seguro de viaje obligatorio (cobertura Schengen ≥ €30.000) con póliza en PDF e impresa" },
        { id: "chk-etias", text: "Revisar si aplica autorización ETIAS para chilenos a fines de 2026" },
        { id: "chk-bancos", text: "Avisar viaje a los bancos y activar tarjetas de crédito/débito para compras en Europa" },
        { id: "chk-euros", text: "Efectivo en Euros (€200–€300 en billetes de €10/€20 para cafés, taxis y propinas)" },
        { id: "chk-esim", text: "Internet en los celulares (eSIM Europa 20 días o plan roaming) para Google Maps y esta app" },
        { id: "chk-pdfs", text: "Carpeta sin internet en el celular con pasajes aéreos, trenes y reservas de los 6 hoteles" }
      ]
    },
    {
      id: "reservas",
      icon: "🗓️",
      title: "Reservas Clave que Pueden Faltar",
      items: [
        { id: "chk-cena24", text: "Reservar cena de Nochebuena (24 dic en Roma) — ¡se agota semanas antes!" },
        { id: "chk-cena25", text: "Reservar almuerzo o cena de Navidad (25 dic en Roma)" },
        { id: "chk-checkin-apt", text: "Coordinar hora de llegada por WhatsApp con Eve Luxury Apartments (Roma) y depto Puerta del Sol (Madrid)" },
        { id: "chk-ent-sep", text: "Revisar entradas en SEPTIEMBRE (Versalles, Louvre y Torre Eiffel según el Excel)" },
        { id: "chk-ent-bcn", text: "Comprar Sagrada Familia (2 meses antes), Park Güell y Estadio Barça" },
        { id: "chk-ent-coliseo", text: "Comprar Coliseo + Foro Romano exactamente el 26 de noviembre (30 días antes)" },
        { id: "chk-notredame", text: "Sacar horario gratuito de Notre Dame online (2 a 3 días antes del 18 dic)" }
      ]
    },
    {
      id: "tech",
      icon: "🔌",
      title: "Tecnología y Enchufes (Para los 4)",
      items: [
        { id: "chk-adaptador", text: "3 a 4 adaptadores de enchufe europeo Tipo C (2 patas redondas delgadas — sirve en España, Francia e Italia)" },
        { id: "chk-powerbank", text: "2 baterías externas (Power Bank) — el frío descarga el celular más rápido al usar GPS y fotos" },
        { id: "chk-cargador", text: "1 cargador múltiple USB (4 puertos) + cables de carga para cargar todos los teléfonos en el hotel" },
        { id: "chk-audifonos", text: "Audífonos para el vuelo de 13h y para audioguías (Sagrada Familia, Louvre, Versalles)" },
        { id: "chk-candado", text: "Candados TSA y etiqueta con nombre/teléfono en cada maleta (y 1 pesa de maleta portátil opcional)" }
      ]
    },
    {
      id: "salud",
      icon: "💊",
      title: "Salud, Aseo y Botiquín (19 días)",
      items: [
        { id: "chk-remedios", text: "Medicamentos de uso diario para 22 días (19 + 3 de margen) en equipaje de mano + copia de receta" },
        { id: "chk-botiquin", text: "Botiquín familiar: ibuprofeno/paracetamol, antihistamínico, acidez/estómago, antigripal y parches para ampollas (Compeed)" },
        { id: "chk-crema", text: "Crema hidratante de manos/cara y bálsamo labial (el frío seco y la calefacción resecan mucho)" },
        { id: "chk-aseo", text: "Neceser de aseo (cepillo, pasta, desodorante, protector solar facial) — líquidos ≤ 100 ml si van en cabina" },
        { id: "chk-lentes", text: "Lentes ópticos de repuesto (si usan) y lentes de sol para días despejados de invierno" }
      ]
    }
  ]
};
