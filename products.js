const PRODUCTS = [
  {
    id: 1,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 1499,
    oldPrice: 1899,
    rating: 4.8,
    reviews: 342,
    badge: "BESTSELLER",
    badgeColor: "gold",
    desc: "Flagowe słuchawki Sony z aktywną redukcją szumów nowej generacji. 30h pracy na baterii, mikrofony beamforming AI, składana konstrukcja.",
    specs: [
      { label: "Czas pracy", value: "30 godzin" },
      { label: "Łączność",   value: "Bluetooth 5.2" },
      { label: "ANC",        value: "Tak – wielowarstwowy" },
      { label: "Waga",       value: "250g" },
      { label: "Kolor",      value: "Czarny / Biały" },
    ],
    emoji: "🎧",
    color: "#4d7cfe",
  },
  {
    id: 2,
    name: "Samsung Galaxy Tab S9",
    category: "Tablety",
    price: 2999,
    oldPrice: null,
    rating: 4.6,
    reviews: 187,
    badge: "NOWOŚĆ",
    badgeColor: "blue",
    desc: "11-calowy tablet z ekranem Dynamic AMOLED 2X 120Hz, procesorem Snapdragon 8 Gen 2 i rysikiem S Pen w zestawie.",
    specs: [
      { label: "Ekran",     value: "11\" AMOLED 120Hz" },
      { label: "Procesor",  value: "Snapdragon 8 Gen 2" },
      { label: "RAM / ROM", value: "8GB / 128GB" },
      { label: "Bateria",   value: "8400 mAh" },
      { label: "System",    value: "Android 13 / One UI" },
    ],
    emoji: "📱",
    color: "#4d7cfe",
  },
  {
    id: 3,
    name: "Apple MacBook Air M3",
    category: "Laptopy",
    price: 5999,
    oldPrice: 6499,
    rating: 4.9,
    reviews: 512,
    badge: "TOP",
    badgeColor: "accent",
    desc: "Najcieńszy laptop Apple z chipem M3. Ekran Liquid Retina 13.6\", 18h pracy na baterii, MagSafe 3, brak wentylatora.",
    specs: [
      { label: "Procesor", value: "Apple M3 (8-core)" },
      { label: "RAM",      value: "8 / 16 / 24 GB" },
      { label: "Ekran",    value: "13.6\" Liquid Retina" },
      { label: "Bateria",  value: "18 godzin" },
      { label: "Waga",     value: "1.24 kg" },
    ],
    emoji: "💻",
    color: "#e8354a",
  },
  {
    id: 4,
    name: "LG OLED C3 55\"",
    category: "Telewizory",
    price: 4299,
    oldPrice: 5199,
    rating: 4.7,
    reviews: 228,
    badge: "PROMOCJA",
    badgeColor: "accent",
    desc: "55-calowy telewizor OLED z procesorem α9 Gen6 AI. Idealny czarny, Dolby Vision IQ, Dolby Atmos, 4x HDMI 2.1, G-Sync.",
    specs: [
      { label: "Przekątna",    value: "55 cali" },
      { label: "Panel",        value: "OLED evo" },
      { label: "Rozdzielczość",value: "4K 120Hz" },
      { label: "HDR",          value: "Dolby Vision, HDR10" },
      { label: "Smart TV",     value: "webOS 23" },
    ],
    emoji: "📺",
    color: "#9c59d1",
  },
  {
    id: 5,
    name: "Logitech MX Master 3S",
    category: "Akcesoria",
    price: 449,
    oldPrice: null,
    rating: 4.8,
    reviews: 891,
    badge: null,
    badgeColor: null,
    desc: "Ergonomiczna mysz bezprzewodowa z kółkiem MagSpeed, 8000 DPI, cicha klawiatura, ładowanie USB-C, 70 dni na baterii.",
    specs: [
      { label: "DPI",       value: "200–8000" },
      { label: "Łączność",  value: "Bolt USB / Bluetooth" },
      { label: "Bateria",   value: "70 dni" },
      { label: "Przyciski", value: "7 programowalnych" },
      { label: "Waga",      value: "141g" },
    ],
    emoji: "🖱️",
    color: "#4d7cfe",
  },
  {
    id: 6,
    name: "DJI Mini 4 Pro",
    category: "Drony",
    price: 3799,
    oldPrice: null,
    rating: 4.9,
    reviews: 143,
    badge: "NOWOŚĆ",
    badgeColor: "blue",
    desc: "Dron poniżej 249g z kamerą 4K/60fps, 34 min lotu, omijanie przeszkód w 360°, inteligentne tryby filmowania.",
    specs: [
      { label: "Kamera",       value: "4K/60fps HDR" },
      { label: "Czas lotu",    value: "34 minuty" },
      { label: "Zasięg",       value: "20 km" },
      { label: "Waga",         value: "249g" },
      { label: "Stabilizacja", value: "3-osiowy gimbal" },
    ],
    emoji: "🚁",
    color: "#f5a623",
  },
  {
    id: 7,
    name: "Keychron Q1 Pro",
    category: "Akcesoria",
    price: 699,
    oldPrice: 849,
    rating: 4.7,
    reviews: 267,
    badge: null,
    badgeColor: null,
    desc: "Mechaniczna klawiatura 75% z aluminiową obudową, hot-swap przełączniki, Bluetooth 5.1 + USB-C, RGB podświetlenie.",
    specs: [
      { label: "Układ",        value: "75% (84 klawisze)" },
      { label: "Przełączniki", value: "Gateron G Pro (hot-swap)" },
      { label: "Łączność",     value: "Bluetooth 5.1 / USB-C" },
      { label: "RGB",          value: "Tak – per-key" },
      { label: "Obudowa",      value: "Aluminium CNC" },
    ],
    emoji: "⌨️",
    color: "#5cb85c",
  },
  {
    id: 8,
    name: "GoPro HERO12 Black",
    category: "Kamery",
    price: 1799,
    oldPrice: 2099,
    rating: 4.6,
    reviews: 319,
    badge: "PROMOCJA",
    badgeColor: "accent",
    desc: "Kamera sportowa z HyperSmooth 6.0, nagrywanie 5.3K/60fps, wodoodporność do 10m bez obudowy, Wi-Fi 6.",
    specs: [
      { label: "Rozdzielczość", value: "5.3K / 60fps" },
      { label: "Stabilizacja",  value: "HyperSmooth 6.0" },
      { label: "Wodoodporność", value: "10m bez obudowy" },
      { label: "Bateria",       value: "Enduro – 2.5h" },
      { label: "Łączność",      value: "Wi-Fi 6 + BT 5.0" },
    ],
    emoji: "📷",
    color: "#e8354a",
  },
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.badge);
}

function formatPrice(n) {
  return n.toLocaleString("pl-PL") + " zł";
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += "★";
    else if (i === full && half) stars += "½";
    else stars += "☆";
  }
  return stars;
}
