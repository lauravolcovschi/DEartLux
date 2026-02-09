document.getElementById("year").textContent = new Date().getFullYear();

const summary = document.getElementById("summary");
const sumTotal = document.getElementById("sumTotal");
const form = document.getElementById("checkoutForm");

function renderSummary() {
  const cart = getCart();
  const items = Object.entries(cart);

  if (items.length === 0) {
    summary.innerHTML = `<div class="muted">Coșul este gol. <a href="shop.html">Mergi la Magazin</a></div>`;
    sumTotal.textContent = money(0);
    return;
  }

  summary.innerHTML = items.map(([id,qty])=>{
    const p = DEARTLUX_PRODUCTS.find(x=>x.id===id);
    if (!p) return "";
    return `<div style="display:flex;justify-content:space-between;margin-bottom:8px;gap:10px">
      <div><strong>${p.name}</strong> <span class="muted">x${qty}</span></div>
      <div><strong>${money(p.price*qty)}</strong></div>
    </div>`;
  }).join("");

  sumTotal.textContent = money(cartTotal(cart));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const cart = getCart();
  if (cartCount(cart) === 0) return alert("Coșul este gol!");

  const data = Object.fromEntries(new FormData(form).entries());
  const total = money(cartTotal(cart));

  alert(
    `Comandă DEMO plasată!\n\n` +
    `Nume: ${data.name}\nTelefon: ${data.phone}\nEmail: ${data.email}\n` +
    `Oraș: ${data.city}\nAdresă: ${data.address}\n` +
    `Plată: ${data.payment}\n\nTotal: ${total}\n\n` +
    `Contact magazin: ${DEARTLUX_INFO.email}`
  );

  saveCart({});
  updateCartBadges();
  location.href = "index.html";
});

renderSummary();
updateCartBadges();
fillContactBlocks();
