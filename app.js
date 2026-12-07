const companias = {
  "federacion-patronal": {
    nombre: "Federación Patronal", logo: "28665.webp", ancho: 242, alto: 64, vehiculo: true,
    whatsapp: "https://wa.me/5492214290200",
    telefonos: [["Argentina", "0800 222 0022", "08002220022"], ["Países limítrofes", "54 351 485 8321", "+543514858321"]]
  },
  allianz: {
    whatsapp: "https://wa.me/5491158367181",
    nombre: "Allianz", logo: "592eb.webp", ancho: 143, alto: 35, hogar: true,
    iphone: "https://apps.apple.com/ar/app/allianz-mobile-asegurados/id945694768",
    android: "https://play.google.com/store/apps/details?id=ar.com.allianz.mobile.asegurados.activity&hl=es",
    telefonos: [["", "0800-888-24337", "080088824337"], ["", "(011) 4835-8244", "+541148358244"]]
  },
  "mercantil-andina": {
    whatsapp: "https://wa.me/5491161656262",
    nombre: "Mercantil Andina", logo: "3c26d.webp", ancho: 260, alto: 61, hogar: true, vehiculo: true,
    iphone: "https://apps.apple.com/ar/app/ma-m%C3%B3vil/id1055740055",
    android: "https://play.google.com/store/apps/details?id=com.ma.movil&hl=es_419",
    telefonos: [["", "0800 777 2634", "08007772634"]]
  },
  rivadavia: {
    whatsapp: "https://api.whatsapp.com/send/?phone=5491139898000&text=Hola+Riva&type=phone_number&app_absent=0",
    nombre: "Rivadavia", logo: "bc491.webp", ancho: 260, alto: 109, hogar: true, vehiculo: true,
    iphone: "https://apps.apple.com/ar/app/rivadavia-seguros/id6469643651",
    android: "https://play.google.com/store/apps/details?id=com.rivadavia.asegurados_rivadavia",
    telefonos: [["Argentina", "0800 666 6789", "08006666789"], ["Países limítrofes", "54 351 485 8321", "+543514858321"]]
  },
  sancor: {
    nombre: "Sancor Seguros", logo: "sancor.svg", ancho: 153, alto: 153, vehiculo: true,
    whatsapp: "https://wa.me/5493493510404",
    iphone: "https://apps.apple.com/ar/app/sancor-seguros/id1247998016",
    android: "https://play.google.com/store/apps/details?hl=es_AR&id=com.sancor.cliente",
    telefonos: [["", "0800 333 2766", "08003332766"]]
  },
  rus: {
    nombre: "Río Uruguay Seguros", logo: "rus.svg", ancho: 176, alto: 51, vehiculo: true,
    whatsapp: "https://api.whatsapp.com/send/?phone=5493442657777&text&type=phone_number&app_absent=0",
    iphone: "https://apps.apple.com/ar/app/rus-movil/id1135893861",
    android: "https://play.google.com/store/apps/details?hl=es&id=rus.movil",
    telefonos: [["", "0800 444 1441", "08004441441"]]
  },
  atm: {
    nombre: "ATM", logo: "033bc.webp", ancho: 110, alto: 110, vehiculo: true,
    iphone: "https://apps.apple.com/ar/app/atm-seguros/id1433020350",
    android: "https://play.google.com/store/apps/details?id=dibi.atmseguros&hl=es_AR",
    telefonos: [["Argentina", "0800 345 1240", "08003451240"], ["Países limítrofes", "54 0351 4858 321", "+543514858321"]]
  }
};

const inicio = document.querySelector("#inicio");
const selector = document.querySelector("#companias");
const ficha = document.querySelector("#ficha");

function imagen(archivo, ancho, alto, alt = "") {
  return '<img src="assets/' + archivo + '" width="' + ancho + '" height="' + alto + '" alt="' + alt + '">';
}

function enlaceApp(url, icono, tamano, texto) {
  return '<a class="boton app" href="' + url + '" target="_blank" rel="noopener noreferrer">' +
    imagen(icono, tamano, tamano) + '<span>' + texto + '</span></a>';
}

function renderizarFicha(compania, ruta) {
  const canalChat = compania.whatsapp;
  const chatbot = canalChat
    ? enlaceApp(canalChat, "2d6ee.webp", 46, "Comunicate<br>con el ChatBot")
    : "";
  const tiendas = compania.iphone
    ? enlaceApp(compania.iphone, "62c95.webp", 54, "Descargá la app para iPhone.") +
      enlaceApp(compania.android, "037e3.webp", 66, "Descargá la app para Android.")
    : "";
  const accesos = (chatbot ? '<div class="canal">' + chatbot + '</div>' : '') +
    (tiendas ? '<div class="tiendas">' + tiendas + '</div>' : '');
  const logo = imagen(compania.logo, compania.ancho, compania.alto, compania.nombre);
  const telefonos = compania.telefonos.map(([zona, numero, destino]) =>
    '<li>' + (zona ? '<span class="zona">' + zona + '</span>' : '') +
    '<a class="boton telefono" href="tel:' + destino + '">' + imagen("90d96.webp", 22, 23) +
    numero + '</a></li>'
  ).join("");

  ficha.dataset.compania = ruta;
  ficha.innerHTML = '<header><div class="marca">' +
    logo +
    '</div><h1 id="titulo-ficha" tabindex="-1">Accedé a tus pólizas.</h1>' +
    (compania.vehiculo ? '<p>+ Además podés solicitar<br>asistencia mecánica.</p>' : '') +
    '</header><div class="contenido"><div class="accesos">' + accesos +
    '</div><section class="emergencias" aria-labelledby="titulo-emergencias"><h2 id="titulo-emergencias">' +
    (compania.vehiculo ? imagen("51c4d.webp", 65, 37) : '') +
    (compania.hogar ? imagen("575fb.webp", 33, 31) : '') +
    'Emergencias</h2><ul>' + telefonos + '</ul></section></div>' +
    '<footer><a href="#companias" aria-label="Volver a las compañías">' +
    imagen("4fed5.webp", 45, 46) + '</a></footer>';
}

function mostrarPantalla(enfocar) {
  const ruta = location.hash.slice(1);
  const compania = Object.hasOwn(companias, ruta) ? companias[ruta] : null;
  const pantalla = compania ? ficha : ruta === "companias" ? selector : inicio;
  if (compania) renderizarFicha(compania, ruta);
  for (const seccion of [inicio, selector, ficha]) seccion.hidden = seccion !== pantalla;
  if (pantalla === selector) selector.querySelector("details").open = false;
  document.title = compania ? compania.nombre + " | GHB Seguros" : "GHB Seguros | Encontrá tu compañía";
  if (enfocar) {
    window.scrollTo(0, 0);
    pantalla.querySelector("h1").focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => mostrarPantalla(true));
mostrarPantalla(false);
