const products = window.DEARTLUX_PRODUCTS;

document.getElementById("year").textContent = new Date().getFullYear();

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const categorySelect = document.getElementById("categorySelect");

function fillCategories() {
  const cats = Array.from(new Set(products.map(p => p.category)));
  cats.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categorySelect.appendChild(opt);
  });
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;
  const cat = categorySelect.value;

  let list = products.filter(p => {
    const matchQ = p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchCat = (cat === "all") || (p.category === cat);
    return matchQ && matchCat;
  });

  if (sort === "priceAsc") list.sort((a,b)=>a.price-b.price);
  if (sort === "priceDesc") list.sort((a,b)=>b.price-a.price);

  grid.innerHTML = list.map(p => `
    <article class="card">
      <img class="thumb-img" src="${p.images[0]}" alt="${p.name}">
      <div>
        <h3 style="margin:0 0 4px">${p.name}</h3>
        <div class="muted">${p.category} • ${p.short}</div>
      </div>
      <div class="price-row">
        <div class="price">${money(p.price)}</div>
        <div style="display:flex;gap:8px">
          <a class="btn btn--ghost btn--small" href="product.html?id=${p.id}">Detalii</a>
          <button class="btn btn--primary btn--small" data-add="${p.id}">+ Coș</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-add]").forEach(btn=>{
    btn.addEventListener("click", ()=> {
      addToCart(btn.dataset.add, 1);
      alert("Adăugat în coș!");
    });
  });
}

fillCategories();
render();
updateCartBadges();
fillContactBlocks();

searchInput.addEventListener("input", render);
sortSelect.addEventListener("change", render);
categorySelect.addEventListener("change", render);
