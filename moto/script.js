// Datos de las motos
const motorbikes = [
  {
    id: 1,
    name: "Kawasaki Versys-X 300",
    category: "Adventure",
    price: "$7,200",
    specs: ["296cc", "39 HP", "157 km/h máx"],
    image: "Kawasaki Versys x 300.webp",
    description: "La Versys-X 300 combina agilidad, ligereza y versatilidad para cualquier terreno.",
  },
  {
    id: 2,
    name: "Kawasaki Ninja 400R",
    category: "Sport",
    price: "$10,500",
    specs: ["399cc", "45 HP", "190 km/h máx"],
    image: "Kawasaki ninja 400.jpg",
    description: "La Ninja 400R ofrece una experiencia deportiva única con excelente aceleración.",
  },
  {
    id: 3,
    name: "Kawasaki Ninja H2R",
    category: "HyperSport",
    price: "$58,000",
    specs: ["998cc", "326 HP", "400 km/h máx"],
    image: "kawasaki_h2r.webp",
    description: "La legendaria H2R: la moto más potente del mundo hecha exclusivamente para pista.",
  },
];


// Estado de likes (usamos un Set para almacenar los índices de los productos que tienen like)
const likedProducts = new Set();

// Inicializar cuando el documento esté listo
document.addEventListener("DOMContentLoaded", () => {
  setupTabs();
  // Cargar el primer modelo destacado por defecto
  updateModelDetails(0); 
  renderProductsGrid();
});

/**
 * Configura los event listeners para los botones de las pestañas.
 */
function setupTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remover clase active de todos los botones
      tabButtons.forEach((btn) => btn.classList.remove("active"));

      // Agregar clase active al botón clickeado
      button.classList.add("active");

      // Actualizar detalles del modelo. data-tab contiene el índice de la moto.
      updateModelDetails(Number.parseInt(button.dataset.tab));
    });
  });
}

/**
 * Actualiza la información del modelo destacado.
 * @param {number} index - El índice de la moto en el array `motorbikes`.
 */
function updateModelDetails(index) {
  // Manejo de índices para evitar errores si el índice no existe
  if (index < 0 || index >= motorbikes.length) {
    console.error("Índice de moto no válido:", index);
    return;
  }
  
  const bike = motorbikes[index];

  // Elementos HTML para actualizar
  const modelImageEl = document.getElementById("modelImage");
  const modelCategoryEl = document.getElementById("modelCategory");
  const modelNameEl = document.getElementById("modelName");
  const modelDescriptionEl = document.getElementById("modelDescription");
  const modelPriceEl = document.getElementById("modelPrice");
  const specsGridEl = document.getElementById("specsGrid");

  // Actualizar contenido
  modelImageEl.src = bike.image;
  modelImageEl.alt = `Imagen de la moto ${bike.name}`;
  modelCategoryEl.textContent = bike.category;
  modelNameEl.textContent = bike.name;
  modelDescriptionEl.textContent = bike.description;
  modelPriceEl.textContent = bike.price;

  // Actualizar specs
  specsGridEl.innerHTML = ""; // Limpiar specs anteriores

  bike.specs.forEach((spec) => {
    // Ejemplo: "250cc" -> value="250cc", label=""
    // Ejemplo: "160 km/h máx" -> value="160", label="km/h máx"
    const specParts = spec.split(" ");
    const value = specParts[0];
    const label = specParts.slice(1).join(" "); // El resto es el label

    const specCard = document.createElement("div");
    specCard.className = "spec-card";
    specCard.innerHTML = `
        <p class="spec-value">${value}</p>
        <p class="spec-label">${label || "Especificación"}</p>
    `;
    specsGridEl.appendChild(specCard);
  });
}

/**
 * Renderiza todas las tarjetas de productos en el grid.
 */
function renderProductsGrid() {
  const productsGrid = document.getElementById("productsGrid");
  productsGrid.innerHTML = "";

  // Mostrar cada moto tres veces para llenar el grid y hacerlo más atractivo
  // El índice se usa como ID único de la tarjeta en el grid, no del objeto moto.
  const displayProducts = [
      motorbikes[0], motorbikes[1], motorbikes[2],
      motorbikes[2], motorbikes[0], motorbikes[1],
      motorbikes[1], motorbikes[2], motorbikes[0],
  ];

  displayProducts.forEach((bike, index) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    // Usamos el índice de la tarjeta generada para el estado de like
    const isLiked = likedProducts.has(index);

    // SVG de Corazón con relleno y stroke condicionales
    const heartSvg = `
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
    `;

    productCard.innerHTML = `
        <div class="product-image">
            <img src="${bike.image}" alt="${bike.name}">
            <button class="product-like ${isLiked ? "liked" : ""}" data-index="${index}" aria-label="Añadir a favoritos">
                ${heartSvg}
            </button>
        </div>
        <div class="product-info">
            <p class="product-category">${bike.category}</p>
            <h3>${bike.name}</h3>
            <p>${bike.description.split('.')[0] + '.'}</p>
            <div class="product-footer">
                <span class="product-price">${bike.price}</span>
                <button class="btn btn-primary" style="padding: 8px 16px; font-size: 14px;">Ver Detalles</button>
            </div>
        </div>
    `;

    productsGrid.appendChild(productCard);

    // Agregar event listener al botón de like
    const likeBtn = productCard.querySelector(".product-like");
    likeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      // El índice proviene del atributo data-index en el botón
      const btnIndex = Number.parseInt(likeBtn.dataset.index);
      toggleLike(likeBtn, btnIndex);
    });
  });
}

/**
 * Alterna el estado de 'like' de un producto y aplica la clase 'liked' para el estilo.
 * @param {HTMLElement} button - El elemento botón del like.
 * @param {number} index - El índice del producto en la lista de visualización.
 */
function toggleLike(button, index) {
  if (likedProducts.has(index)) {
    likedProducts.delete(index);
    button.classList.remove("liked");
  } else {
    likedProducts.add(index);
    button.classList.add("liked");
  }
}