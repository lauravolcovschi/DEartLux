// products.js

window.DEARTLUX_INFO = {
  brand: "DEartLux",
  email: "volcovschilaura@gmail.com",
  phone: "+37378443428",
  city: "Chișinău",
  country: "Moldova",
  address: "Satul Ivanovca Nouă, raionul Cimișlia",
  workHours: "L–V 09:00–18:00",
  instagram: "https://www.instagram.com/lay.raaao.__?igsh=MjloenowM2YybDFn&utm_source=qr",
  shipping: "Livrare în 1–3 zile",
  about:
    "DEartLux este un magazin online cu produse alese pentru un stil modern și elegant. Ne concentrăm pe calitate, detalii și o experiență simplă de cumpărare. Produsele sunt selectate cu grijă pentru a aduce un plus de rafinament în casa ta sau pentru a deveni cadouri memorabile."
};

window.DEARTLUX_PRODUCTS = [
  {
    id: "p1",
    name: "Vază Elegantă",
    price: 390,
    category: "Decor",
    short: "Accesoriu premium pentru casă.",
    description: "Vază elegantă pentru decor modern. Potrivită pentru living, birou sau cadou.",
    images: [
      "https://picsum.photos/seed/vaza1/900/700",
      "https://picsum.photos/seed/vaza2/900/700",
      "https://picsum.photos/seed/vaza3/900/700"
    ]
  },
  {
    id: "p2",
    name: "Tablou Minimalist",
    price: 890,
    category: "Artă",
    short: "Design modern, impact vizual.",
    description: "Tablou minimalist ideal pentru spații elegante. Print de calitate, culori echilibrate.",
    images: [
      "https://picsum.photos/seed/tablou1/900/700",
      "https://picsum.photos/seed/tablou2/900/700",
      "https://picsum.photos/seed/tablou3/900/700"
    ]
  },
  {
    id: "p3",
    name: "Set Lumânări Premium",
    price: 240,
    category: "Cadouri",
    short: "Atmosferă caldă, parfum discret.",
    description: "Set lumânări premium, perfecte pentru relaxare sau cadou. Ambalaj elegant.",
    images: [
      "https://picsum.photos/seed/lumanari1/900/700",
      "https://picsum.photos/seed/lumanari2/900/700",
      "https://picsum.photos/seed/lumanari3/900/700"
    ]
  },
  {
    id: "p4",
    name: "Ceas de Perete Modern",
    price: 520,
    category: "Decor",
    short: "Simplu și rafinat.",
    description: "Ceas modern pentru perete. Se potrivește în bucătărie, living sau birou.",
    images: [
      "https://picsum.photos/seed/ceas1/900/700",
      "https://picsum.photos/seed/ceas2/900/700",
      "https://picsum.photos/seed/ceas3/900/700"
    ]
  }
];

window.money = (n) => `${n} MDL`;

window.getCart = () => {
  try { return JSON.parse(localStorage.getItem("deartlux_cart")) || {}; }
  catch { return {}; }
};

window.saveCart = (cart) => localStorage.setItem("deartlux_cart", JSON.stringify(cart));

window.cartCount = (cart) => Object.values(cart).reduce((a,b)=>a+b,0);

window.cartTotal = (cart) => {
  return Object.entries(cart).reduce((sum,[id,qty])=>{
    const p = window.DEARTLUX_PRODUCTS.find(x=>x.id===id);
    return sum + (p ? p.price * qty : 0);
  },0);
};

window.addToCart = (id, qty=1) => {
  const cart = window.getCart();
  cart[id] = (cart[id] || 0) + qty;
  window.saveCart(cart);
  window.updateCartBadges?.();
};

window.updateCartBadges = () => {
  const cart = window.getCart();
  const el = document.getElementById("cartCount");
  if (el) el.textContent = window.cartCount(cart);
};

window.fillContactBlocks = () => {
  const i = window.DEARTLUX_INFO;
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set("cEmail", i.email);
  set("cPhone", i.phone);
  set("cCity", `${i.city}, ${i.country}`);
  set("cAddress", i.address);
  set("cHours", i.workHours);
  set("cShip", i.shipping);

  const insta = document.getElementById("cInstagram");
  if (insta) insta.href = i.instagram;

  const about = document.getElementById("aboutText");
  if (about) about.textContent = i.about;
};
