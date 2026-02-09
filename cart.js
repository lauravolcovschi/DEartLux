document.getElementById("year").textContent = new Date().getFullYear();

const cartArea = document.getElementById("cartArea");
const totalEl = document.getElementById("totalEl");

function renderCart() {
  const cart = getCart();
  const items = Object.entries(cart);

  if (items.length === 0) {
    cartArea.innerHTML = `<div class="muted">Coșul este gol. <a href="shop.html">Mergi la Magazin</a></div>`;
    totalEl.textContent = money(0);
    updateCartBadges();
    fillContactBlocks();
    return;
  }

  cartArea.innerHTML = `
    <table class="table">
      <thead>
        <tr>
          <th>Produs</th>
          <th>Cantitate</th>
          <th>Preț</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${items.map(([id,qty])=>{
          const p = DEARTLUX_PRODUCTS.find(x=>x.id===id);
          if (!p) return "";
          return `
            <tr>
              <td><strong>${p.name}</strong><div class="muted">${p.category}</div></td>
              <td>
                <button class="btn btn--ghost btn--small" data-dec="${id}">−</button>
                <strong style="margin:0 8px">${qty}</strong>
                <button class="btn btn--ghost btn--small" data-inc="${id}">+</button>
              </td>
              <td><strong>${money(p.price * qty)}</strong></td>
              <td><button class="btn btn--ghost btn--small" data-del="${id}">Șterge</button></td>
            </tr>`;
        }).join("")}
      </tbody>
    </table>
  `;

  totalEl.textContent = money(cartTotal(cart));
  updateCartBadges();
  fillContactBlocks();

  cartArea.querySelectorAll("[data-inc]").forEach(b=>b.addEventListener("click", ()=>{
    const cart = getCart();
    cart[b.dataset.inc] = (cart[b.dataset.inc]||0)+1;
    saveCart(cart);
    renderCart();
  }));

  cartArea.querySelectorAll("[data-dec]").forEach(b=>b.addEventListener("click", ()=>{
    const cart = getCart();
    cart[b.dataset.dec] = (cart[b.dataset.dec]||0)-1;
    if (cart[b.dataset.dec] <= 0) delete cart[b.dataset.dec];
    saveCart(cart);
    renderCart();
  }));

  cartArea.querySelectorAll("[data-del]").forEach(b=>b.addEventListener("click", ()=>{
    const cart = getCart();
    delete cart[b.dataset.del];
    saveCart(cart);
    renderCart();
  }));
}

renderCart();
