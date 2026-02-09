document.getElementById("year").textContent = new Date().getFullYear();

const params = new URLSearchParams(location.search);
const id = params.get("id");

const p = window.DEARTLUX_PRODUCTS.find(x => x.id === id);

if (!p) {
  document.querySelector("main").innerHTML = `
    <div class="container section">
      <h2>Produs inexistent</h2>
      <a href="shop.html" class="btn btn--primary">Înapoi la Magazin</a>
    </div>`;
} else {
  document.getElementById("pName").textContent = p.name;
  document.getElementById("pCat").textContent = p.category;
  document.getElementById("pPrice").textContent = money(p.price);
  document.getElementById("pDesc").textContent = p.description;

  const gallery = document.getElementById("gallery");
  gallery.innerHTML = p.images.map(src => `<img src="${src}" alt="${p.name}">`).join("");

  document.getElementById("addBtn").addEventListener("click", () => {
    addToCart(p.id, 1);
    alert("Adăugat în coș!");
  });

  updateCartBadges();
  fillContactBlocks();
}
