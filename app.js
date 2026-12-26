"use strict";

/* ---------- Datos ---------- */
const STORE_KEY = "londres-app-v1";

const mq = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const DEFAULT_DATA = {
  schema: 6,
  trip: { city: "Londres", start: "2026-12-27", end: "2027-01-01", aptName: "Apartamento (Tower Court, Islington)", aptUrl: "https://www.google.com/maps/search/?api=1&query=36+Tower+Court%2C+Canonbury+Street%2C+London+N1+2US" },
  days: [
    { id: "d1", label: "27 dic · Llegada", items: [
      { id: "d1a", time: "11:40", title: "Llegada a Gatwick", place: "Aeropuerto de Gatwick", notes: "Después: traslado al apartamento, dejar maletas y descansar", maps: mq("Gatwick Airport") , info: "Gatwick es el segundo aeropuerto de Londres, a unos 45 km al sur. Para llegar al apartamento: tren Thameslink o Southern hasta London Bridge o Victoria y luego metro/Overground a Canonbury. Se paga con contactless directamente en los tornos, no hace falta billete. Curiosidad: Gatwick tiene la pista de aeropuerto de un solo uso más transitada del mundo."},
      { id: "d1b", time: "15:15", title: "Trafalgar Square", notes: "Árbol de Navidad · Gratis", maps: mq("Trafalgar Square, London") , info: "El corazón ceremonial de Londres. La columna de Nelson (52 m) se erigió en 1843 en honor al almirante de la batalla de Trafalgar. Los cuatro leones de bronce de su base se fundieron con cañones franceses capturados. Curiosidad: desde 1947 Noruega regala cada año a Londres el árbol de Navidad de la plaza, en agradecimiento por el apoyo británico en la II Guerra Mundial."},
      { id: "d1c", time: "15:45", title: "Leicester Square Christmas Market", notes: "Gratis entrar; comida/compras aparte", maps: mq("Leicester Square, London") , info: "Leicester Square es el centro del ocio londinense: aquí se estrenan las películas con alfombra roja. En Navidad se llena de un mercadillo con puestos de comida, artesanía y luces. Curiosidad: en el centro hay una estatua de Shakespeare y, desde 2020, figuras de personajes de cine como Mary Poppins y Mr. Bean repartidas por la plaza."},
      { id: "d1d", time: "16:15", title: "Covent Garden", notes: "Decoración navideña y mercado · Gratis entrar", maps: mq("Covent Garden, London") , info: "Antiguo mercado de frutas y verduras de Londres (el edificio de hierro y cristal es de 1830), hoy repleto de tiendas, cafés y artistas callejeros: es uno de los pocos lugares donde la actuación callejera está regulada y hay 'casting' para actuar. Curiosidad: en los alrededores se rodó parte de My Fair Lady y aquí están los famosos 'pudding lanes' navideños con decoración gigante."},
      { id: "d1ralph", time: "17:00", title: "Ralph's Coffee (Ralph Lauren)", place: "1 New Bond St, Mayfair", notes: "Café/merienda en plena Bond Street · Domingos cierra 18:00 (llegar antes de 17:15 por si hay cola)", maps: mq("Ralph's Coffee, 1 New Bond Street, London"), info: "La cafetería de la flagship de Ralph Lauren en Mayfair, en el número 1 de New Bond Street: estética verde botella y latón, café de especialidad, brownies, cookies y vasos navideños de colección. En Navidad suele tener decoración festiva frente a las fachadas iluminadas de Cartier y Bond Street."},
      { id: "d1e", time: "17:45", title: "Bond Street", notes: "Luces navideñas y escaparates · Gratis", maps: mq("Bond Street, London") , info: "Bond Street es la calle más elegante de Londres, con las joyerías y boutiques de lujo más antiguas de la ciudad desde el siglo XVIII. En Navidad sus escaparates son una atracción en sí mismos. Curiosidad: aquí estuvo la tienda donde Lord Nelson compraba regalos para Lady Hamilton, y sigue habiendo joyeros con siglos de historia."},
      { id: "d1f", time: "18:05", title: "Oxford Street", notes: "Luces y paseo · Gratis", maps: mq("Oxford Street, London") , info: "La calle comercial más transitada de Europa: unos 300 comercios y hasta medio millón de personas al día. Las luces de Navidad de Oxford Street se encienden desde 1959 y cada año cambian de diseño. Curiosidad: Selfridges, el gran almacén que verás, fue fundado en 1909 por un americano que inventó la frase 'quedan X días para Navidad'."},
      { id: "d1g", time: "18:30", title: "Regent Street", notes: "Luces navideñas · Gratis", maps: mq("Regent Street, London") , info: "Curiosidad histórica: Regent Street fue la primera calle comercial planificada de Londres (1825, arquitecto John Nash) y la primera en iluminarse de noche por Navidad, en 1954. Sus ángeles navideños son de los adornos más fotografiados del mundo. Todos los edificios de la curva (Quadrant) están protegidos."},
      { id: "d1h", time: "18:55", title: "Carnaby Street", notes: "Luces y ambiente · Gratis", maps: mq("Carnaby Street, London") , info: "Carnaby Street fue el epicentro del Swinging London de los 60: aquí compraban los Beatles, los Rolling Stones y The Who. Hoy sigue siendo una zona de moda independiente y sus luces navideñas suelen tener temática original cada año. Curiosidad: el nombre viene de una casa del siglo XVII llamada Karnaby House, mucho antes de la fama mod."},
      { id: "d1i", time: "19:30", title: "Cena por Soho o Chinatown", notes: "Chinatown: Bunsik, Bun House o Noodle Inn", maps: mq("Chinatown, London") , info: "Soho y Chinatown son el centro neurálgico de la noche londinense. Chinatown se instaló en esta zona en los años 70 (antes la comunidad china vivía en Limehouse, en los docks) y sus faroles rojos y puertas ceremoniales son de la década de 2000. Consejo: Bun House es famoso por sus bao buns de nata a la plancha; en Noodle Inn, los fideos biang biang estirados a mano."}
    ]},
    { id: "d2", label: "28 dic · Monumental + Harrods", items: [
      { id: "d2a", time: "09:30", title: "Buckingham Palace", notes: "Exterior y fotos · Gratis", maps: mq("Buckingham Palace") , info: "Residencia oficial de la monarquía desde 1837. Tiene 775 habitaciones y el jardín privado más grande de Londres. La bandera indica si el rey está dentro: ondean la Royal Standard (está) o la Union Jack (no está). Curiosidad: el cambio de guardia se hace desde 1660 y los soldados llevan sus uniformes de oso desde la batalla de Waterloo."},
      { id: "d2b", time: "10:15", title: "St James's Park", notes: "Gratis", maps: mq("St James's Park, London") , info: "El parque real más antiguo de Londres y quizá el más bonito: lago con pelícanos (los primeros llegaron de regalo del embajador ruso en 1664), vistas al palacio y ardillas que comen de la mano. Curiosidad: fue aquí donde Enrique VIII cazaba ciervos y donde se celebraron los primeros fuegos artificiales de Inglaterra."},
      { id: "d2c", time: "11:00", title: "Westminster Abbey", notes: "Gratis por fuera; entrada de pago si visitas el interior", maps: mq("Westminster Abbey") , info: "La abadía (1065) es donde se coronan los monarcas ingleses desde Guillermo el Conquistador en 1066, y donde se casó William y Kate en 2011. En la Esquina de los Poetas descansan Dickens, Chaucer y Darwin. Curiosidad: la silla de coronación tiene 700 años y hasta 1996 incorporaba la 'Piedra del Destino' de los reyes escoceses."},
      { id: "d2d", time: "12:00", title: "Big Ben y Houses of Parliament", notes: "Fotos desde el exterior · Gratis por fuera", maps: mq("Big Ben, London") , info: "Oficialmente el 'Big Ben' es solo la campana de 13,5 toneladas; la torre se llama Torre Isabel (renombrada en 2012 por el jubileo de Isabel II). El Parlamento es el Palacio de Westminster, con 1.100 habitaciones y reconstruido tras el incendio de 1834. Curiosidad: cuando la luz de la cima está encendida de noche, el Parlamento está sesionando."},
      { id: "d2e", time: "12:45", title: "Westminster Bridge", notes: "Gratis", maps: mq("Westminster Bridge") , info: "Puente de 1862 con las mejores fotos del Big Ben y el London Eye. Está pintado de verde, el color de los bancos de los Comunes. Curiosidad: el puente actual reemplazó a uno de 1750 donde los personajes ilustres tenían palcos para ver los espectáculos fluviales, y aquí cruzaba el tubo que transportaba agua potable al West End."},
      { id: "d2f", time: "13:15", title: "Comer y descansar" },
      { id: "d2g", time: "14:30", title: "London Eye", notes: "Paseo por la zona · Gratis por fuera; entrada si subes (reservar hora)", maps: mq("London Eye") , info: "El London Eye mide 135 m y fue la noria más alta del mundo cuando abrió en el año 2000 (los londinenses la llamaron 'the wheel'). Sus 32 cápsulas representan los 32 distritos de Londres; la número 13 no existe por superstición. Curiosidad: una vuelta completa dura 30 minutos y nunca se detiene para subir pasajeros (rota a solo 26 cm/s)."},
      { id: "d2h", time: "16:00", title: "Southbank Winter Market", notes: "Puestos junto al Támesis · Gratis entrar", maps: mq("Southbank Centre, London") , info: "Southbank Centre es el mayor complejo de artes de Europa, construido para el Festival de Gran Bretaña de 1951. En invierno, el paseo junto al Támesis se llena de puestos de comida caliente, chocolate y regalos, con el skyline iluminado enfrente. Curiosidad: el paseo ribereño (Queen's Walk) sigue la ruta que hacían en barco las procesiones reales hacia la Torre."},
      { id: "d2i", time: "17:45", title: "London Eye y Parlamento iluminados", notes: "Ya es de noche desde las 16:00 · Gratis", maps: mq("London Eye") , info: "De noche, el London Eye se ilumina con colores que celebran efemérides (rojo en Nochevieja, azul por eventos reales...). El Palacio de Westminster proyecta una luz en su torre cuando hay sesión. Curiosidad: en Nochevieja, la noria es el centro de los famosos fuegos artificiales de Londres: cada año se lanzan unas 12.000 pirotecnias en 12 minutos."},
      { id: "d3d", time: "18:30", title: "Harrods", notes: "Grandes almacenes y fachada iluminada de noche · Abre hasta 21:00 · Gratis entrar. Desde Westminster ~18 min en metro a Knightsbridge", maps: mq("Harrods, London") , info: "Harrods (1849) es el almacén más famoso de Europa: 7 plantas, 330 departamentos y su propio código de vestimenta. Sus escaparates navideños y el salón egipcio son de visita obligada. Curiosidad: hasta 1914, los ascensores tenían asientos y los clientes podían pedir champán mientras compraban; hoy vende desde fajas hasta pinturas de Picasso."},
      { id: "d3c", time: "20:00", title: "Cena por Knightsbridge / South Kensington", notes: "Opción top al lado de Harrods: Swiss Butter (Gloucester Road)" }
    ]},
    { id: "d3", label: "29 dic · Notting Hill + Camden + Moco", items: [
      { id: "d3a", time: "09:30", title: "Notting Hill y Portobello Road", notes: "Casas de colores y librería · Martes: mercado parcial, sin antigüedades (solo vie/sáb) · Gratis", maps: mq("Portobello Road, London") , info: "Notting Hill era un barrio de moda bohemio famoso por el mercadillo de antigüedades de Portobello Road, activo desde el siglo XIX y el mayor de antigüedades del mundo (sábados, el día grande). La película Notting Hill (1999) disparó la fama de sus casas de colores. Curiosidad: la librería azul de la película sigue existiendo en el número 13 de Blenheim Crescent."},
      { id: "d4f", time: "11:15", title: "Camden Market y comida", notes: "Por la mañana/mediodía con todos los puestos abiertos (abre 10:00) · Desde Notting Hill ~25-30 min (bus 31 directo o metro) · Gratis entrar", maps: mq("Camden Market, London") , info: "Camden Market es en realidad un conjunto de mercados dentro de los antiguos establos y almacenes del canal Regent's Canal, donde se descargaban los barcos de carbón. Desde los 70 es la cuna de las tribus urbanas londinenses: punks, góticos, mods. Curiosidad: Amy Winehouse vivió y actuó en Camden; hay una estatua suya en el mercado de Stables."},
      { id: "d3e", time: "14:15", title: "Hyde Park (Marble Arch)", notes: "Desde Camden Town ~20 min en metro hasta Marble Arch · Paseo por Speakers' Corner y vistas de Winter Wonderland desde fuera · Gratis", maps: mq("Hyde Park, London") , info: "Hyde Park es el parque real más famoso: 142 hectáreas donde en 1851 se celebró la Gran Exposición dentro del Crystal Palace. En invierno alberga Winter Wonderland en su zona sureste, que se puede ver iluminado desde fuera al pasear por el parque sin necesidad de entrar. Curiosidad: en la esquina noreste está el Speakers' Corner, donde desde 1872 cualquiera puede subirse a un cajón y hablar de lo que quiera."},
      { id: "d3moco", time: "15:15", title: "Moco Museum", notes: "Reserva de Groupon: enseñar el voucher (ver Tickets) · 15:15 · Visita de 1-1,5 h · Marble Arch, esquina NE de Hyde Park", maps: mq("Moco Museum London") , info: "El Moco Museum (2024) es la sede londinense del museo de arte moderno de Ámsterdam: tres plantas junto a Marble Arch con Banksy (tiene una de las colecciones más grandes del mundo de su obra), Warhol, Basquiat, Kusama y salas de arte digital inmersivo. Curiosidad: 'moco' viene de modern & contemporary, y el edificio es una casa señorial de 1924 reconvertida."},
      { id: "d3f", time: "17:00", title: "Tarde-noche libre · Mayfair, Soho o Hyde Park", notes: "Paseo y cena sin prisas tras el museo · Winter Wonderland se ve iluminado desde fuera en Hyde Park", maps: mq("Mayfair, London") , info: "Al salir del Moco Museum junto a Marble Arch tenéis a un paso Hyde Park iluminado (con Winter Wonderland visible desde fuera sin necesidad de entrar), Mayfair y Soho. Ideal para improvisar un paseo tranquilo y cenar sin horarios."}
    ]},
    { id: "d4", label: "30 dic · Wembley + Tussauds + NHM", items: [
      { id: "d4a", time: "09:00", title: "Salida hacia Wembley" },
      { id: "d4b", time: "10:00", title: "Wembley Stadium Tour", notes: "Hasta ~11:30 · Entrada de pago; reservar día y hora", maps: mq("Wembley Stadium") , info: "Wembley es el estadio más grande de Reino Unido (90.000 asientos) y el segundo de Europa. Su arco de 133 m se ve a kilómetros y se ilumina por la noche. El tour baja al vestuario de Inglaterra y sube la Copa FA a la zona de trofeos. Curiosidad: el estadio nuevo (2007) se construyó sobre el legendario estadio antiguo de 1923, escenario del único Mundial ganado por Inglaterra (1966)."},
      { id: "d4c", time: "11:30", title: "Fotos, tienda y traslado a Baker Street", notes: "Jubilee desde Wembley Park, ~13 min · Gratis pasear" , info: "Baker Street es famosa por un detective que nunca existió: Sherlock Holmes. Su 'casa' está en el 221B, hoy un museo (de pago) con recreación victoriana. Curiosidad: cuando Conan Doyle escribió las novelas, el número 221 de Baker Street no existía en la vida real. En el metro de Baker Street, los azulejos tienen siluetas de Sherlock."},
      { id: "d4e", time: "12:15", title: "Comer por Baker Street" },
      { id: "d4d", time: "13:00", title: "Madame Tussauds", notes: "Hasta ~15:00 · Entrada de pago; reservar hora. Se recomienda comprar online", maps: mq("Madame Tussauds, London") , info: "Madame Tussaud abrió su primer museo de cera en Londres en 1835; la propia Marie Tussaud hizo máscaras mortuorias de guillotinados en la Revolución Francesa. Hoy hay figuras de la realeza, futbolistas, Marvel y Taylor Swift. Curiosidad: las figuras se miden con más de 200 medidas y cada una tarda unos 6 meses en construirse."},
      { id: "d4g", time: "15:00", title: "Traslado a South Kensington", notes: "Circle line desde Baker Street, ~20 min · Entrar al museo por Exhibition Road" },
      { id: "d3b", time: "15:45", title: "Natural History Museum", notes: "Hasta ~17:30 · Reserva 15:45 (Order 8311333) · Última entrada 17:30, cierra 17:50. Entrada por Exhibition Road", maps: mq("Natural History Museum, London") , info: "El Museo de Historia Natural (1881) es una catedral de la ciencia: su edificio de terracota está decorado con animales extintos en la fachada oeste y vivos en la este. Dentro, el esqueleto de ballena azul de 25 m ('Hope') cuelga del techo del hall. Curiosidad: el Dippy original, el diplodocus que ocupaba el hall durante 112 años, sigue de gira por el Reino Unido."},
      { id: "d4h", time: "17:50", title: "Traslado a la City", notes: "Circle/District desde South Kensington a Liverpool Street, ~25 min" },
      { id: "d4h22", time: "18:15", title: "The Garden at 120", notes: "Gratis, normalmente sin reserva · Flexible: podéis ir antes o después", maps: mq("The Garden at 120, London"), info: "The Garden at 120 es la azotea ajardinada del edificio 120 Fenchurch Street: vistas gratuitas de la City, Tower Bridge y el Shard iluminados, normalmente sin necesidad de reserva. Curiosidad: aunque es más bajo que otros miradores (15ª planta), es de los pocos con jardín exterior real y no suele tener cola." },
      { id: "d4h23", time: "19:15", title: "Cena por Bishopsgate / Liverpool Street", notes: "Zona con mucha oferta: Eataly, Spitalfields Market cerca" }
    ]},
    { id: "d5", label: "31 dic · City + miradores", items: [
      { id: "d5z", time: "10:30", title: "Mañana tranquila por Covent Garden / Bloomsbury", notes: "Desayuno con calma y paseo hasta el museo", maps: mq("Covent Garden, London")},
      { id: "d5a", time: "12:40", title: "British Museum", notes: "Hasta ~15:00 · Entrada 12:40 (lo más pronto disponible) · Gratis con reserva", maps: mq("British Museum") , info: "El British Museum (1759) fue el primer museo público nacional del mundo y alberga 8 millones de objetos. Imprescindibles: la Piedra de Rosetta (clave para descifrar los jeroglíficos), los frisos del Partenón y las momias egipcias. Curiosidad: el juego real de Ur que hay aquí tiene 4.500 años y es uno de los juegos de mesa más antiguos que existen."},
      { id: "d5b", time: "15:30", title: "Borough Market", notes: "Hasta ~17:00 · Comida tardía · Buscar The Big Pickle", maps: mq("Borough Market, London") , info: "Borough Market es el mercado de comida más antiguo de Londres: existe documentado desde el siglo XIII junto a London Bridge. Hoy es el paraíso foodie de la ciudad: quesos, ostras, street food de todo el mundo. Curiosidad: se dice que el sándwich de cerdo con manzana y el 'scotch egg' modernos nacieron en puestos de este mercado."},
      { id: "d5c", time: "17:00", title: "London Bridge y paseo por la zona", notes: "Gratis", maps: mq("London Bridge") , info: "Aunque parezca mentira, este London Bridge moderno (1973) sustituyó al victoriano... ¡que fue vendido a un empresario americano y reensamblado piedra a piedra en Arizona! El puente medieval original llevaba casas y tiendas encima durante 600 años. Curiosidad: el puente actual tiene cámaras en sus pilares para resistir el peso, pero la leyenda de que el comprador creía que compraba el Tower Bridge es falsa: sabía lo que compraba."},
      { id: "d5d", time: "17:20", title: "Tower Bridge", notes: "Iluminado de noche · Gratis cruzar", maps: mq("Tower Bridge") , info: "Tower Bridge (1894) es el puente basculante más famoso del mundo: sus dos hojas se levantan unas 800 veces al año para dejar pasar barcos (avisan con 24 h). Parece medieval, pero es victoriano de acero revestido de piedra. Curiosidad: en 1952 un autobús de dos pisos saltó el hueco cuando el puente empezó a abrirse con él encima; el conductor recibió 10 libras de premio."},
      { id: "d5e", time: "17:50", title: "Tower of London", notes: "Exterior y alrededores · Gratis por fuera; entrada si visitas el interior", maps: mq("Tower of London") , info: "La Torre de Londres (1078) fue palacio, prisión, arsenal, zoo y aún hoy guarda las Joyas de la Corona (la corona con el diamante Cullinan de 530 quilates). Los cuervos que la habitan tienen guardián propio: la leyenda dice que si los cuervos se van, caerá la monarquía. Curiosidad: Ana Bolena y dos reinas más fueron ejecutadas aquí dentro."},
      { id: "d5f", time: "18:10", title: "St Dunstan in the East", notes: "Gratis · De noche puede estar cerrado: si no, queda como opcional", maps: mq("St Dunstan in the East, London") , info: "St Dunstan in the East es una iglesia bombardeada en el Blitz de 1941 que la ciudad decidió no reconstruir: hoy es un jardín público entre ruinas góticas cubiertas de hiedra, uno de los rincones secretos más bonitos de Londres. Curiosidad: la torre que se conserva la diseñó Christopher Wren tras el Gran Incendio de 1666."},
      { id: "d5g", time: "18:40", title: "Leadenhall Market", notes: "Gratis · Iluminado de noche", maps: mq("Leadenhall Market") , info: "Leadenhall Market es una arcada victoriana de 1881 con techos de hierro pintado y tiendas elegantes, en el corazón de la City romana (aquí estaba el foro de Londinium). Curiosidad cinéfila: aquí se rodaron las calles del Callejón Diagon y la entrada al Caldero Chorreante en Harry Potter y la Piedra Filosofal."},
      { id: "d5h", time: "19:30", title: "The Garden at 120", notes: "Gratis, normalmente sin reserva · Sky Garden estaba completo", maps: mq("The Garden at 120, London") , info: "The Garden at 120 es la azotea ajardinada del edificio 120 Fenchurch Street: vistas gratuitas de la City, Tower Bridge y el Shard, normalmente sin necesidad de reserva. Está a 2 minutos de Leadenhall Market. Curiosidad: aunque es más bajo que otros miradores (15ª planta), es de los pocos con jardín exterior real y no suele tener cola."},
      { id: "d5i", time: "22:00", title: "Nochevieja", notes: "Fuegos artificiales oficiales: comprobar venta de entradas y zonas de acceso; no se puede acceder libremente a la ribera del Támesis" , info: "Los fuegos artificiales de Nochevieja de Londres se lanzan desde el London Eye y barcazas del Támesis a medianoche. El acceso a la ribera es de pago y por zonas con entrada, y se agotan en otoño: sin entrada no hay vista. Curiosidad: el espectáculo usa unos 10-12.000 fuegos en 12 minutos; en 2000 se estrenó el 'big bang' sincronizado con las campanadas del Big Ben."}
    ]},
    { id: "d6", label: "1 ene · Vuelta", items: [
      { id: "d6a", time: "09:00", title: "Desayuno y paseo por Canonbury e Islington", notes: "Gratis", maps: mq("Canonbury, London") , info: "Canonbury e Islington forman uno de los barrios residenciales más tranquilos y con encanto del norte de Londres: plazas georgianas, casas victorianas y el canal Regent's Canal a un paseo. Canonbury Tower, que da nombre a la zona, es del siglo XVI y en ella vivieron escritores como Washington Irving. Curiosidad: el Arsenal juega a 20 minutos andando, en Holloway."},
      { id: "d6b", time: "10:30", title: "Volver al apartamento y recoger maletas" },
      { id: "d6c", time: "13:00", title: "Salida hacia Gatwick", notes: "Ajustar según tren/traslado y posibles obras del festivo", maps: mq("Gatwick Airport") },
      { id: "d6d", time: "17:20", title: "Vuelo desde Gatwick", notes: "Fin del viaje 🛫" }
    ]}
  ],
  restaurants: [
    // 27 dic · Llegada (Soho / Chinatown / Covent Garden / Leicester Sq / Bond St)
    { id: "r-ralphs", day: "d1", name: "Ralph's Coffee (Ralph Lauren)", zone: "New Bond Street · Mayfair", cuisine: "Café de especialidad y repostería", price: "££", res: false, maps: mq("Ralph's Coffee, 1 New Bond Street, London"), photos: ["img/food/ralphs-1.jpg", "img/food/ralphs-2.jpg", "img/food/ralphs-3.jpg"], notes: "1 New Bond St (junto a la flagship de Ralph Lauren) · Dom 12:00-18:00, lun-mié 10:00-18:00, jue-sáb 10:00-19:00 · Encaja en la ruta de luces del 27 dic justo en Bond Street" },
    { id: "r-joejuice", day: "d1", name: "Joe & The Juice", zone: "Soho / Covent Garden / centro", cuisine: "Zumos, café y sándwiches", price: "£", res: false, maps: mq("Joe & The Juice, Dean Street, Soho, London"), photos: ["img/food/joejuice-1.jpg", "img/food/joejuice-2.jpg", "img/food/joejuice-3.jpg"], notes: "Cadena danesa con muchas tiendas (Dean St, Broadwick St, Garrick St…) · Ideal para parar durante las luces del 27 dic o desayunar el 31 dic por Covent Garden" },
    { id: "r-creme", day: "d1", name: "Crème", zone: "Soho (4 D'Arblay St)", cuisine: "Cookies gigantes y soft serve", price: "£", res: false, maps: mq("Crème, 4 D'Arblay Street, Soho, London"), photos: ["img/food/creme-1.jpg", "img/food/creme-2.jpg"], notes: "Famosa por sus cookies enormes y tiernas, helados soft serve y postres · Ideal para merendar o capricho en plena ruta de Soho/Carnaby" },
    { id: "r-oatis", day: "d1", name: "OATIS", zone: "Leicester Square / Camden / Queensway", cuisine: "Bowls de avena, açaí, toasties y postres", price: "£", res: false, maps: mq("OATIS, 20-21 Leicester Square, London"), photos: ["img/food/oatis-1.jpg", "img/food/oatis-2.jpg"], notes: "Market Place Food Hall (20-21 Leicester Sq) y sedes en Camden y Queensway · Bowls de avena, açaí, toasties, oat soft serve y cookie dough" },
    { id: "r-brookie", day: "d1", name: "Scoopable Brookie", zone: "Leicester Square / Soho", cuisine: "Postre · brownie + cookie fundente", price: "£", res: false, maps: mq("OATIS Leicester Square London"), photos: ["img/food/brookie-1.jpg", "img/food/brookie-2.jpg"], notes: "Postre viral mitad brownie de chocolate y mitad cookie caliente y fundente (disponible en OATIS Leicester Square / Camden)" },
    { id: "r-truffleburger", day: "d1", name: "Truffle Burger", zone: "Soho (22 Bateman St) / Seven Dials / Southbank", cuisine: "Hamburguesas gourmet con trufa", price: "££", res: false, maps: mq("Truffle Burger, 22 Bateman Street, Soho, London"), photos: ["img/food/truffleburger-1.jpg", "img/food/truffleburger-2.jpg"], notes: "Burgers gourmet de carne madurada con trufa, queso raclette, mayonesa trufada y pan brioche artesanal · También tienen puesto en Southbank (28 dic)" },
    { id: "r-bunhouse", day: "d1", name: "Bun House", zone: "Chinatown (26-27 Lisle St)", cuisine: "Cantonesa · bao buns al vapor", price: "£", res: false, maps: mq("Bun House, 26-27 Lisle Street, Chinatown, London"), photos: ["img/food/bunhouse-1.jpg", "img/food/bunhouse-2.jpg"], notes: "Bao buns al vapor rellenos de cerdo BBQ, ternera, cordero o crema de huevo dulce, además de dumplings y wontons · Clásico de Chinatown" },
    { id: "r-noodleinn", day: "d1", name: "Noodle Inn", zone: "Soho (4 Old Compton St) / Spitalfields", cuisine: "China · noodles Biang Biang", price: "££", res: false, maps: mq("Noodle Inn, 4 Old Compton Street, Soho, London"), photos: ["img/food/noodleinn-1.jpg", "img/food/noodleinn-2.jpg"], notes: "Noodles anchos Biang Biang hechos a mano con aceite picante, especias y ternera cocinada lentamente · Suele haber cola, ir pronto" },
    { id: "r-breadstall", day: "d1", name: "Breadstall", zone: "Soho (92 Berwick St)", cuisine: "Pizza al corte gigante", price: "£", res: false, maps: mq("Breadstall Pizza, 92 Berwick Street, Soho, London"), photos: ["img/food/breadstall-1.jpg", "img/food/breadstall-2.jpg"], notes: "Porciones enormes estilo NY: pepperoni, mozzarella, salsa vodka, burrata o jalapeños · Abierto hasta tarde en Soho" },
    { id: "r-bunsik", day: "d1", name: "Bunsik", zone: "Chinatown (62 Charing Cross Rd) / Camden", cuisine: "Street food coreana · corn dogs", price: "£", res: false, maps: mq("Bunsik, 62 Charing Cross Road, London"), photos: ["img/food/bunsik-1.jpg", "img/food/bunsik-2.jpg"], notes: "Corn dogs coreanos de mozzarella o salchicha, pollo frito coreano, tteokbokki picante, kimbap y ramen · También en Camden (28 dic)" },
    { id: "r-dumplings", day: "d1", name: "Dumplings' Legend", zone: "Chinatown (15-16 Gerrard St)", cuisine: "China · dumplings y xiao long bao", price: "££", res: false, maps: mq("Dumplings' Legend, 15-16 Gerrard Street, Chinatown, London"), photos: ["img/food/dumplings-1.jpg", "img/food/dumplings-2.jpg"], notes: "Dumplings artesanales en el corazón de Chinatown, famosos por sus xiao long bao al vapor rellenos de carne y caldo" },
    { id: "r-benscookies", day: "d1", name: "Ben's Cookies", zone: "Covent Garden / Oxford St / Soho", cuisine: "Cookies recién horneadas", price: "£", res: false, maps: mq("Ben's Cookies, Covent Garden, London"), photos: ["img/food/benscookies-1.jpg", "img/food/benscookies-2.jpg"], notes: "Cookies grandes, gruesas y blanditas por dentro con trozos generosos de chocolate · Tienda clásica en The Market, Covent Garden" },
    { id: "r-flatiron", day: "d1", name: "Flat Iron", zone: "Covent Garden (17-18 Henrietta St) / Soho / London Bridge", cuisine: "Steakhouse · filete flat iron", price: "££", res: false, maps: mq("Flat Iron, 17-18 Henrietta Street, Covent Garden, London"), photos: ["img/food/flatiron-1.jpg", "img/food/flatiron-2.jpg", "img/food/flatiron-3.jpg"], notes: "Famosísimo por su filete flat iron de gran calidad a precio contenido (~£14), palomitas de cortesía, guarniciones top (espinacas a la crema, patatas en grasa de ternera, mac & cheese) y helado de caramelo salado gratis al salir con la ficha de mini-cuchilla · También en Soho (17 Beak St), Shoreditch (30 dic) y London Bridge (31 dic)" },

    // 28 dic · Monumental + Harrods (South Kensington)
    { id: "r-swissbutter", day: "d2", name: "Swiss Butter", zone: "South Kensington / Holborn", cuisine: "Steakhouse", price: "££", res: false, maps: mq("Swiss Butter, 128 Gloucester Road, London"), photos: ["img/food/swissbutter-1.jpg", "img/food/swissbutter-2.jpg", "img/food/swissbutter-3.jpg"], notes: "Carne con su salsa secreta de mantequilla · La sede de Gloucester Road pilla perfecta tras Harrods el 28 dic (o junto al NHM el 30 dic) · Suele haber cola, ir pronto" },

    // 29 dic · Notting Hill + Camden + Moco
    { id: "r-itsbagels", day: "d3", name: "It's Bagels", zone: "Notting Hill (120 Talbot Rd) / Soho", cuisine: "Bagels estilo Nueva York", price: "£", res: false, maps: mq("It's Bagels, 120 Talbot Road, Notting Hill, London"), photos: ["img/food/itsbagels-1.jpg", "img/food/itsbagels-2.jpg"], notes: "Famosa por su Salt Beef Bagel (ternera curada), The Grinder y bagels de colores recién hechos · Perfecto para desayunar en Notting Hill" },
    { id: "r-meathead", day: "d3", name: "Meat Head Mexican", zone: "Camden Market (West Yard)", cuisine: "Mexicana · tacos de birria", price: "£", res: false, maps: mq("Meat Head Mexican, Camden Lock Place, London"), photos: ["img/food/meathead-1.jpg", "img/food/meathead-2.jpg", "img/food/meathead-3.jpg"], notes: "Puesto en Camden Market (West Yard) · Birria tacos y nachos · Lun-vie 11:00-18:00, fin de semana hasta 19:00 · Perfecto para comer en Camden el 29 dic" },
    { id: "r-moozaks", day: "d3", name: "Moozak's", zone: "Camden Market (Hawley Wharf, 2ª planta)", cuisine: "French tacos y loaded fries", price: "£", res: false, maps: mq("Moozak's French Tacos, Hawley Wharf, Camden, London"), photos: ["img/food/moozaks-1.jpg", "img/food/moozaks-2.jpg"], notes: "French tacos enormes rellenos de carne o pollo, patatas fritas, queso y salsas + Birria Loaded Fries · Food court de Hawley Wharf" },
    { id: "r-crispypita", day: "d3", name: "Zala's Crispy Pita", zone: "Camden Market (39 Middle Yard)", cuisine: "Mediterránea · pitas crujientes", price: "£", res: false, maps: mq("Zala's Crispy Pita, Camden Lock Place, London"), photos: ["img/food/crispypita-1.jpg", "img/food/crispypita-2.jpg"], notes: "Pitas súper crujientes rellenas de ternera desmechada con queso o pollo za'atar + halloumi fries · Ojo: dom-mar cierra 18:00 (al mediodía el 29 dic está abierto)" },
    { id: "r-funkychips", day: "d3", name: "Funky Chips", zone: "Camden Stables Market (Unit 705-706)", cuisine: "Street food · patatas cargadas", price: "£", res: false, maps: mq("Funky Chips, Camden Stables Market, London"), photos: ["img/food/funkychips-1.jpg", "img/food/funkychips-2.jpg"], notes: "Patatas fritas británicas frescas hechas al momento y bañadas en salsa de queso fundido, cheddar, especias secretas y jalapeños" },
    { id: "r-macfactory", day: "d3", name: "The Mac Factory", zone: "Camden Lock Market (West Yard)", cuisine: "Comfort food · mac & cheese gourmet", price: "£", res: false, maps: mq("The Mac Factory, Camden Lock Place, London"), photos: ["img/food/macfactory-1.jpg", "img/food/macfactory-2.jpg"], notes: "Mac and cheese súper cremosos con toppings gourmet (trufa y setas, pesto, chorizo, carne) y crumble de parmesano · Lun-jue hasta 18:00" },
    { id: "r-khaao", day: "d3", name: "Khaao Karachi", zone: "Camden Market (Hawley Wharf, Level 2)", cuisine: "Pakistaní · cheesy naan melts", price: "£", res: false, maps: mq("Khaao Karachi, Hawley Wharf, Camden, London"), photos: ["img/food/khaao-1.jpg", "img/food/khaao-2.jpg"], notes: "Cheesy Naan Melts halal estilo Karachi: naan relleno de Chicken Malai, Lamb Seekh o Paneer Tikka Masala con queso cheddar fundido y chai" },

    // 30 dic · Wembley + Tussauds + NHM + City (Liverpool St / Spitalfields)
    { id: "r-junk", day: "d4", name: "Junk Smash Burgers", zone: "Spitalfields / Soho / Covent Garden", cuisine: "Smash burgers", price: "££", res: false, maps: mq("Junk Smash Burgers, Spitalfields, London"), photos: ["img/food/junk-1.jpg", "img/food/junk-2.jpg", "img/food/junk-3.jpg"], notes: "Cadena parisina de smash burgers; la sede de Spitalfields está a 5 min de The Garden at 120 / Liverpool St (cena del 30 dic) · Sin reserva, walk-in" },
    { id: "r-crunch", day: "d4", name: "Crunch", zone: "Spitalfields (16 Horner Sq) / Soho", cuisine: "Sándwiches de pollo frito crujiente", price: "££", res: false, maps: mq("Crunch, Old Spitalfields Market, London"), photos: ["img/food/crunch-1.jpg", "img/food/crunch-2.jpg"], notes: "Sándwiches de pollo frito súper crujiente en brioche tostado con salsas caseras (y versión navideña de temporada) · También tienen local en Soho" },
    { id: "r-bleecker", day: "d4", name: "Bleecker", zone: "Old Spitalfields Market / Soho / Victoria", cuisine: "Hamburguesas de ternera madurada", price: "££", res: false, maps: mq("Bleecker Burger, Old Spitalfields Market, London"), photos: ["img/food/bleecker-1.jpg", "img/food/bleecker-2.jpg"], notes: "Una de las mejores burgers independientes de Londres: carne madurada sin florituras, doble cheeseburger, bacon, angry fries y batidos" },
    { id: "r-burgerbeyond", day: "d4", name: "Burger & Beyond", zone: "Shoreditch (a 10 min de Liverpool St) / Soho / Borough", cuisine: "Hamburguesas gourmet maduradas", price: "££", res: false, maps: mq("Burger & Beyond, Shoreditch High Street, London"), photos: ["img/food/burgerbeyond-1.jpg", "img/food/burgerbeyond-2.jpg"], notes: "Ternera madurada, queso americano, cebolla caramelizada y sus famosas patatas con gravy de tuétano y queso · También en Borough Yards (31 dic)" },

    // 31 dic · City + miradores (Borough Market)
    { id: "r-blackpig", day: "d5", name: "The Black Pig", zone: "Borough Market (Winchester Walk)", cuisine: "Sándwiches gourmet de cerdo asado", price: "££", res: false, maps: mq("The Black Pig, Borough Market, London"), photos: ["img/food/blackpig-1.jpg", "img/food/blackpig-2.jpg"], notes: "Puesto icónico de Borough Market: ciabatta de cerdo asado a fuego lento con miel de trufa, parmesano 30 meses y coleslaw · Cola rápida que merece mucho la pena" },

    // Cualquier día (varias zonas / food truck)
    { id: "r-wingstop", day: "", name: "Wingstop", zone: "Varias zonas (Soho, Camden, Liverpool St…)", cuisine: "Alitas y pollo crujiente", price: "££", res: false, maps: mq("Wingstop London"), photos: ["img/food/wingstop-1.jpg", "img/food/wingstop-2.jpg"], notes: "Alitas, tenders, burgers de pollo y patatas sazonadas con salsas como Lemon Pepper, Mango Habanero o Garlic Parmesan · Locales por todo el centro" },
    { id: "r-nandos", day: "", name: "Nando's", zone: "Varias zonas (Soho, Covent Garden, Camden, Baker St…)", cuisine: "Pollo a la parrilla PERi-PERi", price: "££", res: false, maps: mq("Nando's London"), photos: ["img/food/nandos-1.jpg", "img/food/nandos-2.jpg"], notes: "Clásico de Reino Unido: pollo a la parrilla con salsa PERi-PERi (eliges nivel de picante), wraps, pitas y acompañamientos · Fácil encontrar uno cerca cualquier día" },
    { id: "r-krispy", day: "", name: "Krispy Kreme", zone: "Varias zonas", cuisine: "Donuts", price: "£", res: false, maps: mq("Krispy Kreme London"), photos: ["img/food/krispy-1.jpg", "img/food/krispy-2.jpg", "img/food/krispy-3.jpg"], notes: "Donuts · Tiendas repartidas por todo Londres; capricho rápido entre paradas cualquier día" },
    { id: "r-meatmehere", day: "", name: "Meat Me Here", zone: "Food truck · Hackbridge / eventos", cuisine: "Street food argentino · carne y chimichurri", price: "££", res: false, maps: mq("Meat Me Here London, Hackbridge"), photos: ["img/food/meatmehere-1.jpg", "img/food/meatmehere-2.jpg"], notes: "Food truck argentino (sirloin steak con chimichurri, Philly cheesesteak y burgers) · Está en Hackbridge (sur de Londres, lun/vie/sáb 17:00-21:00): comprobar ubicación en meatmehereldn.com" }
  ],
  tickets: [
    { id: "tk-nhm", title: "Natural History Museum · Admission", type: "visita", date: "2026-12-30", code: "8311333", link: "tickets/nhm-admission-2026-12-30.pdf", notes: "15:45 · Adult - Free x 2 · Ref 1001401807012053389 · South Kensington" },
    { id: "tk-bm", title: "British Museum · Admission", type: "visita", date: "2026-12-31", code: "12242854", link: "tickets/british-museum-2026-12-31.pdf", notes: "12:40 · Admission Standard x2 · Gratis (£0) · Tickets 120545212 y 120545213 · Llegar a la hora de entrada" },
    { id: "tk-moco", title: "Moco Museum · Groupon", type: "visita", date: "2026-12-29", link: "https://www.groupon.co.uk/mygroupons", notes: "Reserva en la app de Groupon · Mis compras → My Groupons · Visita 15:15 en Marble Arch" }
  ],
  notes: [
    { g: "", text: "Estación más cercana al apartamento: Canonbury (Overground) y Highbury & Islington (Victoria line + Overground), a unos 10-12 min andando." }
  ],
  checklist: [
    { g: "Documentos", text: "Pasaporte / DNI", done: false },
    { g: "Documentos", text: "Tarjetas y algo de efectivo (£)", done: false },
    { g: "Documentos", text: "Reservas (vuelos, apartamento, entradas)", done: false },
    { g: "Documentos", text: "Tarjeta sanitaria / seguro de viaje", done: false },
    { g: "Tecnología", text: "Adaptador de enchufe UK (tipo G)", done: false },
    { g: "Tecnología", text: "Cargador + cable", done: false },
    { g: "Tecnología", text: "Batería externa", done: false },
    { g: "Ropa", text: "Paraguas / chubasquero", done: false },
    { g: "Ropa", text: "Calzado cómodo para caminar", done: false },
    { g: "Ropa", text: "Capas: jersey + chaqueta", done: false },
    { g: "Varios", text: "Botella de agua reutilizable", done: false },
    { g: "Varios", text: "Bolsa/mochila de día", done: false }
  ]
};

const TRIPS_KEY = "viajes-registry-v1";
const LONDON_ID = "london-2026";

function loadRegistry() {
  try {
    const raw = JSON.parse(localStorage.getItem(TRIPS_KEY) || "null");
    if (Array.isArray(raw) && raw.some(x => x.id === LONDON_ID)) return raw;
  } catch (_) {}
  return [{ id: LONDON_ID, builtin: true }];
}
function saveRegistry() {
  try { localStorage.setItem(TRIPS_KEY, JSON.stringify(tripsRegistry)); } catch (_) {}
}
let tripsRegistry = loadRegistry();
let activeTripId = LONDON_ID;
const isLondonTrip = () => activeTripId === LONDON_ID;

function storageKeyFor(id) { return id === LONDON_ID ? STORE_KEY : "viaje-data-" + id; }

function loadTripData(id) {
  if (id === LONDON_ID) return load();
  try {
    const raw = localStorage.getItem(storageKeyFor(id));
    if (raw) {
      const p = JSON.parse(raw);
      return Object.assign({ trip: { city: "Nuevo viaje", start: "", end: "", aptName: "", aptUrl: "", emoji: "✈️" }, days: [], restaurants: [], tickets: [], notes: [], checklist: [] }, p);
    }
  } catch (_) {}
  return { trip: { city: "Nuevo viaje", start: "", end: "", aptName: "", aptUrl: "", emoji: "✈️" }, days: [], restaurants: [], tickets: [], notes: [], checklist: [] };
}

function selectTrip(id) {
  activeTripId = id;
  state = loadTripData(id);
  ["checklist", "notes", "days", "restaurants", "tickets"].forEach(k =>
    (state[k] || []).forEach(item => { if (!item.id) item.id = uid(); }));
  selectedDay = null;
  transportSub = null;
  foodDayFilter = "all";
  foodQuery = "";
  currentTab = "home";
  render();
  if (isLondonTrip()) { fetchWeather(); fetchFx(); }
}

function makeStarterTrip({ city, emoji, start, end }) {
  const days = [];
  if (start && end) {
    const s = new Date(start + "T00:00:00"), e = new Date(end + "T00:00:00");
    let i = 1;
    for (let d = new Date(s); d <= e && i <= 30; d.setDate(d.getDate() + 1), i++) {
      days.push({ id: uid(), label: d.toLocaleDateString("es-ES", { day: "numeric", month: "short" }) + " · Día " + i, items: [] });
    }
  } else {
    days.push({ id: uid(), label: "Día 1", items: [] });
  }
  return {
    trip: { city: city.trim() || "Nuevo viaje", emoji: (emoji || "✈️").trim(), start: start || "", end: end || "", aptName: "", aptUrl: "" },
    days,
    restaurants: [],
    tickets: [],
    notes: [],
    checklist: [
      { id: uid(), g: "Documentos", text: "Pasaporte / DNI", done: false },
      { id: uid(), g: "Documentos", text: "Tarjetas y reservas", done: false },
      { id: uid(), g: "Tecnología", text: "Cargador + batería externa", done: false },
      { id: uid(), g: "Ropa", text: "Calzado cómodo", done: false }
    ]
  };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const merged = Object.assign(JSON.parse(JSON.stringify(DEFAULT_DATA)), parsed);
      merged.trip = Object.assign(JSON.parse(JSON.stringify(DEFAULT_DATA.trip)), parsed.trip || {});
      if (!merged.days.length && DEFAULT_DATA.days.length) merged.days = JSON.parse(JSON.stringify(DEFAULT_DATA.days));
      // Una parada que cambia de día en los datos por defecto se quita del día antiguo
      const home = {};
      DEFAULT_DATA.days.forEach(dd => dd.items.forEach(di => { home[di.id] = dd.id; }));
      merged.days.forEach(sd => {
        sd.items = sd.items.filter(it => !home[it.id] || home[it.id] === sd.id);
      });
      DEFAULT_DATA.days.forEach(dd => {
        const sd = merged.days.find(x => x.id === dd.id);
        if (!sd) return;
        if (dd.label) sd.label = dd.label;
        dd.items.forEach(di => {
          const si = sd.items.find(x => x.id === di.id);
          if (!si) {
            sd.items.push(JSON.parse(JSON.stringify(di)));
            return;
          }
          if (di.info) si.info = di.info;
          if ((dd.id === "d5" || dd.id === "d4") && di.time && si.time !== di.time) si.time = di.time;
          if ((dd.id === "d5" || dd.id === "d4") && di.notes) si.notes = di.notes;
          if ((dd.id === "d5" || dd.id === "d4") && di.title && si.title !== di.title) si.title = di.title;
          if ((dd.id === "d5" || dd.id === "d4") && di.maps && si.maps !== di.maps) si.maps = di.maps;
          if (!si.maps && di.maps) si.maps = di.maps;
          // Al cambiar de versión los horarios y notas del plan por defecto manda el código
          if (parsed.schema !== DEFAULT_DATA.schema) {
            ["time", "title", "place", "notes", "maps"].forEach(k => {
              if (di[k] === undefined) delete si[k]; else si[k] = di[k];
            });
          }
        });
        sd.items.sort((a, b) => (a.time || "99").localeCompare(b.time || "99"));
      });
      ["tickets", "restaurants"].forEach(k => {
        merged[k] = merged[k] || [];
        DEFAULT_DATA[k].forEach(d => {
          const ex = merged[k].find(x => x.id === d.id);
          if (!ex) merged[k].push(JSON.parse(JSON.stringify(d)));
          else if (k === "restaurants") {
            if (ex.day === undefined && d.day !== undefined) ex.day = d.day;
            if (parsed.schema !== DEFAULT_DATA.schema && d.day !== undefined) { ex.day = d.day; if (d.notes) ex.notes = d.notes; }
            if (!ex.photos && d.photos) ex.photos = [...d.photos];
          }
        });
      });
      merged.schema = DEFAULT_DATA.schema;
      return merged;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}
function save() { localStorage.setItem(storageKeyFor(activeTripId), JSON.stringify(state)); }
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = iso => iso ? new Date(iso + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" }) : "";
const FLIGHT_DEPARTURE = new Date("2026-12-27T10:05:00+01:00");
const FLIGHTS = {
  ida: {
    cls: "wizz",
    airline: "Wizz Air",
    code: "W9 5738",
    icao: "WUK5738",
    dateShort: "27 dic",
    from: "VLC", fromCity: "Valencia", fromTime: "10:05", fromTz: "CET · España",
    to: "LGW", toCity: "Gatwick", toTime: "11:40", toTz: "GMT · Londres",
    dur: "2h 35m", dist: "1.303 km",
    terminal: "South (S)", aircraft: "A321neo", arriveAirport: "08:00",
    depDate: new Date("2026-12-27T10:05:00+01:00"),
    arrDate: new Date("2026-12-27T11:40:00+00:00"),
    bagTitle: "Cabina + mochila",
    bagSub: "Maleta cabina 55×40×23 cm (máx. 10 kg) + bolso bajo asiento 40×30×20 cm.",
    checkinTitle: "Online obligatorio",
    checkinSub: "Gratis 24 h antes (o 30 días con asiento). En aeropuerto es de pago.",
    tips: [
      "Estar en Valencia (VLC) ~2 h antes (08:00).",
      "Llegas a Gatwick Terminal South — la estación de tren está dentro de la misma terminal.",
      "Sin comida ni bebida incluida a bordo (se compra en el avión).",
      "En Londres es 1 hora menos que en España."
    ],
    radarUrl: "https://www.flightradar24.com/data/flights/w95738",
    airlineUrl: "https://wizzair.com",
    routeNav: "in",
    routeLabel: "Ruta Gatwick → apartamento"
  },
  vuelta: {
    cls: "easyjet",
    airline: "easyJet",
    code: "U2 8013",
    icao: "EZY8013",
    dateShort: "1 ene",
    from: "LGW", fromCity: "Gatwick", fromTime: "17:20", fromTz: "GMT · Londres",
    to: "VLC", toCity: "Valencia", toTime: "20:40", toTz: "CET · España",
    dur: "2h 20m", dist: "1.297 km",
    terminal: "North (N)", aircraft: "A319/320", arriveAirport: "15:20",
    depDate: new Date("2027-01-01T17:20:00+00:00"),
    arrDate: new Date("2027-01-01T20:40:00+01:00"),
    bagTitle: "Cabina + bolso",
    bagSub: "Maleta cabina 56×45×25 cm (máx. 15 kg) + bolso bajo asiento 45×36×20 cm.",
    checkinTitle: "Desde 30 días antes",
    checkinSub: "Hazlo en la app de easyJet y guarda la tarjeta en Apple Wallet.",
    tips: [
      "Salir del apartamento sobre las 13:45–14:00 para estar en Gatwick a las 15:20.",
      "Ojo: el tren llega a Terminal South y easyJet sale de Terminal North — hay shuttle gratuito de 2 min.",
      "Aterrizas en Valencia Terminal 1 (+1 h respecto a Londres).",
      "Sin facturar maleta, ve directo al control de seguridad con la tarjeta en el móvil."
    ],
    radarUrl: "https://www.flightradar24.com/data/flights/u28013",
    airlineUrl: "https://www.easyjet.com",
    routeNav: "out",
    routeLabel: "Ruta apartamento → Gatwick"
  }
};
function flightStatusText(f) {
  const now = new Date();
  if (now < f.depDate) return "En " + countdownText(f.depDate);
  if (now <= f.arrDate) return "En vuelo";
  return "Aterrizado";
}
function countdownText(target) {
  let ms = target - new Date();
  if (ms < 0) ms = 0;
  const d = Math.floor(ms / 86400000);
  const h = Math.floor(ms / 3600000) % 24;
  const m = Math.floor(ms / 60000) % 60;
  const s = Math.floor(ms / 1000) % 60;
  const pad = n => String(n).padStart(2, "0");
  return `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
}
setInterval(() => {
  const el = document.getElementById("countdown");
  if (el) el.textContent = countdownText(FLIGHT_DEPARTURE);
  const fel = document.getElementById("flight-countdown");
  if (fel) fel.textContent = flightStatusText(FLIGHTS[flightDir]);
}, 1000);
const mapsIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 20l-6-3V4l6 3 6-3 6 3v13l-6-3-6 3z"/><path d="M9 7v13M15 4v13"/></svg>`;
const gearIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const chatIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>`;
const skyline = `<svg class="hero-art" viewBox="0 0 360 110" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 110V54h16v56M20 54V40h20v14M26 40l4-14 4 14"/><circle cx="88" cy="78" r="28"/><path d="M88 50v56M60 78h56M88 78 74 110M88 78l14 32"/><path d="M142 110 152 34l10 76z"/><path d="M192 110V70h16v40M216 110V70h16v40M192 88h40M200 70q12-20 24 0"/><path d="M252 110V88h18v22M278 110V76h14v34M298 110V94h16v16"/><path d="M0 110h360"/></svg>`;

["checklist", "notes", "days", "restaurants", "tickets"].forEach(k =>
  state[k].forEach(item => { if (!item.id) item.id = uid(); }));

/* ---------- Navegación ---------- */
const TABS = [
  { id: "home", label: "Inicio", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>` },
  { id: "itinerary", label: "Itinerario", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>` },
  { id: "food", label: "Comer", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v7a2 2 0 0 0 4 0V3"/><path d="M9 3v18"/><path d="M17 3c-1.5 2-2 4-2 6 0 2 1 3 2 3v9"/></svg>` },
  { id: "transport", label: "Transporte", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 10h16M8 14h.01M16 14h.01"/><path d="M7 17l-2 4M17 17l2 4"/></svg>` },
  { id: "tickets", label: "Tickets", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z"/><path d="M13 5v2M13 11v2M13 17v2"/></svg>` },
  { id: "checklist", label: "Checklist", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h12M9 12h12M9 18h12"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/></svg>` }
];

let currentTab = "trips";
let selectedDay = null;
let transportSub = null;
let flightDir = "ida";
let foodDayFilter = "all";
let foodQuery = "";
let phraseCat = "all";
let phraseQuery = "";
let phraseMode = "phrases";
let trDir = "es|en";
let trInput = "";
let trOutput = "";
let trBusy = false;
let trErr = "";
const routeDone = new Set();

const FX_KEY = "londres-fx-v1";
let fxState = { rate: 1.1941, date: "2026-12-21", updated: 0 };
let fxGbp = "10";
try {
  const cfx = JSON.parse(localStorage.getItem(FX_KEY) || "null");
  if (cfx && cfx.rate) fxState = { ...fxState, ...cfx };
} catch (_) {}

async function fetchFx(force = false) {
  if (!force && fxState.updated && Date.now() - fxState.updated < 6 * 3600 * 1000) return;
  try {
    const r = await fetch("https://api.frankfurter.dev/v1/latest?base=GBP&symbols=EUR");
    if (!r.ok) return;
    const j = await r.json();
    if (j && j.rates && j.rates.EUR) {
      fxState = { rate: j.rates.EUR, date: j.date || "", updated: Date.now() };
      try { localStorage.setItem(FX_KEY, JSON.stringify(fxState)); } catch (_) {}
      if (currentTab === "home") render();
    }
  } catch (_) {}
}

function fmtMoney(n) {
  if (!isFinite(n)) return "";
  return n.toFixed(2).replace(".", ",");
}

function fxCardHtml() {
  const val = parseFloat(String(fxGbp).replace(",", "."));
  const eur = isFinite(val) ? fmtMoney(val * fxState.rate) : "";
  const rateLbl = `1 £ = ${fxState.rate.toFixed(2).replace(".", ",")} €`;
  return `
    <div class="wx-head">
      <div class="section-title" style="margin:0">Conversor £ ↔ €</div>
      <span class="fx-rate">${rateLbl}</span>
    </div>
    <div class="fx-card">
      <div class="fx-row">
        <label class="fx-field">
          <span class="fx-lbl">🇬🇧 Libras (£)</span>
          <input id="fx-gbp" class="fx-inp" type="text" inputmode="decimal" placeholder="0" value="${esc(fxGbp)}">
        </label>
        <span class="fx-eq">⇄</span>
        <label class="fx-field">
          <span class="fx-lbl">🇪🇺 Euros (€)</span>
          <input id="fx-eur" class="fx-inp" type="text" inputmode="decimal" placeholder="0" value="${esc(eur)}">
        </label>
      </div>
      <div class="fx-quick">
        ${[5, 10, 15, 20, 30, 50].map(n => `<button class="fx-chip" type="button" data-fx-q="${n}">£${n}</button>`).join("")}
      </div>
    </div>`;
}

const WEATHER_KEY = "londres-weather-v3";
const LONDON_SUN = {
  "2026-12-27": { sr: "08:05", ss: "15:57" },
  "2026-12-28": { sr: "08:06", ss: "15:58" },
  "2026-12-29": { sr: "08:06", ss: "15:58" },
  "2026-12-30": { sr: "08:06", ss: "15:59" },
  "2026-12-31": { sr: "08:06", ss: "16:00" },
  "2027-01-01": { sr: "08:06", ss: "16:01" }
};
let weatherState = { now: null, days: {}, updated: 0, loading: false, err: "" };
try {
  const cached = JSON.parse(localStorage.getItem(WEATHER_KEY) || "null");
  if (cached && cached.days) weatherState = { ...weatherState, ...cached };
} catch (_) {}

function wmoInfo(code, isDay = 1) {
  if (code === 0) return { ico: isDay ? "☀️" : "🌙", txt: "Despejado" };
  if (code === 1 || code === 2) return { ico: isDay ? "⛅" : "☁️", txt: "Poco nuboso" };
  if (code === 3) return { ico: "☁️", txt: "Nublado" };
  if (code === 45 || code === 48) return { ico: "🌫️", txt: "Niebla" };
  if (code >= 51 && code <= 57) return { ico: "🌦️", txt: "Llovizna" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { ico: "🌧️", txt: "Lluvia" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { ico: "❄️", txt: "Nieve" };
  if (code >= 95) return { ico: "⛈️", txt: "Tormenta" };
  return { ico: "🌤️", txt: "Variable" };
}

function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

async function fetchWeather(force = false) {
  if (weatherState.loading) return;
  if (!force && weatherState.updated && Date.now() - weatherState.updated < 5 * 60 * 1000 && weatherState.now && Object.keys(weatherState.days).length) return;
  const start = state.trip.start || "2026-12-27";
  const end = state.trip.end || "2027-01-01";
  weatherState.loading = true; weatherState.err = "";
  if (currentTab === "home" || currentTab === "itinerary") render();
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,cloud_cover,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=Europe%2FLondon&start_date=${start}&end_date=${end}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const c = data.current || null;
    const now = c ? {
      temp: Math.round(c.temperature_2m),
      feels: Math.round(c.apparent_temperature),
      hum: Math.round(c.relative_humidity_2m),
      wind: Math.round(c.wind_speed_10m),
      precip: Number(c.precipitation || 0),
      clouds: Math.round(c.cloud_cover || 0),
      code: c.weather_code,
      isDay: c.is_day,
      time: c.time ? c.time.slice(11, 16) : ""
    } : weatherState.now;
    const dl = data.daily || {};
    const days = {};
    (dl.time || []).forEach((t, i) => {
      days[t] = {
        code: dl.weather_code[i],
        max: Math.round(dl.temperature_2m_max[i]),
        min: Math.round(dl.temperature_2m_min[i]),
        rain: dl.precipitation_probability_max ? dl.precipitation_probability_max[i] : null,
        sr: dl.sunrise && dl.sunrise[i] ? dl.sunrise[i].slice(11, 16) : null,
        ss: dl.sunset && dl.sunset[i] ? dl.sunset[i].slice(11, 16) : null
      };
    });
    weatherState = { now, days, updated: Date.now(), loading: false, err: "" };
    try { localStorage.setItem(WEATHER_KEY, JSON.stringify({ now, days, updated: weatherState.updated })); } catch (_) {}
  } catch (_) {
    weatherState.loading = false;
    if (!Object.keys(weatherState.days).length) weatherState.err = "Sin conexión para cargar el tiempo";
  }
  if (currentTab === "home" || currentTab === "itinerary") render();
}

function weatherStripHtml() {
  const n = weatherState.now;
  const nowInfo = n ? wmoInfo(n.code, n.isDay) : null;
  const items = state.days.map((d, i) => {
    const dt = dayDate(i);
    if (!dt) return null;
    const key = isoDate(dt);
    const w = weatherState.days[key];
    return { dayId: d.id, dow: DOW[dt.getDay()], num: dt.getDate(), w };
  }).filter(Boolean);
  const hasData = items.some(x => x.w);
  return `
    <div class="wx-head">
      <div class="section-title" style="margin:0">Ahora en Londres</div>
      <button class="wx-ref" type="button" data-wx-refresh aria-label="Actualizar tiempo">${weatherState.loading ? "Actualizando…" : "↻ Actualizar"}</button>
    </div>
    <div class="wx-now-card">
      ${n ? `
        <div class="wx-now-top">
          <div class="wx-now-main">
            <span class="wx-now-temp">${n.temp}°</span>
            <div class="wx-now-cond">
              <b>${nowInfo.txt}</b>
              <span><i class="wx-live-dot"></i>En directo · ${esc(n.time)} GMT</span>
            </div>
          </div>
          <span class="wx-now-ico">${nowInfo.ico}</span>
        </div>
        <div class="wx-now-grid">
          <div class="wx-stat"><span>Sensación</span><b>${n.feels}°</b></div>
          <div class="wx-stat"><span>Humedad</span><b>${n.hum}%</b></div>
          <div class="wx-stat"><span>Viento</span><b>${n.wind} km/h</b></div>
          <div class="wx-stat"><span>Lluvia</span><b>${n.precip.toFixed(1)} mm</b></div>
        </div>
        <div class="wx-now-foot">Nubosidad ${n.clouds}% · Hora local de Londres</div>
      ` : `<div class="wx-empty">${weatherState.loading ? "Consultando el tiempo actual en Londres…" : esc(weatherState.err || "Tiempo actual no disponible")}</div>`}
    </div>

    <div class="section-title" style="margin-top:16px">Previsión del viaje</div>
    <div class="wx-card">
      ${hasData ? `<div class="wx-strip">${items.map(x => {
        const info = x.w ? wmoInfo(x.w.code) : { ico: "·", txt: "" };
        return `<button class="wx-day" type="button" data-goto-day="${x.dayId}">
          <span class="wx-dow">${x.dow} ${x.num}</span>
          <span class="wx-ico">${info.ico}</span>
          <span class="wx-temp"><b>${x.w ? x.w.max + "°" : "—"}</b><small>${x.w ? x.w.min + "°" : ""}</small></span>
          ${x.w && x.w.rain != null ? `<span class="wx-rain">💧${x.w.rain}%</span>` : ""}
        </button>`;
      }).join("")}</div>` : `<div class="wx-empty">${weatherState.loading ? "Cargando previsión de Londres…" : esc(weatherState.err || "Previsión no disponible")}</div>`}
    </div>`;
}

const PHRASE_CATS = [
  { id: "rest", label: "🍽️ Restaurante" },
  { id: "cafe", label: "☕ Café y Pub" },
  { id: "tube", label: "🚇 Metro y tren" },
  { id: "airport", label: "✈️ Aeropuerto" },
  { id: "shop", label: "🛍️ Tiendas" },
  { id: "sight", label: "🏛️ Museos y calle" },
  { id: "help", label: "🆘 Emergencias" }
];

const PHRASES = [
  // Restaurante
  { cat: "rest", en: "Hi, a table for two, please.", es: "Hola, una mesa para dos, por favor.", pron: "jai, a téibol for tu, plis" },
  { cat: "rest", en: "We don't have a reservation. How long is the wait?", es: "No tenemos reserva. ¿Cuánto tiempo de espera hay?", pron: "ui dont jav a reser-véishon. jau long is de uéit?" },
  { cat: "rest", en: "Could we see the menu, please?", es: "¿Podríamos ver la carta, por favor?", pron: "kud ui si de méniu, plis?" },
  { cat: "rest", en: "Could I have this one, please?", es: "¿Me pones este, por favor? (señalando la carta)", pron: "kud ai jav dis uan, plis?" },
  { cat: "rest", en: "Could we have some tap water, please?", es: "¿Nos pones agua del grifo, por favor? (en UK es gratis)", pron: "kud ui jav sam tap uóter, plis?" },
  { cat: "rest", en: "Is this dish very spicy?", es: "¿Este plato pica mucho?", pron: "is dis dish véri spáisi?" },
  { cat: "rest", en: "No onions / no cheese, please.", es: "Sin cebolla / sin queso, por favor.", pron: "nou ánions / nou chis, plis" },
  { cat: "rest", en: "Could we have the bill, please?", es: "¿Nos traes la cuenta, por favor?", pron: "kud ui jav de bil, plis?" },
  { cat: "rest", en: "Can we pay separately / split the bill?", es: "¿Podemos pagar por separado / dividir la cuenta?", pron: "kan ui pei séparetli / split de bil?" },
  { cat: "rest", en: "Could I get a box to take this away?", es: "¿Me das una caja para llevármelo?", pron: "kud ai guet a boks tu teik dis auéi?" },

  // Café y Pub
  { cat: "cafe", en: "Can I get a latte to take away, please?", es: "¿Me pones un café con leche para llevar?", pron: "kan ai guet a láte tu teik auéi, plis?" },
  { cat: "cafe", en: "To have here, please.", es: "Para tomar aquí, por favor.", pron: "tu jav jíer, plis" },
  { cat: "cafe", en: "With oat milk, please.", es: "Con leche de avena, por favor.", pron: "uid óut milk, plis" },
  { cat: "cafe", en: "Two pints of lager, please.", es: "Dos pintas de cerveza rubia, por favor (en pubs se pide en barra).", pron: "tu paints of láguer, plis" },
  { cat: "cafe", en: "Where are the toilets, please?", es: "¿Dónde están los baños, por favor?", pron: "uér ar de tóilets, plis?" },
  { cat: "cafe", en: "Do you have Wi-Fi?", es: "¿Tenéis Wi-Fi?", pron: "du yu jav uái-fai?" },

  // Metro y tren
  { cat: "tube", en: "Excuse me, which platform for Victoria?", es: "Perdona, ¿qué andén es para Victoria?", pron: "ekskius mi, uích plátform for Viktória?" },
  { cat: "tube", en: "Does this train stop at Highbury & Islington?", es: "¿Este tren para en Highbury & Islington?", pron: "das dis tréin stop at Jáiburi and Íslington?" },
  { cat: "tube", en: "Excuse me, I'm getting off here.", es: "Perdona, me bajo aquí.", pron: "ekskius mi, aim guéting of jíer" },
  { cat: "tube", en: "My contactless card didn't tap properly.", es: "Mi tarjeta contactless no ha pasado bien.", pron: "mai kóntaktles kard dídent tap próperli" },
  { cat: "tube", en: "Is this the right train for Gatwick Airport?", es: "¿Es este el tren correcto para el aeropuerto de Gatwick?", pron: "is dis de rait tréin for Gátuik Érport?" },
  { cat: "tube", en: "Which way is the exit?", es: "¿Por dónde es la salida?", pron: "uích uéi is de éksit?" },

  // Aeropuerto
  { cat: "airport", en: "We're here on holiday for five days.", es: "Venimos de vacaciones cinco días (control de pasaportes).", pron: "uír jíer on jólidei for faiv deis" },
  { cat: "airport", en: "We only have cabin bags, no checked luggage.", es: "Solo llevamos maleta de cabina, nada facturado.", pron: "ui óunli jav kábin bags, nou chekt láguich" },
  { cat: "airport", en: "Where is the shuttle to the North Terminal?", es: "¿Dónde está el tren lanzadera a la Terminal Norte?", pron: "uér is de shátel tu de Norz Términal?" },
  { cat: "airport", en: "Which gate is the flight to Valencia?", es: "¿Qué puerta es el vuelo a Valencia?", pron: "uích guéit is de flait tu Valénsia?" },
  { cat: "airport", en: "Here is my boarding pass.", es: "Aquí tienes mi tarjeta de embarque.", pron: "jíer is mai bórding pas" },

  // Tiendas
  { cat: "shop", en: "I'm just looking, thank you.", es: "Solo estoy mirando, gracias.", pron: "aim yast lúking, zank yu" },
  { cat: "shop", en: "Do you have this in a medium / large?", es: "¿Tienes esto en talla M / L?", pron: "du yu jav dis in a mídium / larch?" },
  { cat: "shop", en: "Can I try this on?", es: "¿Me puedo probar esto?", pron: "kan ai trai dis on?" },
  { cat: "shop", en: "How much is this?", es: "¿Cuánto cuesta esto?", pron: "jau mach is dis?" },
  { cat: "shop", en: "Can I pay by card / Apple Pay?", es: "¿Puedo pagar con tarjeta / Apple Pay?", pron: "kan ai pei bai kard / Ápel Pei?" },
  { cat: "shop", en: "Could I have a bag and the receipt, please?", es: "¿Me das una bolsa y el ticket, por favor?", pron: "kud ai jav a bag and de risít, plis?" },

  // Museos y calle
  { cat: "sight", en: "Hi, we have booked tickets for 12:40.", es: "Hola, tenemos entradas reservadas para las 12:40.", pron: "jai, ui jav bukt tíkets for tuelv fórti" },
  { cat: "sight", en: "Where is the entrance for ticket holders?", es: "¿Dónde es la entrada para los que ya tienen ticket?", pron: "uér is de éntrans for tíket jólders?" },
  { cat: "sight", en: "Excuse me, could you take a photo of us, please?", es: "Perdona, ¿nos podrías hacer una foto, por favor?", pron: "ekskius mi, kud yu teik a fóuto of as, plis?" },
  { cat: "sight", en: "Is this the queue for the museum?", es: "¿Es esta la cola para el museo?", pron: "is dis de kiú for de miusíum?" },
  { cat: "sight", en: "Cheers, thank you so much!", es: "¡Gracias, muchas gracias! (súper británico)", pron: "chíers, zank yu sou mach" },

  // Emergencias
  { cat: "help", en: "Sorry, could you speak a bit slower, please?", es: "Perdona, ¿podrías hablar un poco más despacio?", pron: "sóri, kud yu spik a bit slóuer, plis?" },
  { cat: "help", en: "Excuse me, I'm lost. Where is the nearest Tube station?", es: "Perdona, estoy perdido. ¿Dónde está la estación de metro más cercana?", pron: "ekskius mi, aim lost. uér is de níerest tiub stéishon?" },
  { cat: "help", en: "I need something for a headache / cold.", es: "Necesito algo para el dolor de cabeza / resfriado (farmacia).", pron: "ai nid sámzing for a jédeik / kould" },
  { cat: "help", en: "I've lost my phone / wallet. Can you help me?", es: "He perdido mi móvil / cartera. ¿Puedes ayudarme?", pron: "aiv lost mai fóun / uólet. kan yu jelp mi?" }
];

function render() {
  const isWelcome = currentTab === "trips";
  document.body.classList.toggle("is-welcome", isWelcome);

  const nav = document.getElementById("tabbar");
  nav.innerHTML = TABS.map(t =>
    `<button class="tab ${t.id === currentTab ? "active" : ""}" data-tab="${t.id}">${t.icon}<span>${t.label}</span></button>`
  ).join("");
  nav.querySelectorAll(".tab").forEach(b => b.onclick = () => { currentTab = b.dataset.tab; render(); });

  const tripsBtn = document.getElementById("trips-btn");
  if (tripsBtn) tripsBtn.onclick = () => { currentTab = "trips"; render(); };

  const view = document.getElementById("content");
  document.getElementById("view-title").textContent =
    { trips: "Mis viajes", home: state.trip.city || "Viaje", itinerary: "Itinerario", food: "Comer", transport: "Transporte", tickets: "Tickets", checklist: "Checklist", phrases: "Inglés", guide: "Guía UK", apartment: "Apartamento" }[currentTab];
  view.innerHTML = { trips: viewTrips, home: viewHome, itinerary: viewItinerary, food: viewFood, transport: viewTransport, tickets: viewTickets, checklist: viewChecklist, phrases: viewPhrases, guide: viewGuide, apartment: viewApartment }[currentTab]();
  bindView(view);
  view.scrollTop = 0;
}

function viewTrips() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const cards = tripsRegistry.map(entry => {
    const data = loadTripData(entry.id);
    const t = data.trip || {};
    const flag = entry.id === LONDON_ID ? "🇬🇧" : (t.emoji || "✈️");
    let badge = "Sin fechas", badgeCls = "";
    let dateStr = "Añade fechas en Ajustes";
    if (t.start) {
      const s = new Date(t.start + "T00:00:00");
      const e = t.end ? new Date(t.end + "T00:00:00") : s;
      const total = Math.round((e - s) / 86400000) + 1;
      const diff = Math.round((s - today) / 86400000);
      dateStr = `${fmtDate(t.start)}${t.end ? " → " + fmtDate(t.end) : ""} · ${total} ${total === 1 ? "día" : "días"}`;
      if (diff > 0) { badge = `En ${diff} ${diff === 1 ? "día" : "días"}`; badgeCls = "soon"; }
      else if (today <= e) { badge = "En curso"; badgeCls = "now"; }
      else { badge = "Terminado"; badgeCls = "past"; }
    }
    const stops = (data.days || []).reduce((n, d) => n + (d.items || []).length, 0);
    const rests = (data.restaurants || []).length;
    const meta = [
      (data.days || []).length + ((data.days || []).length === 1 ? " día" : " días"),
      stops ? stops + " paradas" : "",
      rests ? rests + " sitios" : ""
    ].filter(Boolean).join(" · ");

    return `
      <div class="wt-card" data-open-trip="${entry.id}" role="button" tabindex="0">
        <div class="wt-ico">${esc(flag)}</div>
        <div class="wt-body">
          <div class="wt-top">
            <span class="wt-city">${esc(t.city || "Sin título")}</span>
            <span class="wt-badge ${badgeCls}">${esc(badge)}</span>
          </div>
          <div class="wt-dates">${esc(dateStr)}</div>
          <div class="wt-meta">${esc(meta)}</div>
        </div>
        ${!entry.builtin ? `<button class="wt-del" type="button" data-del-trip="${entry.id}" aria-label="Eliminar viaje">✕</button>` : `<span class="chev">›</span>`}
      </div>`;
  }).join("");

  const nTrips = tripsRegistry.length;
  return `
    <div class="wt-wrap">
      <section class="wt-banner">
        <svg class="wt-art" viewBox="0 0 360 170" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
          <circle cx="310" cy="24" r="100" fill="url(#wtGlow)"/>
          <path d="M174 88 Q 240 50, 314 56" stroke="rgba(186,230,253,.45)" stroke-width="1.35" stroke-dasharray="3.5 5.5" stroke-linecap="round"/>
          <circle cx="174" cy="88" r="2.6" fill="#7DD3FC" opacity=".9"/>
          <circle cx="174" cy="88" r="6.5" fill="#7DD3FC" opacity=".2"/>
          <circle cx="314" cy="56" r="3.2" fill="#E0F2FE"/>
          <circle cx="314" cy="56" r="8.5" fill="#38BDF8" opacity=".24"/>
          <g transform="translate(245 43) rotate(44) scale(.86)">
            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" stroke="#E0F2FE" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="rgba(224,242,254,.14)"/>
          </g>
          <!-- Siluetas minimalistas de monumentos del mundo -->
          <g fill="rgba(186,230,253,.13)" transform="translate(0 -40)">
            <!-- Pirámides de Giza -->
            <path d="M6 210 L26 184 L46 210 Z M34 210 L48 192 L62 210 Z"/>
            <!-- Coliseo (Roma) -->
            <path d="M68 210 V192 H102 V198 H108 V210 Z M73 204 H77 V198 H73 Z M81 204 H85 V198 H81 Z M89 204 H93 V198 H89 Z M97 204 H101 V200 H97 Z"/>
            <!-- Torre Eiffel (París) -->
            <path d="M128 210 L135 186 L137 167 L138.5 162 L140 167 L142 186 L149 210 H143.5 L140.5 200 H136.5 L133.5 210 Z M133 194 H144 V196.5 H133 Z M135 185 H142 V187 H135 Z"/>
            <!-- Big Ben (Londres) -->
            <path d="M167 210 V180 H177 V210 Z M166 180 L172 164 L178 180 Z M172 164 V159"/>
            <circle cx="172" cy="186" r="2.3" fill="#0F1C36"/>
            <!-- Taj Mahal (India) -->
            <path d="M196 210 V197 H232 V210 Z M199 197 V185 H201.5 V197 Z M226.5 197 V185 H229 V197 Z M206 197 C206 187 214 182 214 177 C214 182 222 187 222 197 Z"/>
            <!-- Arco Torii (Japón) -->
            <path d="M249 210 V188 H252.5 V210 Z M268.5 210 V188 H272 V210 Z M245 185 Q260.5 188 276 185 L275 188.5 Q260.5 191 246 188.5 Z M248 193 H273 V195.5 H248 Z"/>
            <!-- Estatua de la Libertad (NY) -->
            <path d="M294 210 V198 H306 V210 Z M297 198 L298.5 183 H301.5 L303 198 Z M300 183 V178 M296.5 181 L303.5 181 M302 184 L306.5 174 L308 175 L303.5 186 Z"/>
            <!-- Ópera de Sídney -->
            <path d="M318 210 C320 198 327 191 334 190 C332 197 332 204 334 210 Z M331 210 C334 195 343 187 352 186 C349 195 349 203 351 210 Z"/>
          </g>
          <defs>
            <radialGradient id="wtGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(310 36) rotate(90) scale(110)">
              <stop stop-color="#38BDF8" stop-opacity=".28"/>
              <stop offset="1" stop-color="#38BDF8" stop-opacity="0"/>
            </radialGradient>
          </defs>
        </svg>
        <div class="wt-banner-body">
          <div class="wt-banner-top">
            <span class="wt-pill"><span class="dot"></span>Bienvenido</span>
            <span class="wt-count">${nTrips} ${nTrips === 1 ? "destino" : "destinos"}</span>
          </div>
          <h1 class="wt-h1">Tus viajes</h1>
          <p class="wt-sub">Elige un destino para entrar o empieza a planear el próximo</p>
        </div>
      </section>

      <div class="wt-sec">Destinos</div>
      <div class="wt-list">${cards}</div>

      <button class="wt-add" type="button" data-new-trip>+ Nuevo viaje</button>
    </div>`;
}

function openNewTripModal() {
  openForm({
    title: "Nuevo viaje",
    fields: [
      { k: "city", label: "Destino", ph: "Tokio, Roma, Nueva York…" },
      { k: "emoji", label: "Bandera o icono", ph: "🇯🇵  🇮🇹  🇺🇸  ✈️" },
      { k: "start", label: "Fecha de ida", type: "date" },
      { k: "end", label: "Fecha de vuelta", type: "date" }
    ],
    values: { emoji: "✈️" },
    onSave: v => {
      if (!v.city || !v.city.trim()) return;
      const id = "trip-" + uid();
      const data = makeStarterTrip(v);
      localStorage.setItem(storageKeyFor(id), JSON.stringify(data));
      tripsRegistry.push({ id, builtin: false });
      saveRegistry();
      selectTrip(id);
    }
  });
}

/* ---------- Vistas ---------- */
function viewHome() {
  const t = state.trip;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const stops = state.days.reduce((n, d) => n + d.items.length, 0);
  const done = state.checklist.filter(c => c.done).length;
  let big = esc(t.city || "Tu viaje"), small = "Pon las fechas en Ajustes", dates = "";
  if (t.start) {
    const s = new Date(t.start + "T00:00:00");
    const e = t.end ? new Date(t.end + "T00:00:00") : s;
    const total = Math.round((e - s) / 86400000) + 1;
    const diff = Math.round((s - today) / 86400000);
    if (diff > 0) {
      big = diff + `<span class="hero-unit">${diff === 1 ? "día" : "días"}</span>`;
      small = isLondonTrip()
        ? `<span id="countdown">${countdownText(FLIGHT_DEPARTURE)}</span> para el vuelo`
        : "para empezar el viaje";
    } else if (today <= e) {
      big = "Día " + (Math.round((today - s) / 86400000) + 1);
      small = "de " + total + " · estás en " + esc(t.city);
    } else {
      small = "Viaje terminado";
    }
    dates = fmtDate(t.start) + (t.end ? " → " + fmtDate(t.end) : "") + " · " + total + (total === 1 ? " día" : " días");
  }

  const subs = {
    itinerary: state.days.length + (state.days.length === 1 ? " día" : " días"),
    food: state.restaurants.length + (state.restaurants.length === 1 ? " sitio" : " sitios"),
    transport: "Metro y aeropuertos",
    tickets: state.tickets.length + (state.tickets.length === 1 ? " reserva" : " reservas"),
    checklist: done + " de " + state.checklist.length
  };

  // Plan de hoy si estamos de viaje
  let todayHtml = "";
  if (t.start && t.end) {
    const s = new Date(t.start + "T00:00:00");
    const idx = Math.round((today - s) / 86400000);
    const day = state.days[idx];
    if (idx >= 0 && day && day.items.length) {
      todayHtml = `<div class="section-head"><div class="section-title">Hoy</div><button class="section-link" data-goto="itinerary">Ver todo ›</button></div>
        <div class="card-group">${day.items.map(it => itRow(it)).join("")}</div>`;
    }
  }

  return `
    <section class="hero">
      ${skyline}
      <div class="hero-body">
        <div class="hero-eyebrow"><span class="dot"></span>${esc(t.city || "Tu viaje")}</div>
        <div class="hero-count">${big}</div>
        <div class="hero-label">${small}</div>
        ${dates ? `<div class="hero-dates">${dates}</div>` : ""}
        <div class="chips">
          <span class="chip">${state.days.length} días</span>
          <span class="chip">${stops} paradas</span>
          <span class="chip">Checklist ${done}/${state.checklist.length}</span>
        </div>
      </div>
    </section>

    <div class="section-title">Secciones</div>
    <div class="grid-panel">
      ${TABS.filter(tb => tb.id !== "home").map(tb => `
      <button class="tile" data-goto="${tb.id}">
        <span class="tile-ico">${tb.icon}</span>
        <span class="tile-label">${tb.label}</span>
        <span class="tile-sub">${esc(subs[tb.id] || "")}</span>
      </button>`).join("")}
      ${isLondonTrip() ? `
      <button class="tile" data-goto="phrases">
        <span class="tile-ico">${chatIcon}</span>
        <span class="tile-label">Inglés</span>
        <span class="tile-sub">${PHRASES.length} frases · traductor</span>
      </button>
      <button class="tile wide" data-goto="apartment">
        <span class="tile-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6"/></svg></span>
        <span class="tile-wide-txt">
          <span class="tile-label">Información del apartamento</span>
          <span class="tile-sub">36 Tower Court · Llaves, KeyNest, Wi-Fi y normas</span>
        </span>
        <span class="chev">›</span>
      </button>` : ""}
    </div>

    ${isLondonTrip() ? weatherStripHtml() : ""}

    ${isLondonTrip() ? fxCardHtml() : ""}

    <div class="section-title">Atajos</div>
    <div class="panel">
      ${t.aptUrl ? `
      <a class="panel-row" href="${esc(t.aptUrl)}" target="_blank" rel="noopener">
        <span class="panel-ico">🏠</span>
        <span class="panel-txt"><b>${esc(t.aptName || "Apartamento")}</b><small>Abrir en Google Maps</small></span>
        <span class="chev">›</span>
      </a>` : `
      <button class="panel-row" data-open-settings>
        <span class="panel-ico">🏠</span>
        <span class="panel-txt"><b>Enlace del apartamento</b><small>Pega aquí el link de Google Maps</small></span>
        <span class="chev">›</span>
      </button>`}
      ${isLondonTrip() ? `
      <a class="panel-row" href="https://www.google.com/search?q=weather+london" target="_blank" rel="noopener">
        <span class="panel-ico">🌦️</span>
        <span class="panel-txt"><b>El tiempo en Londres</b><small>Previsión actual</small></span>
        <span class="chev">›</span>
      </a>
      <button class="panel-row" data-goto="guide">
        <span class="panel-ico">🆘</span>
        <span class="panel-txt"><b>Guía UK y emergencias</b><small>999, Consulado, propinas, festivos y baños</small></span>
        <span class="chev">›</span>
      </button>
      <a class="panel-row" href="https://tfl.gov.uk" target="_blank" rel="noopener">
        <span class="panel-ico">🚇</span>
        <span class="panel-txt"><b>Transport for London</b><small>Metro, buses y planificador</small></span>
        <span class="chev">›</span>
      </a>` : ""}
    </div>

    ${todayHtml}`;
}

const DOW = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const DOW_LONG = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MONTHS_LONG = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function dayDate(i) {
  if (!state.trip.start) return null;
  const d = new Date(state.trip.start + "T00:00:00");
  d.setDate(d.getDate() + i);
  return d;
}

function viewItinerary() {
  if (!state.days.length) {
    return `<div class="empty">Aún no hay días.<br>Pon las fechas del viaje en ⚙️ para generarlos, o créalos a mano.</div>
      <button class="add-btn" data-add-day>＋ Añadir día</button>`;
  }
  if (selectedDay === null || !state.days.some(d => d.id === selectedDay)) selectedDay = state.days[0].id;
  const idx = state.days.findIndex(d => d.id === selectedDay);
  const day = state.days[idx];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dt = dayDate(idx);
  const isToday = dt && dt.getTime() === today.getTime();

  const label = day.label || "Día " + (idx + 1);
  const [head, ...rest] = label.split("·");
  const title = rest.length ? rest.join("·").trim() : head.trim();
  const headDate = rest.length ? head.trim() : "";
  const when = dt
    ? `${DOW_LONG[dt.getDay()]} ${dt.getDate()} de ${MONTHS_LONG[dt.getMonth()]}`
    : headDate;
  const times = day.items.map(it => it.time).filter(Boolean).sort();
  const meta = [
    day.items.length + (day.items.length === 1 ? " parada" : " paradas"),
    times.length ? `${times[0]} → ${times[times.length - 1]}` : ""
  ].filter(Boolean).join(" · ");

  const strip = state.days.map((d, i) => {
    const dd = dayDate(i);
    const on = dd && dd.getTime() === today.getTime();
    return `<button class="day-chip ${d.id === selectedDay ? "active" : ""} ${on ? "today" : ""}" data-day="${d.id}">
      <span class="dc-dow">${dd ? DOW[dd.getDay()] : "D" + (i + 1)}</span>
      <span class="dc-day">${dd ? dd.getDate() : i + 1}</span>
    </button>`;
  }).join("");

  const places = day.items
    .map(it => { const m = (it.maps || "").match(/query=([^&]+)/); return m ? m[1] : null; })
    .filter(p => p && !decodeURIComponent(p).includes("Airport"))
    .slice(0, 10);
  const mapEmbed = places.length >= 2
    ? `<div class="map-card"><div class="map-head">Ruta a pie del día</div><iframe class="day-map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?saddr=${places[0]}&daddr=${places.slice(1).join("+to:")}&dirflg=w&output=embed"></iframe></div>`
    : places.length === 1
      ? `<div class="map-card"><div class="map-head">Mapa</div><iframe class="day-map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${places[0]}&output=embed"></iframe></div>`
      : "";

  const dKey = dt ? isoDate(dt) : null;
  const wxDay = dKey ? weatherState.days[dKey] : null;
  const wxInfo = wxDay ? wmoInfo(wxDay.code) : null;
  const sun = (wxDay && wxDay.sr && wxDay.ss) ? { sr: wxDay.sr, ss: wxDay.ss } : (dKey && LONDON_SUN[dKey]);
  const wxBanner = (wxDay || sun) ? `
    <div class="wx-inline">
      ${wxDay ? `<div class="wx-in-row"><span class="wx-inline-ico">${wxInfo.ico}</span><span class="wx-inline-txt"><b>${wxInfo.txt}</b> · Máx ${wxDay.max}° / Mín ${wxDay.min}°${wxDay.rain != null ? ` · 💧 ${wxDay.rain}% lluvia` : ""}</span></div>` : ""}
      ${sun ? `<div class="wx-sun"><span>🌅 Amanecer <b>${sun.sr}</b></span><span>🌇 Atardecer <b>${sun.ss}</b></span></div>` : ""}
    </div>` : "";

  return `
    <div class="week-wrap">
      <div class="week-strip">
        ${strip}
        <button class="day-chip add" data-add-day aria-label="Añadir día"><span class="dc-plus">＋</span></button>
      </div>
    </div>
    <div class="day-head">
      <div class="day-head-txt">
        <div class="dh-when">${esc(when)}${isToday ? `<span class="badge">Hoy</span>` : ""}</div>
        <h2 class="dh-title">${esc(title)}</h2>
        <div class="dh-meta">${esc(meta)}</div>
      </div>
      <button class="dh-edit" data-edit-day="${day.id}" aria-label="Editar día">✎</button>
    </div>
    ${wxBanner}
    ${day.items.length
      ? `<div class="timeline">${day.items.map(it => tlItem(it, day.id)).join("")}</div>`
      : `<div class="empty">Día sin plan todavía.</div>`}
    ${mapEmbed}
    <button class="add-btn" data-add-stop="${day.id}">＋ Añadir parada</button>`;
}

function tlItem(it, dayId) {
  return `<div class="tl-item">
    <div class="tl-time">${esc(it.time || "")}</div>
    <div class="tl-rail"><span class="tl-dot"></span></div>
    <div class="tl-card ${it.info ? "expandable" : ""}">
      <div class="tl-title">${esc(it.title)}${it.info ? `<span class="info-chev">▾</span>` : ""}</div>
      ${it.place ? `<div class="tl-sub">${esc(it.place)}</div>` : ""}
      ${it.notes ? `<div class="tl-notes">${esc(it.notes)}</div>` : ""}
      <div class="tl-actions">
        ${it.maps ? `<a class="tl-btn" href="${esc(it.maps)}" target="_blank" rel="noopener">${mapsIcon} Maps</a>` : ""}
        <button class="tl-btn" data-edit-stop="${it.id}" data-day="${dayId}">✎ Editar</button>
      </div>
      ${it.info ? `<div class="info-body">${esc(it.info)}</div>` : ""}
    </div>
  </div>`;
}

function itRow(it) {
  return `<div class="row ${it.info ? "expandable" : ""}">
    ${it.time ? `<span class="time">${esc(it.time)}</span>` : ""}
    <span class="grow">
      <span class="title">${esc(it.title)}${it.info ? `<span class="info-chev">▾</span>` : ""}</span>
      ${it.place ? `<div class="sub">${esc(it.place)}</div>` : ""}
      ${it.notes ? `<div class="sub multiline">${esc(it.notes)}</div>` : ""}
    </span>
    ${it.maps ? `<a class="link-icon" href="${esc(it.maps)}" target="_blank" rel="noopener" title="Abrir en Maps">${mapsIcon}</a>` : ""}
    ${it.info ? `<div class="info-body">${esc(it.info)}</div>` : ""}
  </div>`;
}

function viewFood() {
  const dayMap = new Map(state.days.map((d, i) => [d.id, {
    id: d.id,
    idx: i,
    short: (d.label || "Día " + (i + 1)).split("·")[0].trim(),
    full: d.label || "Día " + (i + 1)
  }]));
  const dayOrder = r => {
    if (!r.day) return 999;
    const dm = dayMap.get(r.day);
    return dm ? dm.idx : 998;
  };
  const norm = s => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const fq = norm(foodQuery.trim());
  const sorted = [...state.restaurants].sort((a, b) => dayOrder(a) - dayOrder(b));
  const filtered = sorted.filter(r => {
    if (foodDayFilter === "any" && r.day) return false;
    if (foodDayFilter !== "all" && foodDayFilter !== "any" && r.day !== foodDayFilter) return false;
    if (fq && !norm(r.name).includes(fq)) return false;
    return true;
  });

  const countFor = key => key === "all"
    ? state.restaurants.length
    : key === "any"
      ? state.restaurants.filter(r => !r.day).length
      : state.restaurants.filter(r => r.day === key).length;

  const chips = [
    { id: "all", label: "Todos" },
    ...state.days.map((d, i) => ({ id: d.id, label: (d.label || "Día " + (i + 1)).split("·")[0].trim() })),
    { id: "any", label: "Cualquier día" }
  ];

  return `
    <div class="food-hero">
      <div class="food-hero-top">
        <span class="food-eyebrow"><i></i>Gastronomía · Londres</span>
        <span class="food-count">${state.restaurants.length} ${state.restaurants.length === 1 ? "sitio" : "sitios"}</span>
      </div>
      <div class="food-hero-title">Dónde comer</div>
      <div class="food-hero-sub">Ordenados por el día que mejor encajan según tu ruta · filtra por día o busca por nombre</div>
      <div class="ph-search-wrap">
        <input id="food-search" class="ph-search" type="search" placeholder="Buscar restaurante (ej. Flat Iron, Crème…)" value="${esc(foodQuery)}">
      </div>
    </div>

    <div class="food-filter">
      ${chips.map(c => {
        const n = countFor(c.id);
        return `<button class="f-chip ${foodDayFilter === c.id ? "active" : ""}" data-food-day="${c.id}">
          <span>${esc(c.label)}</span>${n ? `<span class="fc-n">${n}</span>` : ""}
        </button>`;
      }).join("")}
    </div>

    ${filtered.length ? `<div class="food-list">${filtered.map(r => {
      const dm = r.day ? dayMap.get(r.day) : null;
      return `
      <div class="food-card">
        <div class="fc-top">
          <span class="fc-day ${dm ? "" : "any"}">${dm ? "📅 " + esc(dm.full) : "✨ Cualquier día"}</span>
          ${r.price ? `<span class="fc-price">${esc(r.price)}</span>` : ""}
          ${r.res ? `<span class="badge red">Reserva</span>` : ""}
          <button class="edit-btn" data-edit-rest="${r.id}">✎</button>
        </div>
        <div class="fc-name">${esc(r.name)}</div>
        ${(r.zone || r.cuisine) ? `<div class="fc-meta">${[r.zone ? "📍 " + r.zone : "", r.cuisine].filter(Boolean).map(esc).join(" · ")}</div>` : ""}
        ${r.notes ? `<div class="fc-notes">${esc(r.notes)}</div>` : ""}
        ${(r.photos && r.photos.length) ? `
        <details class="fc-photos">
          <summary><span>📷 Ver fotos (${r.photos.length})</span><span class="chev">›</span></summary>
          <div class="fc-gallery">
            ${r.photos.map((src, i) => `<button class="fc-thumb" type="button" data-lightbox="${esc(src)}" data-caption="${esc(r.name)}"><img src="${esc(src)}" alt="${esc(r.name)} foto ${i + 1}" loading="lazy"></button>`).join("")}
          </div>
        </details>` : ""}
        ${r.maps ? `<div class="fc-foot"><a class="tl-btn" href="${esc(r.maps)}" target="_blank" rel="noopener">${mapsIcon} Abrir en Maps</a></div>` : ""}
      </div>`;
    }).join("")}</div>` : `<div class="empty">No hay sitios guardados para este día.<br>Puedes añadir uno o ver todos arriba.</div>`}
    <button class="add-btn" data-add-rest>＋ Añadir restaurante</button>`;
}

function viewTransport() {
  if (!isLondonTrip()) {
    return `
    <div class="tr-hero">
      <div class="tr-hero-top">
        <span class="tr-eyebrow"><i></i>${esc(state.trip.city || "Viaje")} · Movilidad</span>
      </div>
      <div class="tr-hero-title">Transporte y apuntes</div>
      <div class="tr-hero-sub">Guarda aquí tus vuelos, traslados desde el aeropuerto y notas de metro o tren</div>
    </div>
    ${state.notes.length ? `<div class="section-title">Mis apuntes</div>
      <div class="card-group">${state.notes.map(n => `
        <div class="row">
          <div class="row-body"><div class="row-title">${esc(n.text)}</div></div>
          <button class="edit-btn" data-edit-note="${n.id}">✎</button>
        </div>`).join("")}</div>` : `<div class="empty">Todavía no hay apuntes de transporte.</div>`}
    <button class="big-btn" data-add-note>＋ Añadir apunte de transporte</button>`;
  }
  if (!transportSub) {
    return `
    <div class="tr-hero">
      <div class="tr-hero-top">
        <span class="tr-eyebrow"><i></i>Londres · Movilidad</span>
        <span class="tr-pay">💳 Contactless = Oyster</span>
      </div>
      <div class="tr-hero-title">Vuelos y traslados</div>
      <div class="tr-hero-sub">Valencia (VLC) ✈ Gatwick (LGW) ↔ Tower Court (N1)</div>
    </div>

    <div class="tr-menu">
      <button class="tr-card" data-tnav="flights">
        <span class="tr-ico fl">✈️</span>
        <span class="tr-body">
          <div class="tr-row-top">
            <span class="tr-name">Vuelos</span>
            <span class="tr-tag">27 dic · 1 ene</span>
          </div>
          <div class="tr-desc">Wizz Air W9 5738 · easyJet U2 8013</div>
          <div class="tr-dots">
            <span><i style="background:#C6007E"></i>Ida 10:05</span>
            <span><i style="background:#FF6600"></i>Vuelta 17:20</span>
          </div>
        </span>
        <span class="chev">›</span>
      </button>

      <button class="tr-card" data-tnav="in">
        <span class="tr-ico in">🛬</span>
        <span class="tr-body">
          <div class="tr-row-top">
            <span class="tr-name">Gatwick → Londres</span>
            <span class="tr-tag in">~1h 15m</span>
          </div>
          <div class="tr-desc">Paso a paso hasta el apartamento (South)</div>
          <div class="tr-dots">
            <span><i style="background:#E21836"></i>Tren</span>
            <span><i style="background:#0098D4"></i>Victoria</span>
            <span><i style="background:#EE7C0E"></i>Overground</span>
          </div>
        </span>
        <span class="chev">›</span>
      </button>

      <button class="tr-card" data-tnav="out">
        <span class="tr-ico out">🛫</span>
        <span class="tr-body">
          <div class="tr-row-top">
            <span class="tr-name">Londres → Gatwick</span>
            <span class="tr-tag out">Salir 13:45</span>
          </div>
          <div class="tr-desc">Vuelta al aeropuerto (North + shuttle)</div>
          <div class="tr-dots">
            <span><i style="background:#0098D4"></i>Victoria</span>
            <span><i style="background:#E21836"></i>Tren</span>
            <span><i style="background:#7B2D8E"></i>Shuttle</span>
          </div>
        </span>
        <span class="chev">›</span>
      </button>
    </div>

    <div class="section-title">Mis apuntes</div>
    ${state.notes.length ? `<div class="card-group">${state.notes.map(n => `
      <div class="row"><span class="grow"><div class="sub multiline" style="font-size:15px;color:var(--text)">${esc(n.text)}</div></span>
      <button class="edit-btn" data-edit-note="${n.id}">✎</button></div>`).join("")}</div>` : ""}
    <button class="add-btn" data-add-note>＋ Añadir apunte</button>`;
  }

  const back = `<button class="back-pill" data-tnav="">‹ Transporte</button>`;

  if (transportSub === "flights") {
    const f = FLIGHTS[flightDir];
    const planeSvg = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`;
    return back + `
    <div class="seg-tabs">
      <button class="seg-tab ${flightDir === "ida" ? "active" : ""}" data-fdir="ida">
        <b>Ida · 27 dic</b><small>VLC → LGW</small>
      </button>
      <button class="seg-tab ${flightDir === "vuelta" ? "active" : ""}" data-fdir="vuelta">
        <b>Vuelta · 1 ene</b><small>LGW → VLC</small>
      </button>
    </div>

    <div class="flight-pass ${f.cls}">
      <div class="fp-top">
        <div class="fp-head">
          <span class="fp-airline"><span class="fp-dot"></span>${esc(f.airline)} · ${esc(f.code)}</span>
          <span class="fp-live"><span class="pulse"></span><span id="flight-countdown">${flightStatusText(f)}</span></span>
        </div>
        <div class="fp-route">
          <div class="fp-end">
            <span class="fp-iata">${f.from}</span>
            <span class="fp-city">${esc(f.fromCity)}</span>
            <span class="fp-time">${f.fromTime}</span>
            <span class="fp-tz">${esc(f.fromTz)}</span>
          </div>
          <div class="fp-mid">
            <span class="fp-dur">${f.dur}</span>
            <div class="fp-track">${planeSvg}</div>
            <span class="fp-dist">${f.dist}</span>
          </div>
          <div class="fp-end right">
            <span class="fp-iata">${f.to}</span>
            <span class="fp-city">${esc(f.toCity)}</span>
            <span class="fp-time">${f.toTime}</span>
            <span class="fp-tz">${esc(f.toTz)}</span>
          </div>
        </div>
      </div>
      <div class="fp-tear"><span class="fp-notch l"></span><span class="fp-notch r"></span></div>
      <div class="fp-stats">
        <div class="fp-stat"><span>Fecha</span><b>${esc(f.dateShort)}</b></div>
        <div class="fp-stat hl"><span>Terminal</span><b>${esc(f.terminal)}</b></div>
        <div class="fp-stat"><span>Avión</span><b>${esc(f.aircraft)}</b></div>
        <div class="fp-stat"><span>Aerop.</span><b>${esc(f.arriveAirport)}</b></div>
      </div>
    </div>

    <div class="fl-grid">
      <div class="fl-mini">
        <div class="fl-mini-top">🎒 Equipaje</div>
        <b>${esc(f.bagTitle)}</b>
        <small>${esc(f.bagSub)}</small>
      </div>
      <div class="fl-mini">
        <div class="fl-mini-top">📱 Check-in</div>
        <b>${esc(f.checkinTitle)}</b>
        <small>${esc(f.checkinSub)}</small>
      </div>
    </div>

    <div class="fl-actions">
      <a class="fl-act primary" href="${f.radarUrl}" target="_blank" rel="noopener">📡 En directo</a>
      <button class="fl-act" data-tnav="${f.routeNav}">🚇 ${esc(f.routeNav === "in" ? "Ir al piso" : "Ir a Gatwick")}</button>
    </div>

    <details class="tr" open>
      <summary>💡 Consejos del vuelo <span class="chev">›</span></summary>
      <div class="body">${f.tips.map(t => `• ${esc(t)}`).join("<br>")}</div>
    </details>

    <a class="big-btn" href="${f.airlineUrl}" target="_blank" rel="noopener">
      <span class="icon">🌐</span><span>Web de ${esc(f.airline)}<span class="sub">Gestionar reserva y check-in (${esc(f.icao)})</span></span><span class="chev">›</span>
    </a>`;
  }

  if (transportSub === "in" || transportSub === "out") {
    const isIn = transportSub === "in";
    const r = isIn ? {
      cls: "",
      eyebrow: "Llegada · 27 dic",
      dur: "~1h 15m",
      title: "Gatwick (South) → Apartamento",
      sub: "36 Tower Court, Canonbury St (N1 2US) · Pago con Contactless",
      alert: "",
      segs: [
        { w: 50, col: "#E21836", label: "Tren ~35m" },
        { w: 25, col: "#0098D4", label: "Victoria ~10m" },
        { w: 25, col: "#EE7C0E", label: "Overground / a pie ~10m" }
      ],
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Gatwick+Airport+South+Terminal&destination=36+Tower+Court,+Canonbury+Street,+London+N1+2US&travelmode=transit",
      flightTarget: "ida",
      flightBtn: "✈️ Vuelo ida",
      steps: [
        {
          id: "in-1", col: "#E21836", line: "National Rail", time: "30–40 min",
          title: "Gatwick South → Victoria",
          body: "Llegas a la <b>Terminal South</b>: la estación de tren está dentro de la misma terminal, sigue los carteles <i>Train station</i>. Pasa tu tarjeta contactless o el móvil en los tornos — sin billete.",
          opts: [
            { t: "⚡ Gatwick Express", s: "~30 min · Directo sin paradas" },
            { t: "💰 Southern", s: "~35–40 min · Casi mitad de precio" }
          ]
        },
        {
          id: "in-2", col: "#0098D4", line: "Victoria line", time: "~10 min",
          title: "Victoria → Highbury & Islington",
          body: "En Victoria sigue los carteles de <b>Underground</b> y coge la <b>Victoria line</b> dirección <b>Walthamstow Central</b> (5 paradas)."
        },
        {
          id: "in-3", col: "#EE7C0E", line: "Overground / A pie", time: "9–12 min",
          title: "Hasta el apartamento (Tower Court)",
          body: "<b>Opción Overground:</b> dirección Crystal Palace / New Cross, baja en <b>Canonbury</b> (1 parada, 2 min) y camina 7 min.<br><b>Opción directa:</b> desde Highbury & Islington son ~12 min andando sin cambiar de tren."
        }
      ]
    } : {
      cls: "out",
      eyebrow: "Vuelta · 1 ene",
      dur: "~1h 15m",
      title: "Apartamento → Gatwick (North)",
      sub: "easyJet U2 8013 · Pago con Contactless en todos los tornos",
      alert: "⏰ Salir del piso sobre las 13:45–14:00 · Estar en Gatwick 15:20 · Vuelo 17:20",
      segs: [
        { w: 20, col: "#EE7C0E", label: "A pie / Overground" },
        { w: 20, col: "#0098D4", label: "Victoria ~10m" },
        { w: 48, col: "#E21836", label: "Tren ~35m" },
        { w: 12, col: "#7B2D8E", label: "Shuttle 2m" }
      ],
      mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=36+Tower+Court,+Canonbury+Street,+London+N1+2US&destination=Gatwick+Airport+North+Terminal&travelmode=transit",
      flightTarget: "vuelta",
      flightBtn: "✈️ Vuelo vuelta",
      steps: [
        {
          id: "out-1", col: "#EE7C0E", line: "A pie / Overground", time: "9–12 min",
          title: "Apartamento → Highbury & Islington",
          body: "~12 min andando directo desde Tower Court, o coge el <b>Overground</b> desde Canonbury (1 parada)."
        },
        {
          id: "out-2", col: "#0098D4", line: "Victoria line", time: "~10 min",
          title: "Highbury & Islington → Victoria",
          body: "Coge la <b>Victoria line</b> dirección <b>Brixton</b> y baja en <b>Victoria</b> (5 paradas)."
        },
        {
          id: "out-3", col: "#E21836", line: "National Rail", time: "30–40 min",
          title: "Victoria → Gatwick Airport",
          body: "Sube a la estación de tren (National Rail) y paga con contactless en los tornos.",
          opts: [
            { t: "⚡ Gatwick Express", s: "~30 min · Directo" },
            { t: "💰 Southern", s: "~35–40 min · Más barato" }
          ]
        },
        {
          id: "out-4", col: "#7B2D8E", line: "Shuttle gratuito", time: "~2 min",
          title: "Terminal South → Terminal North",
          body: "El tren llega a la <b>South</b>, pero easyJet sale de la <b>North</b>: sigue los carteles del <b>monorraíl gratuito</b> (sale cada pocos minutos). Con tarjeta en el móvil y sin facturar, ve directo a seguridad."
        }
      ]
    };

    return back + `
    <div class="seg-tabs">
      <button class="seg-tab ${isIn ? "active" : ""}" data-tnav="in">
        <b>Gatwick → Piso</b><small>Llegada · 27 dic</small>
      </button>
      <button class="seg-tab ${!isIn ? "active" : ""}" data-tnav="out">
        <b>Piso → Gatwick</b><small>Vuelta · 1 ene</small>
      </button>
    </div>

    <div class="rt-hero ${r.cls}">
      <div class="rt-head">
        <span class="rt-pill">${esc(r.eyebrow)}</span>
        <span class="rt-dur">⏱ ${esc(r.dur)}</span>
      </div>
      <div class="rt-title">${esc(r.title)}</div>
      <div class="rt-sub">${esc(r.sub)}</div>
      ${r.alert ? `<div class="rt-alert">${esc(r.alert)}</div>` : ""}
      <div class="rt-bar">${r.segs.map(s => `<span class="rt-seg" style="width:${s.w}%;background:${s.col}"></span>`).join("")}</div>
      <div class="rt-legend">${r.segs.map(s => `<span class="rt-chip"><i style="background:${s.col}"></i>${esc(s.label)}</span>`).join("")}</div>
    </div>

    <div class="rt-steps">
      ${r.steps.map((st, idx) => {
        const done = routeDone.has(st.id);
        return `
        <div class="rt-step ${done ? "done" : ""}" style="--line-col:${st.col}">
          <div class="rt-rail"><span class="rt-num">${done ? "✓" : idx + 1}</span></div>
          <div class="rt-card">
            <div class="rt-card-top">
              <span class="rt-line">${esc(st.line)}</span>
              <span class="rt-time">${esc(st.time)}</span>
              <button class="rt-check" data-rt-step="${st.id}" aria-label="Marcar paso">${done ? "✓" : ""}</button>
            </div>
            <div class="rt-stitle">${esc(st.title)}</div>
            <div class="rt-sbody">${st.body}</div>
            ${st.opts ? `<div class="rt-opts">${st.opts.map(o => `<div class="rt-opt"><b>${esc(o.t)}</b><small>${esc(o.s)}</small></div>`).join("")}</div>` : ""}
          </div>
        </div>`;
      }).join("")}
    </div>

    <div class="fl-actions">
      <a class="fl-act primary" href="${r.mapsUrl}" target="_blank" rel="noopener">🗺️ Abrir en Maps</a>
      <button class="fl-act" data-goto-flight="${r.flightTarget}">${esc(r.flightBtn)}</button>
    </div>`;
  }
}

function viewTickets() {
  const metaMap = {
    vuelo:  "Vuelo",
    hotel:  "Hotel",
    visita: "Visita",
    tren:   "Tren",
    show:   "Show",
    otro:   "Pase"
  };
  const sorted = [...state.tickets].sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));
  const pdfCount = sorted.filter(t => /\.pdf$/i.test(t.link || "")).length;

  const cards = sorted.map(tk => {
    const label = metaMap[tk.type] || metaMap.otro;
    const isPdf = /\.pdf$/i.test(tk.link || "");
    const timeMatch = (tk.notes || "").match(/\b([01]?\d|2[0-3]):[0-5]\d\b/);
    const timeStr = timeMatch ? timeMatch[0] : "";
    const dateLabel = tk.date ? fmtDate(tk.date) : "";

    return `
      <article class="tk-pass">
        <div class="tk-top">
          <div class="tk-head">
            <span class="tk-type">${esc(label)}${tk.code ? ` · #${esc(tk.code)}` : ""}</span>
            <div class="tk-head-r">
              ${dateLabel ? `<span class="tk-date">${esc(dateLabel)}${timeStr ? " · " + esc(timeStr) : ""}</span>` : ""}
              <button class="tk-edit" type="button" data-edit-ticket="${tk.id}" aria-label="Editar">✎</button>
            </div>
          </div>
          <h3 class="tk-title">${esc(tk.title)}</h3>
          ${tk.notes ? `<p class="tk-notes">${esc(tk.notes)}</p>` : ""}
        </div>
        ${tk.link ? `
          <div class="tk-perf"><span></span></div>
          <div class="tk-foot">
            <a class="tk-cta" href="${esc(tk.link)}"${/^https?:/i.test(tk.link) ? "" : ` target="_blank" rel="noopener"`}>
              <span>${isPdf ? "Abrir entrada · PDF" : "Abrir reserva"}</span>
              <span class="tk-arr">↗</span>
            </a>
          </div>` : ""}
      </article>`;
  }).join("");

  return `
    <div class="tk-hero">
      <div class="tk-hero-top">
        <span class="tk-eyebrow">${esc(state.trip.city || "Viaje")} · Entradas</span>
        <span class="tk-count">${sorted.length} ${sorted.length === 1 ? "pase" : "pases"}</span>
      </div>
      <div class="tk-hero-title">Entradas y reservas</div>
      <div class="tk-hero-sub">${pdfCount ? `${pdfCount} ${pdfCount === 1 ? "PDF disponible" : "PDFs disponibles"} sin conexión · ordenadas por fecha` : "Tus entradas y reservas en un mismo sitio"}</div>
    </div>

    ${sorted.length ? `<div class="tk-list">${cards}</div>` : `<div class="empty">Todavía no has añadido ninguna entrada o reserva.</div>`}
    <button class="wt-add tk-add" type="button" data-add-ticket>+ Añadir entrada o reserva</button>`;
}

function viewApartment() {
  const keyCode = localStorage.getItem("londres-keynest-v1") || "";
  return `
    <button class="back-pill" data-goto="home">‹ Inicio</button>

    <section class="apt-hero">
      <div class="apt-eyebrow">Airbnb · Islington · Londres</div>
      <h2 class="apt-title">36 Tower Court</h2>
      <p class="apt-addr">1a Canonbury Street, London N1 2US</p>
      <div class="apt-actions">
        <a class="apt-btn dark" href="${mq("36 Tower Court, 1a Canonbury Street, London N1 2US")}" target="_blank" rel="noopener">Abrir en Maps ↗</a>
        <a class="apt-btn" href="tel:+447773844826">Llamar a Takako</a>
      </div>
    </section>

    <div class="section-title">Entrada y salida</div>
    <div class="apt-io">
      <div class="apt-io-card">
        <span class="apt-io-lbl">Check-in · 27 dic</span>
        <b class="apt-io-time">15:00 – 21:00</b>
        <small>No se acepta llegada anticipada. Avisar hora prevista.</small>
      </div>
      <div class="apt-io-card">
        <span class="apt-io-lbl">Check-out · 1 ene</span>
        <b class="apt-io-time">Antes de 10:00</b>
        <small>No se acepta salida tardía. Avisar hora estimada.</small>
      </div>
    </div>

    <div class="section-title">Recogida y devolución de llaves (KeyNest)</div>
    <div class="apt-card">
      <div class="apt-row-head">
        <div>
          <div class="apt-card-h">Ocean Wine (KeyNest)</div>
          <div class="apt-card-sub">198 Essex Road, London N1 3AP</div>
        </div>
        <a class="apt-mini-btn" href="${mq("Ocean Wine, 198 Essex Road, London N1 3AP")}" target="_blank" rel="noopener">Maps ↗</a>
      </div>
      <div class="apt-chips">
        <span>Metro: Highbury &amp; Islington</span>
        <span>Tren: Essex Road</span>
        <span>Abre 08:00</span>
      </div>
      <div class="apt-code-box">
        <label class="apt-code-lbl" for="keynest-inp">Código de recogida KeyNest</label>
        <input id="keynest-inp" class="apt-code-inp" type="text" value="${esc(keyCode)}" placeholder="Pendiente (Takako lo envía tras limpiar)">
      </div>
      <ul class="apt-ul">
        <li><b>Salida después de las 08:00:</b> devolver las llaves en KeyNest (<b>Ocean Wine</b>).</li>
        <li><b>Salida antes de las 08:00:</b> dejar las llaves sobre la <b>mesa blanca</b> avisando antes a Takako.</li>
        <li><b>Llegada tras las 23:30 (retraso grave):</b> servicio 24h en Islington por <b>£8</b>. Deben devolverse en ese mismo punto al salir (si no, cobran otras £8).</li>
      </ul>
    </div>

    <div class="section-title">Cómo abrir las puertas (3 llaves)</div>
    <div class="apt-card">
      <div class="apt-steps">
        <div class="apt-step">
          <span class="apt-num">1</span>
          <div class="apt-step-b">
            <b>Puerta de entrada · cerradura inferior</b>
            <p>Usa la <b>Llave 1</b> y gira a la <b>izquierda</b>.</p>
          </div>
        </div>
        <div class="apt-step">
          <span class="apt-num">2</span>
          <div class="apt-step-b">
            <b>Puerta de entrada · cerradura superior <span class="apt-tag pink">Rosa</span></b>
            <p>Usa la <b>Llave 2 (rosa)</b> y gira a la <b>derecha</b> para abrir. <i>No se usa la cerradura del medio.</i></p>
          </div>
        </div>
        <div class="apt-step">
          <span class="apt-num">3</span>
          <div class="apt-step-b">
            <b>Primer piso · cerradura superior <span class="apt-tag">Blanca</span></b>
            <p>Sube las escaleras al 1er piso, usa la <b>Llave 3 (blanca)</b> y gira a la <b>derecha</b>.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="section-title">Wi-Fi</div>
    <div class="apt-card">
      <div class="apt-wifi">
        <div class="apt-wifi-row">
          <span>Red</span>
          <b>Three_EE3677</b>
        </div>
        <div class="apt-wifi-row">
          <span>Contraseña</span>
          <b>5rUy26x2z43564X</b>
        </div>
      </div>
      <button class="apt-copy-btn" type="button" data-copy-text="5rUy26x2z43564X">Copiar contraseña Wi-Fi</button>
    </div>

    <div class="section-title">Dónde está cada cosa</div>
    <div class="apt-card">
      <div class="apt-kv">
        <div class="apt-kv-row"><span>Mesa blanca</span><b>Regleta multifuncional · llaves de la terraza</b></div>
        <div class="apt-kv-row"><span>Cajón negro (junto al sofá)</span><b>Secador de pelo · plancha</b></div>
        <div class="apt-kv-row"><span>Debajo del sofá</span><b>Tabla de planchar</b></div>
      </div>
    </div>

    <div class="section-title">Normas de la casa</div>
    <div class="apt-card">
      <ul class="apt-ul">
        <li><b>Prohibido fumar</b>, incluida la terraza.</li>
        <li><b>Silencio de 22:00 a 07:00</b> · escuchar música o vídeos con auriculares.</li>
        <li><b>Solo huéspedes registrados</b> (no invitar a otras personas).</li>
        <li>No mover muebles y dejar cada artículo en su sitio original.</li>
        <li><b>No usar sábanas ni toallas del armario blanco</b> (son para próximos huéspedes).</li>
        <li><b>No usar la terraza/balcón con mal tiempo</b> (resbaladiza con lluvia o nieve).</li>
        <li><b>Gimnasio cerrado</b> (no disponible durante la estancia).</li>
      </ul>
    </div>

    <div class="section-title">Anfitriona</div>
    <div class="apt-card">
      <div class="apt-row-head">
        <div>
          <div class="apt-card-h">Takako</div>
          <div class="apt-card-sub">+44 7773844826 · 07773844826 (desde UK)</div>
        </div>
        <a class="apt-mini-btn" href="tel:+447773844826">Llamar</a>
      </div>
    </div>`;
}

function viewGuide() {
  return `
    <button class="back-pill" data-goto="home">‹ Inicio</button>

    <div class="gd-hero">
      <div class="gd-eyebrow"><i></i>100% offline · Reino Unido</div>
      <div class="gd-title">Guía rápida UK y emergencias</div>
      <div class="gd-sub">Teléfonos de urgencia, Consulado de España y trucos prácticos para Londres</div>
    </div>

    <div class="section-title">Emergencias (toca para llamar)</div>
    <div class="gd-sos">
      <a class="sos-card red" href="tel:999">
        <span class="sos-num">999</span>
        <span class="sos-lbl"><b>Emergencias</b><small>Policía · Ambulancia · Bomberos (también 112)</small></span>
      </a>
      <a class="sos-card blue" href="tel:111">
        <span class="sos-num">111</span>
        <span class="sos-lbl"><b>NHS Médico 24h</b><small>Urgencias no vitales y orientación médica</small></span>
      </a>
      <a class="sos-card" href="tel:101">
        <span class="sos-num">101</span>
        <span class="sos-lbl"><b>Policía no urgente</b><small>Robos sin peligro o pérdida de documentación</small></span>
      </a>
    </div>

    <div class="gd-card">
      <div class="gd-card-h">🇪🇸 Consulado de España en Londres</div>
      <div class="gd-card-p"><b>20 Draycott Place, SW3 2RZ</b> · Metro Sloane Square. El móvil de emergencia consular es solo para situaciones graves o robo/pérdida de pasaporte fuera de horario.</div>
      <div class="ph-actions">
        <a class="ph-btn speak" href="tel:+447712764151">📞 Emergencia 24h</a>
        <a class="ph-btn" href="tel:+442075898989">☎️ Oficina</a>
        <a class="ph-btn" href="${mq("Consulate General of Spain, 20 Draycott Place, London SW3 2RZ")}" target="_blank" rel="noopener">📍 Maps</a>
      </div>
    </div>

    <div class="section-title">Imprescindibles en Londres</div>
    <div class="gd-list">
      <div class="gd-card">
        <div class="gd-card-h">💳 Tarjetas, efectivo y service charge</div>
        <ul class="gd-ul">
          <li><b>Casi todo es contactless / Apple Pay</b> (metro, pubs, mercados y tiendas). Apenas hace falta llevar libras en efectivo.</li>
          <li>Si el datáfono pregunta moneda, <b>paga siempre en GBP (£)</b> para evitar el cambio malo del TPV.</li>
          <li><b>Propinas:</b> los restaurantes suelen añadir un <b>12,5% de optional service charge</b> en la cuenta. Ya incluye la propina (no hace falta dejar extra y puedes pedir quitarlo si el servicio fue malo).</li>
        </ul>
      </div>

      <div class="gd-card">
        <div class="gd-card-h">🍺 Pubs y agua gratis</div>
        <ul class="gd-ul">
          <li><b>Tap water:</b> en cualquier restaurante o pub puedes pedir agua del grifo gratis (<i>"Tap water, please"</i>).</li>
          <li>En los <b>pubs tradicionales</b> se pide y se paga directamente en la barra, no te atienden en la mesa.</li>
        </ul>
      </div>

      <div class="gd-card">
        <div class="gd-card-h">🎄 Festivos: 31 dic y 1 ene</div>
        <ul class="gd-ul">
          <li><b>31 dic (Nochevieja):</b> muchas tiendas cierran hacia las 18:00 y la zona del Támesis (Westminster / London Eye) se cierra al paso por los fuegos desde la tarde.</li>
          <li><b>1 ene (Año Nuevo · Bank Holiday):</b> el metro y los trenes operan con horario de festivo/domingo; museos grandes suelen abrir, tiendas pequeñas pueden abrir más tarde. Para ir a Gatwick, sal con margen.</li>
        </ul>
      </div>

      <div class="gd-card">
        <div class="gd-card-h">🔌 Enchufes, hora y calle</div>
        <ul class="gd-ul">
          <li><b>Enchufe tipo G</b> (3 clavijas rectangulares). Recuerda activar el interruptor pequeño junto a cada enchufe en la pared.</li>
          <li><b>Hora:</b> 1 hora menos que en España (GMT).</li>
          <li><b>Al cruzar:</b> conducen por la izquierda — mira primero a la <b>derecha</b> (el suelo suele marcar <i>LOOK RIGHT</i>).</li>
          <li><b>Escaleras del metro:</b> quieto a la derecha, camina por la izquierda.</li>
        </ul>
      </div>

      <div class="gd-card">
        <div class="gd-card-h">🚻 Baños gratis y farmacias</div>
        <ul class="gd-ul">
          <li><b>Baños gratuitos fiables:</b> museos públicos (British Museum, NHM, National Gallery), grandes almacenes (Harrods, Selfridges), Covent Garden Market y estaciones grandes (Victoria, King's Cross, Liverpool St).</li>
          <li><b>Farmacias:</b> <b>Boots</b> y <b>Superdrug</b> están por todo el centro para medicamentos básicos sin receta.</li>
        </ul>
        <div class="ph-actions">
          <a class="ph-btn" href="https://www.toiletmap.org.uk/" target="_blank" rel="noopener">🗺️ Mapa de baños UK</a>
        </div>
      </div>

      <div class="gd-card">
        <div class="gd-card-h">🛂 Documentación y sanidad</div>
        <ul class="gd-ul">
          <li>Para entrar en Reino Unido hace falta <b>pasaporte en vigor</b> (el DNI español no sirve) y <b>ETA</b> aprobada si aplica.</li>
          <li>Lleva la <b>Tarjeta Sanitaria Europea (TSE)</b> o póliza de seguro de viaje en el móvil.</li>
        </ul>
      </div>
    </div>`;
}

function viewPhrases() {
  return `
    <button class="back-pill" data-goto="home">‹ Inicio</button>

    <div class="seg-tabs">
      <button class="seg-tab ${phraseMode === "phrases" ? "active" : ""}" data-ph-mode="phrases">
        <b>Frases útiles</b>
        <small>${PHRASES.length} frases · offline</small>
      </button>
      <button class="seg-tab ${phraseMode === "translate" ? "active" : ""}" data-ph-mode="translate">
        <b>Traductor</b>
        <small>ES ↔ EN en vivo</small>
      </button>
    </div>

    ${phraseMode === "translate" ? viewTranslator() : viewPhraseList()}`;
}

function viewTranslator() {
  const [sl, tl] = trDir.split("|");
  const fromLbl = sl === "es" ? "🇪🇸 Español" : "🇬🇧 Inglés";
  const toLbl = tl === "en" ? "🇬🇧 Inglés" : "🇪🇸 Español";
  const hist = state.trHistory || [];
  return `
    <div class="tr-box">
      <div class="tr-langs">
        <span class="tr-lang">${fromLbl}</span>
        <button class="tr-swap" type="button" data-tr-swap aria-label="Cambiar idioma">⇄</button>
        <span class="tr-lang">${toLbl}</span>
      </div>
      <textarea id="tr-input" class="tr-ta" rows="3" placeholder="${sl === "es" ? "Escribe en español (ej. ¿Tenéis algo sin gluten?)" : "Write in English…"}">${esc(trInput)}</textarea>
      <div class="tr-bar">
        ${trInput ? `<button class="ph-btn" type="button" data-tr-clear>Limpiar</button>` : `<span></span>`}
        <button class="tr-go" type="button" data-tr-go ${trBusy ? "disabled" : ""}>${trBusy ? "Traduciendo…" : "Traducir"}</button>
      </div>
    </div>

    ${trErr ? `<div class="tr-err">${esc(trErr)}</div>` : ""}

    ${trOutput ? `
    <div class="tr-res">
      <div class="tr-res-lbl">${toLbl}</div>
      <div class="tr-res-txt">${esc(trOutput)}</div>
      <div class="ph-actions">
        <button class="ph-btn speak" type="button" data-speak="${esc(trOutput)}" data-speak-lang="${tl === "en" ? "en-GB" : "es-ES"}">🔊 Escuchar</button>
        <button class="ph-btn" type="button" data-copy-ph="${esc(trOutput)}">📋 Copiar</button>
        <button class="ph-btn" type="button" data-big-text="${esc(trOutput)}">⛶ Enseñar</button>
      </div>
    </div>` : ""}

    ${hist.length ? `
    <div class="section-title">Recientes</div>
    <div class="ph-list">${hist.map((h, i) => `
      <div class="ph-card">
        <div class="ph-en">${esc(h.out)}</div>
        <div class="ph-es">${esc(h.inp)}</div>
        <div class="ph-actions">
          <button class="ph-btn speak" type="button" data-speak="${esc(h.out)}" data-speak-lang="${h.tl === "en" ? "en-GB" : "es-ES"}">🔊 Escuchar</button>
          <button class="ph-btn" type="button" data-copy-ph="${esc(h.out)}">📋 Copiar</button>
        </div>
      </div>`).join("")}</div>` : ""}`;
}

async function runTranslate() {
  const txt = trInput.trim();
  if (!txt) return;
  const [sl, tl] = trDir.split("|");
  trBusy = true; trErr = ""; render();
  try {
    let out = "";
    // 1) Google Translate public endpoint (fast & accurate on mobile)
    try {
      const r1 = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&q=${encodeURIComponent(txt)}`);
      if (r1.ok) {
        const j1 = await r1.json();
        if (Array.isArray(j1) && Array.isArray(j1[0])) {
          out = j1[0].map(p => p[0] || "").join("").trim();
        }
      }
    } catch (_) {}
    // 2) Fallback: MyMemory API (prefer pure neural MT match, then exact target locale)
    if (!out) {
      const target = tl === "en" ? "en-GB" : "es-ES";
      const r2 = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(txt)}&langpair=${sl}|${target}`);
      if (r2.ok) {
        const j2 = await r2.json();
        const ms = j2.matches || [];
        const pick = ms.find(m => m["created-by"] === "MT!" || m.model === "neural" || m.id === 0)
          || ms.find(m => (m.target || "").toLowerCase() === target.toLowerCase() && m.translation);
        out = ((pick && pick.translation) || (j2.responseData && j2.responseData.translatedText) || "").trim();
      }
    }
    if (!out) throw new Error("Sin respuesta");
    trOutput = out;
    state.trHistory = [{ inp: txt, out, sl, tl }, ...(state.trHistory || []).filter(x => x.inp !== txt)].slice(0, 6);
    save();
  } catch (_) {
    trErr = "No se pudo traducir ahora (necesita conexión a internet).";
  } finally {
    trBusy = false; render();
  }
}

function openBigText(text) {
  const el = document.createElement("div");
  el.className = "lightbox";
  el.innerHTML = `<button class="lb-close" aria-label="Cerrar">✕</button><div class="big-show">${esc(text)}</div><div class="lb-cap">Toca para cerrar</div>`;
  el.onclick = () => el.remove();
  document.body.appendChild(el);
}

function viewPhraseList() {
  const q = phraseQuery.trim().toLowerCase();
  const filtered = PHRASES.filter(p => {
    if (phraseCat !== "all" && p.cat !== phraseCat) return false;
    if (!q) return true;
    return p.en.toLowerCase().includes(q) || p.es.toLowerCase().includes(q);
  });
  const countFor = id => id === "all" ? PHRASES.length : PHRASES.filter(p => p.cat === id).length;
  const catLabel = id => (PHRASE_CATS.find(c => c.id === id) || {}).label || "";

  return `
    <div class="ph-hero">
      <div class="ph-hero-top">
        <span class="ph-eyebrow"><i></i>Inglés útil · Londres</span>
        <span class="ph-count">${PHRASES.length} frases</span>
      </div>
      <div class="ph-hero-title">Frases para el viaje</div>
      <div class="ph-hero-sub">Pulsa 🔊 para escuchar la pronunciación británica o filtra por situación</div>
      <div class="ph-search-wrap">
        <input id="ph-search" class="ph-search" type="search" placeholder="Buscar frase (ej. cuenta, metro, foto…)" value="${esc(phraseQuery)}">
      </div>
    </div>

    <div class="food-filter">
      <button class="f-chip ph ${phraseCat === "all" ? "active" : ""}" data-ph-cat="all">
        <span>Todas</span><span class="fc-n">${countFor("all")}</span>
      </button>
      ${PHRASE_CATS.map(c => `
        <button class="f-chip ph ${phraseCat === c.id ? "active" : ""}" data-ph-cat="${c.id}">
          <span>${esc(c.label)}</span><span class="fc-n">${countFor(c.id)}</span>
        </button>`).join("")}
    </div>

    ${filtered.length ? `<div class="ph-list">${filtered.map(p => `
      <div class="ph-card">
        <div class="ph-top">
          <span class="ph-cat">${esc(catLabel(p.cat))}</span>
        </div>
        <div class="ph-en">${esc(p.en)}</div>
        <div class="ph-es">${esc(p.es)}</div>
        ${p.pron ? `<div class="ph-pron">🗣️ ${esc(p.pron)}</div>` : ""}
        <div class="ph-actions">
          <button class="ph-btn speak" type="button" data-speak="${esc(p.en)}">🔊 Escuchar</button>
          <button class="ph-btn" type="button" data-copy-ph="${esc(p.en)}">📋 Copiar</button>
        </div>
      </div>`).join("")}</div>` : `<div class="empty">No hay frases que coincidan con «${esc(phraseQuery)}».</div>`}`;
}

function speakPhrase(text, lang = "en-GB") {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.92;
  const voices = window.speechSynthesis.getVoices();
  const pref = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
  if (pref) u.voice = pref;
  window.speechSynthesis.speak(u);
}

function viewChecklist() {
  const groups = [];
  state.checklist.forEach(c => { if (!groups.includes(c.g)) groups.push(c.g); });
  const done = state.checklist.filter(c => c.done).length;
  return `
    <div class="section-title">${done}/${state.checklist.length} listo${done === state.checklist.length && done ? " 🎉" : ""}</div>
    ${groups.map(g => `
      <div class="section-title">${esc(g)}</div>
      <div class="card-group">${state.checklist.filter(c => c.g === g).map(c => `
        <div class="check-row ${c.done ? "done" : ""}">
          <button class="check-box ${c.done ? "on" : ""}" data-check="${c.id}">${c.done ? "✓" : ""}</button>
          <span class="txt">${esc(c.text)}</span>
          <button class="edit-btn" data-edit-check="${c.id}">✎</button>
        </div>`).join("")}</div>`).join("")}
    <button class="add-btn" data-add-check>＋ Añadir elemento</button>`;
}

/* ---------- Formularios modales ---------- */
function openForm({ title, fields, values = {}, onSave, onDelete }) {
  const root = document.getElementById("modal-root");
  const fieldHtml = f => {
    const v = values[f.k] ?? "";
    if (f.type === "textarea") return `<div class="field"><label>${f.label}</label><textarea name="${f.k}" placeholder="${f.ph || ""}">${esc(v)}</textarea></div>`;
    if (f.type === "select") return `<div class="field"><label>${f.label}</label><select name="${f.k}">${f.options.map(o => `<option value="${esc(o.v)}" ${o.v === v ? "selected" : ""}>${esc(o.label)}</option>`).join("")}</select></div>`;
    if (f.type === "switch") return `<div class="field toggle-row"><span>${f.label}</span><span class="switch"><input type="checkbox" name="${f.k}" ${v ? "checked" : ""}><span class="sl"></span></span></div>`;
    return `<div class="field"><label>${f.label}</label><input name="${f.k}" type="${f.type || "text"}" value="${esc(v)}" placeholder="${f.ph || ""}"></div>`;
  };
  root.innerHTML = `
    <div class="modal-back"><div class="modal">
      <div class="modal-head"><h2>${esc(title)}</h2><button data-close>Cancelar</button></div>
      <div class="modal-body">${fields.map(fieldHtml).join("")}</div>
      <button class="save-btn">Guardar</button>
      ${onDelete ? `<button class="del-btn">Eliminar</button>` : ""}
    </div></div>`;
  const close = () => { root.innerHTML = ""; };
  root.querySelector("[data-close]").onclick = close;
  root.querySelector(".modal-back").onclick = e => { if (e.target.classList.contains("modal-back")) close(); };
  root.querySelector(".save-btn").onclick = () => {
    const out = {};
    fields.forEach(f => {
      const el = root.querySelector(`[name="${f.k}"]`);
      out[f.k] = f.type === "switch" ? el.checked : el.value.trim();
    });
    onSave(out); save(); close(); render();
  };
  const del = root.querySelector(".del-btn");
  if (del) del.onclick = () => { onDelete(); save(); close(); render(); };
}

function openSettings() {
  openForm({
    title: "Mi viaje",
    fields: [
      { k: "city", label: "Destino", type: "text" },
      { k: "start", label: "Fecha de ida", type: "date" },
      { k: "end", label: "Fecha de vuelta", type: "date" },
      { k: "aptName", label: "Nombre del alojamiento", type: "text", ph: "Apartamento" },
      { k: "aptUrl", label: "Enlace de Google Maps", type: "url", ph: "https://maps.google.com/…" }
    ],
    values: state.trip,
    onSave: v => {
      const hadDates = state.trip.start && state.trip.end;
      state.trip = v;
      // Generar días automáticamente si no hay ninguno y hay fechas
      if (!hadDates && v.start && v.end && !state.days.length) {
        const s = new Date(v.start + "T00:00:00"), e = new Date(v.end + "T00:00:00");
        let i = 1;
        for (let d = new Date(s); d <= e && i <= 30; d.setDate(d.getDate() + 1), i++) {
          state.days.push({ id: uid(), label: "Día " + i + " · " + d.toLocaleDateString("es-ES", { day: "numeric", month: "short" }), items: [] });
        }
      }
    }
  });
}

/* ---------- Eventos ---------- */
function bindView(view) {
  document.getElementById("settings-btn").onclick = openSettings;
  view.querySelectorAll("[data-open-settings]").forEach(b => b.onclick = openSettings);
  view.querySelectorAll("[data-open-trip]").forEach(el => el.onclick = e => {
    if (e.target.closest("[data-del-trip]")) return;
    selectTrip(el.dataset.openTrip);
  });
  view.querySelectorAll("[data-del-trip]").forEach(b => b.onclick = e => {
    e.stopPropagation();
    const id = b.dataset.delTrip;
    if (!confirm("¿Eliminar este viaje?")) return;
    tripsRegistry = tripsRegistry.filter(x => x.id !== id);
    saveRegistry();
    try { localStorage.removeItem(storageKeyFor(id)); } catch (_) {}
    render();
  });
  const newTripBtn = view.querySelector("[data-new-trip]");
  if (newTripBtn) newTripBtn.onclick = openNewTripModal;
  view.querySelectorAll("[data-goto]").forEach(b => b.onclick = () => { currentTab = b.dataset.goto; render(); });
  view.querySelectorAll("[data-goto-day]").forEach(b => b.onclick = () => { selectedDay = b.dataset.gotoDay; currentTab = "itinerary"; render(); });
  const wxRef = view.querySelector("[data-wx-refresh]");
  if (wxRef) wxRef.onclick = () => fetchWeather(true);
  const fxGbpInp = view.querySelector("#fx-gbp");
  const fxEurInp = view.querySelector("#fx-eur");
  if (fxGbpInp && fxEurInp) {
    fxGbpInp.oninput = e => {
      fxGbp = e.target.value;
      const v = parseFloat(fxGbp.replace(",", "."));
      fxEurInp.value = isFinite(v) ? fmtMoney(v * fxState.rate) : "";
    };
    fxEurInp.oninput = e => {
      const v = parseFloat(e.target.value.replace(",", "."));
      fxGbp = isFinite(v) ? fmtMoney(v / fxState.rate) : "";
      fxGbpInp.value = fxGbp;
    };
    view.querySelectorAll("[data-fx-q]").forEach(b => b.onclick = () => {
      fxGbp = b.dataset.fxQ;
      fxGbpInp.value = fxGbp;
      fxEurInp.value = fmtMoney(parseFloat(fxGbp) * fxState.rate);
    });
  }

  view.querySelectorAll("[data-day]").forEach(b => b.onclick = () => { selectedDay = b.dataset.day; render(); });
  view.querySelectorAll("[data-tnav]").forEach(b => b.onclick = () => { transportSub = b.dataset.tnav || null; render(); });
  view.querySelectorAll("[data-fdir]").forEach(b => b.onclick = () => { flightDir = b.dataset.fdir; render(); });
  view.querySelectorAll("[data-rt-step]").forEach(b => b.onclick = () => {
    const id = b.dataset.rtStep;
    if (routeDone.has(id)) routeDone.delete(id); else routeDone.add(id);
    render();
  });
  view.querySelectorAll("[data-goto-flight]").forEach(b => b.onclick = () => {
    transportSub = "flights";
    flightDir = b.dataset.gotoFlight;
    render();
  });

  view.querySelectorAll(".expandable").forEach(r => r.onclick = e => {
    if (e.target.closest("a,button")) return;
    r.classList.toggle("open");
  });

  const addDay = view.querySelector("[data-add-day]");
  if (addDay) addDay.onclick = () => openForm({
    title: "Nuevo día",
    fields: [{ k: "label", label: "Nombre", ph: "Día 1 · 12 mar" }],
    onSave: v => { const d = { id: uid(), label: v.label || "Día " + (state.days.length + 1), items: [] }; state.days.push(d); selectedDay = d.id; }
  });

  const editDay = view.querySelector("[data-edit-day]");
  if (editDay) editDay.onclick = () => {
    const d = state.days.find(x => x.id === editDay.dataset.editDay);
    openForm({
      title: "Editar día",
      fields: [{ k: "label", label: "Nombre" }],
      values: d,
      onSave: v => { d.label = v.label; },
      onDelete: () => { state.days = state.days.filter(x => x.id !== d.id); selectedDay = null; }
    });
  };

  view.querySelectorAll("[data-add-stop]").forEach(b => b.onclick = () => {
    const d = state.days.find(x => x.id === b.dataset.addStop);
    openForm({
      title: "Nueva parada",
      fields: stopFields(),
      onSave: v => { d.items.push({ id: uid(), ...v }); d.items.sort((a, b) => (a.time || "99").localeCompare(b.time || "99")); }
    });
  });

  view.querySelectorAll("[data-edit-stop]").forEach(b => b.onclick = () => {
    const d = state.days.find(x => x.id === b.dataset.day);
    const it = d.items.find(x => x.id === b.dataset.editStop);
    openForm({
      title: "Editar parada", fields: stopFields(), values: it,
      onSave: v => { Object.assign(it, v); d.items.sort((a, b) => (a.time || "99").localeCompare(b.time || "99")); },
      onDelete: () => { d.items = d.items.filter(x => x.id !== it.id); }
    });
  });

  view.querySelectorAll("[data-food-day]").forEach(b => b.onclick = () => { foodDayFilter = b.dataset.foodDay; render(); });
  const foodSearch = view.querySelector("#food-search");
  if (foodSearch) {
    foodSearch.oninput = e => {
      foodQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("food-search");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
  }
  view.querySelectorAll("[data-lightbox]").forEach(b => b.onclick = () => openLightbox(b.dataset.lightbox, b.dataset.caption));
  view.querySelectorAll("[data-ph-mode]").forEach(b => b.onclick = () => { phraseMode = b.dataset.phMode; render(); });
  view.querySelectorAll("[data-ph-cat]").forEach(b => b.onclick = () => { phraseCat = b.dataset.phCat; render(); });
  view.querySelectorAll("[data-speak]").forEach(b => b.onclick = () => speakPhrase(b.dataset.speak, b.dataset.speakLang || "en-GB"));
  view.querySelectorAll("[data-big-text]").forEach(b => b.onclick = () => openBigText(b.dataset.bigText));
  const trSwap = view.querySelector("[data-tr-swap]");
  if (trSwap) trSwap.onclick = () => {
    trDir = trDir === "es|en" ? "en|es" : "es|en";
    if (trOutput) { trInput = trOutput; trOutput = ""; }
    trErr = ""; render();
  };
  const trClear = view.querySelector("[data-tr-clear]");
  if (trClear) trClear.onclick = () => { trInput = ""; trOutput = ""; trErr = ""; render(); };
  const trGo = view.querySelector("[data-tr-go]");
  if (trGo) trGo.onclick = runTranslate;
  const trTa = view.querySelector("#tr-input");
  if (trTa) {
    trTa.oninput = e => { trInput = e.target.value; };
    trTa.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); runTranslate(); } };
  }
  view.querySelectorAll("[data-copy-ph]").forEach(b => b.onclick = () => {
    const txt = b.dataset.copyPh;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    const prev = b.textContent;
    b.textContent = "✓ Copiado";
    setTimeout(() => { b.textContent = prev; }, 1200);
  });
  const phSearch = view.querySelector("#ph-search");
  if (phSearch) {
    phSearch.oninput = e => {
      phraseQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("ph-search");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    };
  }

  const restFields = () => [
    { k: "name", label: "Nombre" },
    { k: "day", label: "Día recomendado", type: "select", options: [
      { v: "", label: "Cualquier día" },
      ...state.days.map((d, i) => ({ v: d.id, label: d.label || "Día " + (i + 1) }))
    ] },
    { k: "zone", label: "Zona", ph: "Soho, Shoreditch…" },
    { k: "cuisine", label: "Tipo de cocina", ph: "Pub, indio, brunch…" },
    { k: "price", label: "Precio", type: "select", options: [{ v: "", label: "—" }, { v: "£", label: "£" }, { v: "££", label: "££" }, { v: "£££", label: "£££" }] },
    { k: "res", label: "Hay que reservar", type: "switch" },
    { k: "maps", label: "Enlace de Maps", type: "url" },
    { k: "notes", label: "Notas", type: "textarea", ph: "Qué pedir, horarios…" }
  ];
  const addRest = view.querySelector("[data-add-rest]");
  if (addRest) addRest.onclick = () => openForm({
    title: "Nuevo restaurante",
    fields: restFields(),
    values: { day: (foodDayFilter !== "all" && foodDayFilter !== "any") ? foodDayFilter : "" },
    onSave: v => state.restaurants.push({ id: uid(), ...v })
  });
  view.querySelectorAll("[data-edit-rest]").forEach(b => b.onclick = () => {
    const r = state.restaurants.find(x => x.id === b.dataset.editRest);
    openForm({ title: "Editar restaurante", fields: restFields(), values: r, onSave: v => Object.assign(r, v), onDelete: () => { state.restaurants = state.restaurants.filter(x => x.id !== r.id); } });
  });

  const noteFields = () => [{ k: "text", label: "Apunte", type: "textarea", ph: "Ej: metro más cercano al apartamento, tarjetas que llevar…" }];
  const addNote = view.querySelector("[data-add-note]");
  if (addNote) addNote.onclick = () => openForm({ title: "Nuevo apunte", fields: noteFields(), onSave: v => state.notes.push({ id: uid(), ...v }) });
  view.querySelectorAll("[data-edit-note]").forEach(b => b.onclick = () => {
    const n = state.notes.find(x => x.id === b.dataset.editNote);
    openForm({ title: "Editar apunte", fields: noteFields(), values: n, onSave: v => Object.assign(n, v), onDelete: () => { state.notes = state.notes.filter(x => x.id !== n.id); } });
  });

  const ticketFields = () => [
    { k: "title", label: "Nombre", ph: "Vuelo ida, British Museum…" },
    { k: "type", label: "Tipo", type: "select", options: [{ v: "vuelo", label: "✈️ Vuelo" }, { v: "hotel", label: "🏨 Alojamiento" }, { v: "visita", label: "🎟️ Museo / visita" }, { v: "tren", label: "🚄 Tren" }, { v: "show", label: "🎭 Espectáculo" }, { v: "otro", label: "📄 Otro" }] },
    { k: "date", label: "Fecha", type: "date" },
    { k: "code", label: "Localizador / referencia" },
    { k: "link", label: "Enlace", type: "url" },
    { k: "notes", label: "Notas", type: "textarea" }
  ];
  const knInp = view.querySelector("#keynest-inp");
  if (knInp) knInp.oninput = () => {
    try { localStorage.setItem("londres-keynest-v1", knInp.value.trim()); } catch (_) {}
  };
  view.querySelectorAll("[data-copy-text]").forEach(b => b.onclick = () => {
    navigator.clipboard?.writeText(b.dataset.copyText).catch(() => {});
    const prev = b.textContent;
    b.textContent = "Copiado ✓";
    setTimeout(() => { b.textContent = prev; }, 1200);
  });

  const addTicket = view.querySelector("[data-add-ticket]");
  if (addTicket) addTicket.onclick = () => openForm({ title: "Nueva reserva", fields: ticketFields(), onSave: v => state.tickets.push({ id: uid(), ...v }) });
  view.querySelectorAll("[data-edit-ticket]").forEach(b => b.onclick = () => {
    const tk = state.tickets.find(x => x.id === b.dataset.editTicket);
    openForm({ title: "Editar reserva", fields: ticketFields(), values: tk, onSave: v => Object.assign(tk, v), onDelete: () => { state.tickets = state.tickets.filter(x => x.id !== tk.id); } });
  });

  view.querySelectorAll("[data-check]").forEach(b => b.onclick = () => {
    const c = state.checklist.find(x => x.id === b.dataset.check);
    c.done = !c.done; save(); render();
  });
  const checkFields = () => [
    { k: "text", label: "Elemento" },
    { k: "g", label: "Sección", ph: "Documentos, Ropa, Tecnología, Varios…" }
  ];
  const addCheck = view.querySelector("[data-add-check]");
  if (addCheck) addCheck.onclick = () => openForm({
    title: "Añadir a la checklist", fields: checkFields(),
    onSave: v => state.checklist.push({ id: uid(), g: v.g || "Varios", text: v.text, done: false })
  });
  view.querySelectorAll("[data-edit-check]").forEach(b => b.onclick = () => {
    const c = state.checklist.find(x => x.id === b.dataset.editCheck);
    openForm({
      title: "Editar elemento", fields: checkFields(), values: c,
      onSave: v => { c.text = v.text; c.g = v.g || "Varios"; },
      onDelete: () => { state.checklist = state.checklist.filter(x => x.id !== c.id); }
    });
  });
}

function stopFields() {
  return [
    { k: "time", label: "Hora", type: "time" },
    { k: "title", label: "Qué", ph: "Tower Bridge, British Museum…" },
    { k: "place", label: "Dónde / metro", ph: "Tower Hill, South Kensington…" },
    { k: "maps", label: "Enlace de Maps", type: "url" },
    { k: "notes", label: "Notas", type: "textarea", ph: "Entradas, duración, consejos…" }
  ];
}

function openLightbox(src, caption) {
  const el = document.createElement("div");
  el.className = "lightbox";
  el.innerHTML = `<button class="lb-close" aria-label="Cerrar">✕</button><img src="${esc(src)}" alt="${esc(caption || "")}">${caption ? `<div class="lb-cap">${esc(caption)}</div>` : ""}`;
  el.onclick = () => el.remove();
  document.body.appendChild(el);
}

/* ---------- Service worker ---------- */
if ("serviceWorker" in navigator) {
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    location.reload();
  });
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {}));
}

render();
fetchWeather();
fetchFx();
