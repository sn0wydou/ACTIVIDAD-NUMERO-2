const skins = [
  {
    id_skin: 1001,
    nombre_skin: "Dragon Shadow",
    tipo_arma: "AWP",
    categoria: "Arma",
    rareza: "Legendaria",
    estado: "Poco usada",
    precio: 85000.50,
    disponible: true,
    vendedor: "PlayerX",
    coleccion: "Operación Nocturna",
    imagen_url: "dragon_shadow.png",
    icon: "🐉",
    colors: ["#ffb000", "#ff496a"]
  },
  {
    id_skin: 1002,
    nombre_skin: "Neon Phantom",
    tipo_arma: "AK-47",
    categoria: "Arma",
    rareza: "Épica",
    estado: "Nueva",
    precio: 42000,
    disponible: true,
    vendedor: "NovaRush",
    coleccion: "Cyber Arena",
    imagen_url: "neon_phantom.png",
    icon: "⚡",
    colors: ["#6c5cff", "#00d4ff"]
  },
  {
    id_skin: 1003,
    nombre_skin: "Crimson Fang",
    tipo_arma: "Cuchillo",
    categoria: "Cuchillo",
    rareza: "Exclusiva",
    estado: "Probada en campo",
    precio: 120000,
    disponible: true,
    vendedor: "BladeKing",
    coleccion: "Furia Roja",
    imagen_url: "crimson_fang.png",
    icon: "🔪",
    colors: ["#ff2d55", "#1d2746"]
  },
  {
    id_skin: 1004,
    nombre_skin: "Toxic Pulse",
    tipo_arma: "M4A1-S",
    categoria: "Arma",
    rareza: "Rara",
    estado: "Bastante usada",
    precio: 18500.75,
    disponible: true,
    vendedor: "EcoFrag",
    coleccion: "Laboratorio Verde",
    imagen_url: "toxic_pulse.png",
    icon: "☣️",
    colors: ["#35d07f", "#0c1020"]
  },
  {
    id_skin: 1005,
    nombre_skin: "Golden Riot",
    tipo_arma: "Glock",
    categoria: "Arma",
    rareza: "Épica",
    estado: "Nueva",
    precio: 27500,
    disponible: true,
    vendedor: "RushB",
    coleccion: "Golden Squad",
    imagen_url: "golden_riot.png",
    icon: "🏆",
    colors: ["#ffd166", "#f77f00"]
  },
  {
    id_skin: 1006,
    nombre_skin: "Shadow Gloves",
    tipo_arma: "Guantes",
    categoria: "Guantes",
    rareza: "Legendaria",
    estado: "Poco usada",
    precio: 99000,
    disponible: false,
    vendedor: "SilentAim",
    coleccion: "Operación Nocturna",
    imagen_url: "shadow_gloves.png",
    icon: "🧤",
    colors: ["#22223b", "#6c5cff"]
  }
];

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const filterArma = document.getElementById("filterArma");
const filterRareza = document.getElementById("filterRareza");
const filterEstado = document.getElementById("filterEstado");
const cartPanel = document.getElementById("cartPanel");
const btnCarrito = document.getElementById("btnCarrito");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
const detalle = document.getElementById("detalle");
const detailTitle = document.getElementById("detailTitle");
const detailContent = document.getElementById("detailContent");
const closeDetail = document.getElementById("closeDetail");
const btnRegistro = document.getElementById("btnRegistro");
const checkoutBtn = document.getElementById("checkoutBtn");

document.getElementById("statProductos").textContent = skins.length;

function formatMoney(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2
  }).format(value);
}

function fillSelect(select, values) {
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

fillSelect(filterArma, [...new Set(skins.map(s => s.tipo_arma))]);
fillSelect(filterRareza, [...new Set(skins.map(s => s.rareza))]);
fillSelect(filterEstado, [...new Set(skins.map(s => s.estado))]);

function renderProducts() {
  const text = searchInput.value.toLowerCase();
  const arma = filterArma.value;
  const rareza = filterRareza.value;
  const estado = filterEstado.value;

  const filtered = skins.filter(skin => {
    const matchesText =
      skin.nombre_skin.toLowerCase().includes(text) ||
      skin.tipo_arma.toLowerCase().includes(text) ||
      skin.coleccion.toLowerCase().includes(text);

    const matchesArma = arma === "Todas" || skin.tipo_arma === arma;
    const matchesRareza = rareza === "Todas" || skin.rareza === rareza;
    const matchesEstado = estado === "Todas" || skin.estado === estado;

    return matchesText && matchesArma && matchesRareza && matchesEstado;
  });

  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<p class="hint">No se encontraron skins con esos filtros.</p>`;
    return;
  }

  filtered.forEach(skin => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="skin-art" style="--c1:${skin.colors[0]}; --c2:${skin.colors[1]}">${skin.icon}</div>
      <div class="product-body">
        <div class="badges">
          <span class="badge">ID ${skin.id_skin}</span>
          <span class="badge">${skin.rareza}</span>
          <span class="badge">${skin.estado}</span>
        </div>
        <h3>${skin.nombre_skin}</h3>
        <p class="hint">${skin.tipo_arma} · ${skin.coleccion}</p>
        <div class="price-row">
          <span class="price">${formatMoney(skin.precio)}</span>
          <span class="badge">${skin.disponible ? "Disponible" : "No disponible"}</span>
        </div>
        <div class="card-actions">
          <button class="secondary" onclick="showDetail(${skin.id_skin})">Ver detalle</button>
          <button class="primary" onclick="addToCart(${skin.id_skin})" ${!skin.disponible ? "disabled" : ""}>Agregar</button>
        </div>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function showDetail(id) {
  const skin = skins.find(s => s.id_skin === id);
  if (!skin) return;

  detailTitle.textContent = skin.nombre_skin;
  detailContent.innerHTML = `
    <div class="skin-art" style="--c1:${skin.colors[0]}; --c2:${skin.colors[1]}">${skin.icon}</div>
    <div>
      <p class="tag">Registro Skin</p>
      <h3>${skin.nombre_skin}</h3>
      <div class="detail-list">
        <div><span>id_skin</span><strong>${skin.id_skin}</strong></div>
        <div><span>nombre_skin</span><strong>${skin.nombre_skin}</strong></div>
        <div><span>tipo_arma</span><strong>${skin.tipo_arma}</strong></div>
        <div><span>categoria</span><strong>${skin.categoria}</strong></div>
        <div><span>rareza</span><strong>${skin.rareza}</strong></div>
        <div><span>estado</span><strong>${skin.estado}</strong></div>
        <div><span>precio</span><strong>${formatMoney(skin.precio)}</strong></div>
        <div><span>disponible</span><strong>${skin.disponible ? "Verdadero" : "Falso"}</strong></div>
        <div><span>vendedor</span><strong>${skin.vendedor}</strong></div>
        <div><span>coleccion</span><strong>${skin.coleccion}</strong></div>
        <div><span>imagen_url</span><strong>${skin.imagen_url}</strong></div>
      </div>
      <div class="card-actions">
        <button class="primary" onclick="addToCart(${skin.id_skin})" ${!skin.disponible ? "disabled" : ""}>Agregar al carrito</button>
      </div>
    </div>
  `;
  detalle.classList.remove("hidden");
  detalle.scrollIntoView({ behavior: "smooth" });
}

function addToCart(id) {
  const skin = skins.find(s => s.id_skin === id);
  if (!skin || !skin.disponible) {
    showToast("Esta skin no está disponible.");
    return;
  }

  if (cart.some(item => item.id_skin === id)) {
    showToast("La skin ya está en el carrito.");
    return;
  }

  cart.push(skin);
  renderCart();
  showToast(`${skin.nombre_skin} agregada al carrito.`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id_skin !== id);
  renderCart();
}

function renderCart() {
  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="hint">El carrito está vacío.</p>`;
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-icon">${item.icon}</div>
        <div>
          <p><strong>${item.nombre_skin}</strong></p>
          <small>ID ${item.id_skin} · ${item.tipo_arma}</small>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id_skin})">Quitar</button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.precio, 0);
  cartTotal.textContent = formatMoney(total);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2300);
}

searchInput.addEventListener("input", renderProducts);
filterArma.addEventListener("change", renderProducts);
filterRareza.addEventListener("change", renderProducts);
filterEstado.addEventListener("change", renderProducts);

btnCarrito.addEventListener("click", () => cartPanel.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartPanel.classList.add("hidden"));
closeDetail.addEventListener("click", () => detalle.classList.add("hidden"));
btnRegistro.addEventListener("click", () => document.getElementById("registro").scrollIntoView({ behavior: "smooth" }));

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Agregá al menos una skin para finalizar la compra demo.");
    return;
  }

  showToast("Compra demo realizada. Esto simula el funcionamiento de la app.");
  cart = [];
  renderCart();
});

renderProducts();
renderCart();
