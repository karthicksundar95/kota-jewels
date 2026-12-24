const baseProducts = [
  {
    slug: "serein-chain",
    name: "Serein Chain",
    category: "necklaces",
    categoryLabel: "Necklace",
    price: 68,
    image: "assets/product-chain-main.jpg",
    alt: "Layered warm-metal chains with a blue gemstone pendant",
    finish: "Warm metal / smoke crystal",
    description: "A close-to-the-skin chain with an architectural blue crystal pendant. Made to bring a point of colour to a plain neckline or sit inside a longer stack.",
    details: ["316L stainless-steel core", "Warm polished finish", "Adjustable 42–48 cm chain", "Lobster clasp"],
    fit: "Sits at the collarbone on the shortest setting and just below it when fully extended.",
    caption: "Adjustable chain with faceted pendant",
  },
  {
    slug: "mora-ring",
    name: "Mora Ring",
    category: "rings",
    categoryLabel: "Ring",
    price: 58,
    image: "assets/product-ring-main.jpg",
    alt: "Polished statement ring with pale crystal and warm metal setting",
    finish: "Rose silver / clear crystal",
    description: "A sculptural statement ring with a luminous central stone and fine crystal-set shoulders. Graphic enough to stand alone, smooth enough for daily wear.",
    details: ["316L stainless-steel core", "Rose-silver polish", "Clear crystal setting", "Two-year finish promise"],
    fit: "Available in UK J, L, N and P. Choose your usual ring size; the smooth inner band is designed for comfortable everyday wear.",
    caption: "Sculptural setting, polished inner band",
  },
  {
    slug: "onda-drops",
    name: "Onda Drops",
    category: "earrings",
    categoryLabel: "Earrings",
    price: 44,
    image: "assets/product-earring-main.jpg",
    alt: "Warm metal hoop earrings with blue heart-shaped drops",
    finish: "Warm metal / ocean glass",
    description: "Light-catching drops in deep ocean blue, suspended from warm-metal hoops. An easy colour accent with movement in every step.",
    details: ["316L stainless-steel posts", "Ocean-blue glass drop", "Warm polished hoops", "Sold as a pair"],
    fit: "Approx. 3.8 cm drop. Lightweight construction designed for all-day wear.",
    caption: "Lightweight glass drop, warm-metal hoop",
  },
];

const catalogueSeeds = {
  necklaces: [
    ["tala-pendant", "Tala Pendant", 54, "Soft silver / blue glass"],
    ["luma-chain", "Luma Chain", 62, "Warm silver"],
    ["vela-drop", "Vela Drop Necklace", 72, "Brushed silver / smoke crystal"],
    ["sol-chain", "Sol Chain", 46, "Polished warm metal"],
    ["nora-talisman", "Nora Talisman", 64, "Silver / pale crystal"],
    ["raya-collar", "Raya Collar", 78, "Sculpted silver"],
    ["elaine-chain", "Elaine Chain", 58, "Warm metal / pearl"],
    ["kira-pendant", "Kira Pendant", 66, "Silver / blue crystal"],
    ["mila-link", "Mila Link Necklace", 84, "Polished mixed metal"],
  ],
  rings: [
    ["asha-ring", "Asha Ring", 48, "Brushed silver"],
    ["nira-band", "Nira Band", 42, "Warm silver"],
    ["rhea-ring", "Rhea Ring", 64, "Rose silver / clear crystal"],
    ["lola-signet", "Lola Signet", 56, "Polished silver"],
    ["sena-ring", "Sena Ring", 52, "Sculpted warm metal"],
    ["mira-stack", "Mira Stacking Ring", 36, "Fine silver"],
    ["ora-ring", "Ora Ring", 62, "Mixed metal / glass"],
    ["viva-band", "Viva Band", 46, "Molten silver"],
    ["cala-ring", "Cala Ring", 68, "Warm metal / smoke crystal"],
  ],
  earrings: [
    ["nira-drops", "Nira Drops", 52, "Silver / smoke crystal"],
    ["mela-hoops", "Mela Hoops", 38, "Polished warm metal"],
    ["ara-earrings", "Ara Earrings", 58, "Sculpted silver"],
    ["lila-drops", "Lila Drops", 62, "Blue glass / silver"],
    ["sora-hoops", "Sora Hoops", 44, "Brushed silver"],
    ["tavi-earrings", "Tavi Earrings", 48, "Warm metal / pale pearl"],
    ["rune-studs", "Rune Studs", 34, "Molten silver"],
    ["iva-drops", "Iva Drops", 66, "Mixed metal / crystal"],
    ["zara-hoops", "Zara Hoops", 54, "Polished warm silver"],
  ],
};

function createCatalogueProduct(category, seed, index) {
  const [slug, name, price, finish] = seed;
  const singular = category === "necklaces" ? "necklace" : category === "rings" ? "ring" : "pair of earrings";
  return {
    slug,
    name,
    category,
    categoryLabel: category === "necklaces" ? "Necklace" : category === "rings" ? "Ring" : "Earrings",
    price,
    image: `assets/catalogue/${category === "necklaces" ? "necklace" : category === "rings" ? "ring" : "earring"}-${index + 1}.jpg`,
    alt: `${name}, ${finish.toLowerCase()}`,
    finish,
    description: `The ${name} is a considered ${singular} from Kota’s first full collection, balancing an expressive silhouette with an easy, repeat-wear finish.`,
    details: ["316L stainless-steel core", finish, "Hypoallergenic finish", "Two-year finish promise"],
    fit: category === "rings"
      ? "Available in UK J, L, N and P. Choose your usual ring size for the intended close fit."
      : category === "necklaces"
        ? "Adjustable length designed to sit at the collarbone or layer over a finer chain."
        : "Approx. 3–4 cm drop. Lightweight construction designed for comfortable repeat wear.",
    caption: `${name} in ${finish.toLowerCase()}`,
  };
}

const generatedProducts = Object.entries(catalogueSeeds).flatMap(([category, seeds]) =>
  seeds.map((seed, index) => createCatalogueProduct(category, seed, index)),
);
const products = [...baseProducts, ...generatedProducts];
window.KOTA_PRODUCTS = products;

const cart = JSON.parse(localStorage.getItem("kota-cart") || "[]");
const wishlist = new Set(JSON.parse(localStorage.getItem("kota-wishlist") || "[]"));

function showShopToast(message) {
  const toast = document.querySelector(".shop-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showShopToast.timer);
  showShopToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateBagCount() {
  document.querySelectorAll("[data-bag-count]").forEach((count) => {
    count.textContent = String(cart.length);
  });
  document.querySelector(".floating-bag")?.setAttribute(
    "aria-label",
    `Open bag, ${cart.length} ${cart.length === 1 ? "item" : "items"}`,
  );
}

function openShopBag() {
  let drawer = document.querySelector(".shop-bag-drawer");
  let scrim = document.querySelector(".shop-bag-scrim");
  if (!drawer) {
    scrim = document.createElement("div");
    scrim.className = "shop-bag-scrim";
    drawer = document.createElement("aside");
    drawer.className = "shop-bag-drawer";
    drawer.setAttribute("aria-label", "Shopping bag");
    drawer.innerHTML = `
      <div class="shop-bag-drawer-head">
        <h2>Your bag</h2>
        <button type="button" data-close-shop-bag>Close</button>
      </div>
      <div class="shop-bag-drawer-items"></div>
      <div class="shop-bag-drawer-total"></div>
    `;
    document.body.append(scrim, drawer);
    scrim.addEventListener("click", closeShopBag);
    drawer.querySelector("[data-close-shop-bag]").addEventListener("click", closeShopBag);
  }

  const items = drawer.querySelector(".shop-bag-drawer-items");
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  items.innerHTML = cart.length
    ? cart.map((item, index) => `
        <article>
          <div><h3>${item.name}</h3><p>Mock product · one size</p></div>
          <strong>£${item.price}</strong>
          <button type="button" data-remove-shop-item="${index}" aria-label="Remove ${item.name}">Remove</button>
        </article>
      `).join("")
    : "<p class=\"shop-bag-empty\">Your bag is waiting.</p>";
  drawer.querySelector(".shop-bag-drawer-total").innerHTML = cart.length
    ? `<div><span>Subtotal</span><strong>£${total}</strong></div><button type="button" class="shop-checkout">Continue to checkout</button><p>Delivery calculated at checkout.</p>`
    : "";
  items.querySelectorAll("[data-remove-shop-item]").forEach((button) => {
    button.addEventListener("click", () => {
      cart.splice(Number(button.dataset.removeShopItem), 1);
      localStorage.setItem("kota-cart", JSON.stringify(cart));
      updateBagCount();
      openShopBag();
    });
  });
  drawer.classList.add("is-open");
  scrim.classList.add("is-open");
  document.body.classList.add("is-locked");
  drawer.querySelector("[data-close-shop-bag]").focus();
}

function closeShopBag() {
  document.querySelector(".shop-bag-drawer")?.classList.remove("is-open");
  document.querySelector(".shop-bag-scrim")?.classList.remove("is-open");
  document.body.classList.remove("is-locked");
}

function injectFloatingUtilities() {
  const utilities = document.createElement("div");
  utilities.className = "floating-utilities";
  utilities.setAttribute("aria-label", "Page utilities");
  utilities.innerHTML = `
    <button class="floating-bag floating-control" type="button" aria-label="Open bag">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"></path><path d="M9 9V6a3 3 0 0 1 6 0v3"></path></svg>
      <span class="floating-count" data-bag-count aria-hidden="true">${cart.length}</span>
    </button>
    <button class="back-to-top floating-control" type="button" aria-label="Back to top">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6"></path></svg>
    </button>
  `;
  document.body.append(utilities);
  utilities.querySelector(".floating-bag").addEventListener("click", openShopBag);
  utilities.querySelector(".back-to-top").addEventListener("click", () => window.scrollTo({
    top: 0,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  }));
  const update = () => utilities.querySelector(".back-to-top").classList.toggle("is-visible", scrollY > innerHeight * 0.55);
  addEventListener("scroll", update, { passive: true });
  update();
}

function addProduct(product) {
  cart.push({ slug: product.slug, name: product.name, price: product.price });
  localStorage.setItem("kota-cart", JSON.stringify(cart));
  updateBagCount();
  showShopToast(`${product.name} added to your bag`);
}

function productCard(product) {
  return `
    <article class="catalogue-card" data-category="${product.category}" data-price="${product.price}">
      <div class="catalogue-card-media">
        <a href="product.html?product=${product.slug}" aria-label="View ${product.name}">
          <img src="${product.image}" alt="${product.alt}" loading="lazy" />
        </a>
        <button type="button" class="catalogue-wishlist" data-wishlist="${product.slug}" aria-label="Save ${product.name}" aria-pressed="${wishlist.has(product.slug)}">${wishlist.has(product.slug) ? "♥" : "♡"}</button>
        <button type="button" class="catalogue-quick-add" data-add="${product.slug}">Quick add</button>
      </div>
      <div class="catalogue-card-copy">
        <a href="product.html?product=${product.slug}"><h3>${product.name}</h3></a>
        <span>£${product.price}</span>
        <p>${product.finish}</p>
      </div>
    </article>
  `;
}

function setupCatalogue() {
  const grid = document.querySelector("[data-catalogue-grid]");
  if (!grid) return;
  let category = "all";
  let sort = "featured";

  function render() {
    const items = products
      .filter((product) => category === "all" || product.category === category)
      .sort((a, b) => {
        if (sort === "low") return a.price - b.price;
        if (sort === "high") return b.price - a.price;
        return products.indexOf(a) - products.indexOf(b);
      });
    grid.innerHTML = items.map(productCard).join("");
    document.querySelector(".catalogue-toolbar strong").textContent = String(items.length);
  }

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });
  document.querySelector("[data-sort]")?.addEventListener("change", (event) => {
    sort = event.target.value;
    render();
  });
  render();
}

function setupProduct() {
  const page = document.querySelector("[data-product-page]");
  if (!page) return;
  const slug = new URLSearchParams(location.search).get("product");
  const product = products.find((item) => item.slug === slug) || products[0];
  document.title = `${product.name} — KOTA`;
  document.querySelector("[data-breadcrumb-name]").textContent = product.name;
  document.querySelector("[data-product-category]").textContent = `${product.categoryLabel} / The Kota collection`;
  document.querySelector("[data-product-name]").textContent = product.name;
  document.querySelector("[data-product-price]").textContent = `£${product.price}`;
  document.querySelector("[data-product-description]").textContent = product.description;
  document.querySelector("[data-finish-name]").textContent = product.finish;
  document.querySelector("[data-gallery-caption]").textContent = product.caption;
  document.querySelector("[data-product-image]").src = product.image;
  document.querySelector("[data-product-image]").alt = product.alt;
  document.querySelector("[data-product-fit]").textContent = product.fit;
  document.querySelector("[data-product-details]").innerHTML = `<ul>${product.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>`;

  if (product.category === "rings") {
    const picker = document.querySelector("[data-size-picker]");
    picker.hidden = false;
    picker.querySelector(".size-options").innerHTML = ["J", "L", "N", "P"].map((size, index) => `<button type="button" aria-pressed="${index === 1}" class="${index === 1 ? "is-selected" : ""}">${size}</button>`).join("");
  }

  const addButton = document.querySelector("[data-product-add]");
  addButton.addEventListener("click", () => addProduct(product));
  const wishlistButton = document.querySelector("[data-wishlist]");
  const refreshWishlist = () => {
    const saved = wishlist.has(product.slug);
    wishlistButton.setAttribute("aria-pressed", String(saved));
    wishlistButton.textContent = saved ? "♥ Saved to wishlist" : "♡ Add to wishlist";
  };
  wishlistButton.addEventListener("click", () => {
    wishlist.has(product.slug) ? wishlist.delete(product.slug) : wishlist.add(product.slug);
    localStorage.setItem("kota-wishlist", JSON.stringify([...wishlist]));
    refreshWishlist();
    showShopToast(wishlist.has(product.slug) ? `${product.name} saved` : `${product.name} removed from wishlist`);
  });
  refreshWishlist();

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4);
  document.querySelector("[data-related-grid]").innerHTML = related.map(productCard).join("");
}

document.addEventListener("click", (event) => {
  if (event.target.closest(".shop-checkout")) {
    window.location.href = "checkout.html";
  }

  const add = event.target.closest("[data-add]");
  if (add) {
    const product = products.find((item) => item.slug === add.dataset.add);
    if (product) addProduct(product);
  }

  const save = event.target.closest("[data-wishlist]");
  if (save?.dataset.wishlist) {
    const slug = save.dataset.wishlist;
    wishlist.has(slug) ? wishlist.delete(slug) : wishlist.add(slug);
    localStorage.setItem("kota-wishlist", JSON.stringify([...wishlist]));
    save.textContent = wishlist.has(slug) ? "♥" : "♡";
    save.setAttribute("aria-pressed", String(wishlist.has(slug)));
  }

  const size = event.target.closest(".size-options button");
  if (size) {
    document.querySelectorAll(".size-options button").forEach((button) => {
      const selected = button === size;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }
});

document.querySelector(".size-guide-button")?.addEventListener("click", () => document.querySelector(".size-guide")?.showModal());
document.querySelector("[data-close-size-guide]")?.addEventListener("click", () => document.querySelector(".size-guide")?.close());
document.querySelector(".shop-menu")?.addEventListener("click", (event) => {
  const open = event.currentTarget.getAttribute("aria-expanded") !== "true";
  event.currentTarget.setAttribute("aria-expanded", String(open));
  document.querySelector(".shop-nav").classList.toggle("is-open", open);
});

setupCatalogue();
setupProduct();
updateBagCount();
injectFloatingUtilities();
document.querySelector(".shop-bag-button")?.addEventListener("click", openShopBag);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeShopBag();
});
