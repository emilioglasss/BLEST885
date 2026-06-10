/* Blest Esquel — modelo de datos de la carta.
   Precio: número (único) o [{l:'1/2 Pinta', p:5000}, ...]
   badges: 'premiada' | 'pedido' | 'casa' | 'maridaje' | 'nuevo'
   star: aparece en Recomendados del Maestro Cervecero (copy emocional + maridaje)
*/
window.BLEST = (function () {
  // ---- Estrellas (Recomendados del Maestro Cervecero) ----
  const stars = [
    {
      id: "cabutia",
      name: "Cabutia Fondue",
      tag: "El plato insignia de Blest",
      story:
        "Una calabaza entera, ahuecada y horneada lento, rebosante de queso fundido donde se sumergen salchicha parrillera, vacío, pollo a la plancha, crutones y papas noisette. El plato que recorre las mesas de Esquel y que nadie se va sin probar.",
      price: 80000,
      serves: "Para compartir · 2 personas",
      badges: ["casa", "pedido"],
      pair: ["Bock", "Scotch Ale"],
      slot: "star-cabutia",
      ph: "Cabutia fondue — cenital, queso fundido",
    },
    {
      id: "asado",
      name: "Asado al Horno de Barro",
      tag: "El ritual patagónico del fuego",
      story:
        "Vacío de cocción lenta en horno de barro hasta que cada fibra se deshace en el tenedor, con papas rústicas doradas y verduras asadas al rescoldo. El sabor ahumado de la montaña, servido en tu mesa.",
      price: 40000,
      serves: "Plato principal",
      badges: ["casa"],
      pair: ["Scotch Ale", "Bock"],
      slot: "star-asado",
      ph: "Vacío al horno de barro, papas rústicas",
    },
    {
      id: "dublin",
      name: "Dublin Patagónico",
      tag: "Inspirado en los pubs irlandeses",
      story:
        "Pan recién horneado relleno de un ragú de lomo braseado durante horas con queso parmesano fundido, acompañado de papas rústicas. El abrazo cervecero que cruza el océano y se cría en la Patagonia.",
      price: 39000,
      serves: "Plato principal",
      badges: ["maridaje"],
      pair: ["Cream Stout", "Black & Tan"],
      slot: "star-dublin",
      ph: "Dublin Patagónico — pan relleno de ragú",
    },
    {
      id: "picada-esp",
      name: "Picada Especial",
      tag: "Para compartir sin apuro",
      story:
        "Una tabla generosa de fiambres y quesos de la región, pasta de queso azul, escabeches caseros, salchicha alemana, salteado de ternera y un sinfín de bocados. La previa perfecta entre amigos, con la mesa llena.",
      price: [
        { l: "Para 3", p: 75000 },
        { l: "Para 6", p: 122000 },
      ],
      serves: "Para compartir · 3 a 6 personas",
      badges: ["pedido"],
      pair: ["Sampler Degustación", "Pilsen"],
      slot: "star-picada",
      ph: "Picada especial — tabla completa",
    },
  ];

  // ---- Cervezas (con palmarés) ----
  const beers = [
    { name: "Bock", desc: "Mejor Bock — South Beer Cup 2011", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: ["premiada"], award: "Oro 2011" },
    { name: "Scotch Ale", desc: "Medalla de bronce — South Beer Cup 2019", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: ["premiada"], award: "Bronce 2019" },
    { name: "Barley Wine", desc: "Medalla de plata — Copa América 2017", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Copa", p: 7000 }], badges: ["premiada"], award: "Plata 2017" },
    { name: "Pilsen", desc: "Nuestra primera cerveza, desde 1989", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: ["casa"] },
    { name: "IPA", desc: "Un increíble golpe de lúpulo", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Pinta", p: 7000 }], badges: [] },
    { name: "Neipa", desc: "La revolución de los lúpulos americanos", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Copa", p: 7000 }], badges: ["nuevo"] },
    { name: "Apa", desc: "American Pale Ale", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Pinta", p: 7000 }], badges: [] },
    { name: "Cream Stout", desc: "Nitro stout, cremosa y tostada", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: ["pedido"] },
    { name: "Honey", desc: "Hecha con miel orgánica", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: [] },
    { name: "Mexican Lager", desc: "Ligera, suave y refrescante", price: [{ l: "1/2 Pinta", p: 5000 }, { l: "Pinta", p: 6500 }], badges: [] },
    { name: "Framboise", desc: "Con frambuesas de El Bolsón", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Copa", p: 7000 }], badges: [] },
    { name: "Black & Tan", desc: "Stout + Scotch en un mismo vaso", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Pinta", p: 7000 }], badges: [] },
    { name: "Half & Half", desc: "Bock + Pilsen", price: [{ l: "1/2 Pinta", p: 5500 }, { l: "Pinta", p: 7000 }], badges: [] },
  ];
  const beerExtras = [
    { name: "Sampler Degustación", desc: "5 cervezas a elección para descubrir nuestro palmarés", price: 9200, badges: ["casa"] },
    { name: "Libre de Gluten", desc: "Cerveza sin T.A.C.C. — consultar disponible", price: 5500, badges: [] },
  ];

  // ---- Principales / Platos Patagónicos ----
  const mains = [
    { name: "Bife Ancho a la Pimienta", desc: "Bife ancho con salsa a la pimienta y mil hojas de papa.", price: 40000, badges: [] },
    { name: "Suprema Rellena", desc: "Muzzarella, zanahoria, morrón, salsa 4 quesos y puré de calabaza.", price: 39000, badges: [] },
    { name: "Mila Blest", desc: "Milanesa de ternera, salsa de tomate, mozzarella, emulsión de albahaca, mezclum, tomate y parmesano.", price: 34000, badges: ["pedido"] },
    { name: "Pescado de Mar", desc: "Pez gallo rebozado, salsa de limón, arroz con espinaca y verduras asadas.", price: 35000, badges: [] },
    { name: "Milanesa de Merluza", desc: "Con milhojas de papas.", price: 35000, badges: [] },
    { name: "Risotto de Hongos", desc: "Arroz, puerro, parmesano y hongos de pino.", price: 28000, badges: [] },
    { name: "Fajitas de Ternera", desc: "Salteado de ternera con verduras, guacamole y salsa picante.", price: 30000, badges: [] },
    { name: "Fajitas de Pollo", desc: "Salteado de pollo con verduras, guacamole y salsa casera.", price: 28000, badges: [] },
    { name: "Cabutia Fondue Vegetariana", desc: "Calabaza fondue con falafel, cherry, crutones, papas noisette y aros de cebolla.", price: 65000, badges: [] },
    { name: "Milanesa de Berenjena", desc: "Napolitana con mozzarella y pesto, ensalada de hojas verdes.", price: 25000, badges: [] },
    { name: "Pastel de Papas", desc: "Con carne de ternera picada.", price: 26000, badges: [] },
  ];

  // ---- Burgers ----
  const burgers = [
    { name: "Aby Fenix", desc: "Doble medallón, pan casero, bacon, cheddar, huevo frito y guacamole.", price: 30000, badges: ["pedido"] },
    { name: "Clásica Full", desc: "Medallón, cheddar, cebolla caramelizada, panceta, huevo y rúcula.", price: 30000, badges: [] },
    { name: "Honey Queen", desc: "Cebolla salteada en cerveza Honey, mozzarella, tomates secos y rúcula.", price: 27000, badges: ["maridaje"] },
    { name: "Ahumada", desc: "Queso y panceta ahumados, cebolla caramelizada.", price: 27000, badges: [] },
    { name: "De La Huerta", desc: "Provoleta, cherry confitado, rúcula y salsa de cebolla.", price: 27000, badges: [] },
    { name: "Tambo Viejo", desc: "Fontina, mozzarella, queso azul y dips de barbacoa.", price: 27000, badges: [] },
    { name: "Burger Hot", desc: "Pategrás, tomates asados, guacamole y salsa picante.", price: 27000, badges: [] },
    { name: "Quesarda", desc: "Queso sardo, tomates secos y aros de cebolla.", price: 27000, badges: [] },
    { name: "BBQ", desc: "Medallón adobado en barbacoa y queso ahumado.", price: 26000, badges: [] },
    { name: "Criolla", desc: "Queso crema con verdeo, mozzarella y salsa criolla.", price: 26000, badges: [] },
    { name: "Clásica", desc: "Jamón, queso, lechuga y tomate. Con papas fritas.", price: 27000, badges: [] },
    { name: "Veggie", desc: "Medallón veggie, tomates asados, espinaca, cebolla curada y huevo.", price: 25000, badges: [] },
    { name: "Mini Burgers", desc: "5 mini burgers con salsas.", price: 27000, badges: [] },
  ];

  // ---- Picadas ----
  const picadas = [
    { name: "Picada Cervecera", desc: "Para 2. Fiambres, quesos, manteca, papas fritas, bastones de mozzarella y nuggets.", price: 49000, badges: ["maridaje"] },
    { name: "Picada de Tapas", desc: "Para 2. Escabeches, cazuela de chorizos, albondiguitas en stout, nachos y más.", price: 49000, badges: [] },
    { name: "Picada Vegetariana", desc: "Quesos, aceitunas, falafel, buñuelos de acelga y brochettes de verduras.", price: 55000, badges: [] },
  ];

  // ---- Pizzas ----
  const pizzas = [
    { name: "Muzzarella", desc: "La base de todo, masa de la casa.", price: [{ l: "Chica", p: 25000 }, { l: "Grande", p: 36000 }], badges: ["pedido"] },
    { name: "Napolitana", desc: "Tomate, ajo, emulsión de albahaca y aceitunas verdes.", price: [{ l: "Chica", p: 27000 }, { l: "Grande", p: 40000 }], badges: [] },
    { name: "Bomba", desc: "Panceta ahumada, huevo frito y aceitunas negras.", price: [{ l: "Chica", p: 32000 }, { l: "Grande", p: 48000 }], badges: [] },
    { name: "Tosta", desc: "Jamón crudo, cherries, parmesano, rúcula y aceitunas.", price: [{ l: "Chica", p: 30000 }, { l: "Grande", p: 44000 }], badges: [] },
    { name: "Cuatro Quesos", desc: "Mozzarella, azul, provolone y parmesano.", price: [{ l: "Chica", p: 30000 }, { l: "Grande", p: 44000 }], badges: [] },
    { name: "La 24", desc: "Queso azul, peras salteadas en manteca y nueces.", price: [{ l: "Chica", p: 27000 }, { l: "Grande", p: 41000 }], badges: [] },
    { name: "Fugazza", desc: "Salteado de cebollas y aceitunas negras.", price: [{ l: "Chica", p: 27000 }, { l: "Grande", p: 41000 }], badges: [] },
    { name: "Calabresa", desc: "Cantimpalo, perejil y aceitunas negras.", price: [{ l: "Chica", p: 28000 }, { l: "Grande", p: 41000 }], badges: [] },
    { name: "Especial", desc: "Jamón cocido, morrones asados y aceitunas verdes.", price: [{ l: "Chica", p: 29000 }, { l: "Grande", p: 43000 }], badges: [] },
    { name: "Palmitos", desc: "Jamón, palmitos, salsa golf y aceitunas verdes.", price: [{ l: "Chica", p: 30000 }, { l: "Grande", p: 44000 }], badges: [] },
  ];

  // ---- Tapas & Snacks ----
  const tapas = [
    { name: "Fritas Blest", desc: "Con cheddar, panceta y verdeo.", price: 20000, badges: ["pedido"] },
    { name: "Nachos Blest", desc: "Con cheddar, guacamole y salsa picante.", price: 19000, badges: ["pedido"] },
    { name: "«La» Provoleta", desc: "Tremenda provoleta con rúcula y tomates secos.", price: 26000, badges: [] },
    { name: "Promo Frutos del Mar", desc: "Langostinos y rabas + 2 medias pintas a elección.", price: 37000, badges: ["maridaje"] },
    { name: "Rabas con 3 Salsas", desc: "Apanadas, con mayonesa, golf y picante.", price: 42000, badges: [] },
    { name: "Langostinos", desc: "Apanados con variedad de salsas.", price: 44000, badges: [] },
    { name: "Bruschettas Cerveceras", desc: "3 unidades surtidas, ideales para arrancar.", price: 26000, badges: [] },
    { name: "Almóndigas de Ternera", desc: "Con cebolla, morrones y cerveza Cream Stout.", price: 26000, badges: [] },
    { name: "Cazuela de Chorizos", desc: "Chorizos de cerdo a la pomarola.", price: 28000, badges: [] },
    { name: "Bastones de Mozzarella", desc: "Con mayonesa, picante y salsa golf.", price: 25000, badges: [] },
    { name: "Chicken Fingers", desc: "Tiras de pollo apanadas con salsas caseras.", price: 26000, badges: [] },
    { name: "Pancho Frankfurt", desc: "Pan casero, salchicha alemana, chucrut y parmesano.", price: 17000, badges: [] },
    { name: "Fritas Old School", desc: "Papas fritas en serio, como las de antes.", price: 14000, badges: [] },
  ];

  // ---- Sandwiches ----
  const sandwiches = [
    { name: "Lomo Potente", desc: "Lomo, queso azul, rúcula, panceta crocante. En pan de lomo.", price: 34000, badges: ["pedido"] },
    { name: "Milanesa «Ladie»", desc: "Cheddar, panceta, rúcula, cherries y huevo. En ciabatta.", price: 34000, badges: [] },
    { name: "Bondiola", desc: "Bondiola braseada, cebolla caramelizada y hojas verdes.", price: 34000, badges: [] },
    { name: "Lomo Clásico", desc: "Lomo, jamón, huevo, mozzarella, tomate y lechuga.", price: 31000, badges: [] },
    { name: "Granjero", desc: "Pollo a la plancha, tomate, huevo, rúcula y fontina.", price: 31000, badges: [] },
    { name: "Campero", desc: "Vacío desmenuzado, mozzarella, cebolla caramelizada y morrón.", price: 30000, badges: [] },
    { name: "Vegetariano", desc: "Berenjena, pategrás, verduras asadas y repollo curado.", price: 24000, badges: [] },
  ];

  // ---- Pastas ----
  const pastas = [
    { name: "Los Verdi con Langostinos", desc: "Fideos verdes con salsa de langostinos.", price: 26000, badges: [] },
    { name: "Tamaña Lasaña", desc: "Acelga, cebolla, mozzarella y jamón. Bolognesa y blanca.", price: 29000, badges: [] },
    { name: "Sorrentinos", desc: "Rellenos de jamón y queso con salsa rosa.", price: 25000, badges: [] },
    { name: "Raviolones", desc: "Rellenos de acelga con salsa de 4 quesos.", price: 25000, badges: [] },
  ];

  // ---- Ensaladas ----
  const salads = [
    { name: "Crocante", desc: "Queso azul, rúcula, peras salteadas y almendras tostadas.", price: 22000, badges: [] },
    { name: "Caesar Salad", desc: "Pollo, croutons, parmesano, lechuga y aderezo caesar.", price: 26000, badges: [] },
    { name: "Rechicken", desc: "Espinaca, remolacha, repollo, pollo, huevo poché y semillas.", price: 22000, badges: [] },
    { name: "Mediterránea", desc: "Rúcula, cherries, parmesano y aceitunas negras.", price: 22000, badges: [] },
    { name: "Lady Di", desc: "Zanahoria, choclo, quinoa, cherry, palta y huevo poché.", price: 22000, badges: [] },
  ];

  // ---- Tragos & Bar ----
  const drinks = [
    { name: "Negroni", desc: "Gin, Campari, Vermouth Rosso.", price: 8500, badges: [] },
    { name: "Gancia Batido", desc: "Con limón y azúcar.", price: 8000, badges: [] },
    { name: "Fernet con Cola", desc: "El clásico de siempre.", price: 8000, badges: ["pedido"] },
    { name: "Malibu Punch", desc: "Malibu con jugo de naranja.", price: 9500, badges: [] },
    { name: "Cuba Libre", desc: "Ron Havana con Coca-Cola.", price: 9000, badges: [] },
    { name: "Jagermeister", desc: "Con Speed o solo.", price: [{ l: "c/ Speed", p: 15000 }, { l: "Solo", p: 10000 }], badges: [] },
    { name: "Gin Tonic Monkey 47", desc: "Premium, con frutos a elección.", price: 31000, badges: [] },
    { name: "Tequila José Cuervo", desc: "Shot o con limón.", price: 16000, badges: [] },
  ];

  // ---- Postres ----
  const desserts = [
    { name: "Cheesecake de Frutos Rojos", desc: "Crema, queso crema, vainilla y frutos rojos.", price: 14000, badges: ["pedido"] },
    { name: "Brownie", desc: "De chocolate con helado de crema americana.", price: 17000, badges: [] },
    { name: "Crumble de Manzana", desc: "Con helado de crema americana.", price: 17000, badges: [] },
    { name: "Copa Blest", desc: "Frutos rojos con helado de crema americana.", price: 17000, badges: ["casa"] },
    { name: "Tiramisú", desc: "Clásico, con vainillas caseras.", price: 15000, badges: [] },
    { name: "Postre de Limón", desc: "Vainillas caseras y crema de limón.", price: 15000, badges: [] },
    { name: "Mousse de Chocolate", desc: "Con virutas de chocolate blanco.", price: 16000, badges: [] },
    { name: "Flan Casero", desc: "Con dulce de leche y crema.", price: 14000, badges: [] },
    { name: "Postre Oreo", desc: "Crema, galletitas Oreo y dulce de leche.", price: 14000, badges: [] },
  ];

  // ---- Secciones (orden y agrupación por jerarquía) ----
  const sections = [
    { id: "cervezas", label: "Cervezas Artesanales", kicker: "Elaboradas desde 1989", items: beers, layout: "beer", extras: beerExtras },
    { id: "platos", label: "Platos Patagónicos", kicker: "De la montaña a la mesa", items: mains, layout: "card" },
    { id: "burgers", label: "Burgers Gourmet", kicker: "Carne, fuego y pan casero", items: burgers, layout: "row" },
    { id: "picadas", label: "Picadas para Compartir", kicker: "La mesa llena, sin apuro", items: picadas, layout: "card" },
    { id: "pizzas", label: "Pizzas", kicker: "Masa de la casa, horno de leña", items: pizzas, layout: "row" },
    { id: "tapas", label: "Tapas & Snacks", kicker: "Para picar entre cervezas", items: tapas, layout: "row" },
    { id: "sandwiches", label: "Sándwiches", kicker: "En pan casero", items: sandwiches, layout: "row" },
    { id: "pastas", label: "Pastas", kicker: "Caseras, amasadas a diario", items: pastas, layout: "row" },
    { id: "ensaladas", label: "Ensaladas", kicker: "Frescas y de la huerta", items: salads, layout: "row" },
    { id: "tragos", label: "Tragos & Bar", kicker: "Coctelería de montaña", items: drinks, layout: "row" },
    { id: "postres", label: "Postres", kicker: "El final perfecto", items: desserts, layout: "card" },
  ];

  return { stars, sections, beers };
})();
