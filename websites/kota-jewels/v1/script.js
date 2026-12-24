const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const searchToggle = document.querySelector(".search-toggle");
const searchPanel = document.querySelector(".search-panel");
const searchClose = document.querySelector(".search-close");
const bagToggle = document.querySelector(".bag-toggle");
const bagDrawer = document.querySelector(".bag-drawer");
const bagClose = document.querySelector(".bag-close");
const bagScrim = document.querySelector(".bag-scrim");
const bagItems = document.querySelector(".bag-items");
const bagTotal = document.querySelector(".bag-total");
const toast = document.querySelector(".toast");
const productDialog = document.querySelector(".product-dialog");
const cart = JSON.parse(localStorage.getItem("kota-cart") || "[]");
let lastFocusedElement = null;
let toastTimer = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const announcement = document.querySelector(".announcement");
const announcementPause = document.querySelector(".announcement-pause");
announcement.classList.add("is-playing");
announcementPause.hidden = false;
announcementPause.addEventListener("click", () => {
  const isPaused = announcement.classList.toggle("is-paused");
  announcementPause.setAttribute("aria-pressed", String(isPaused));
  announcementPause.setAttribute("aria-label", isPaused ? "Resume announcements" : "Pause announcements");
  announcementPause.textContent = isPaused ? "▶" : "Ⅱ";
});

function setBodyLock(locked) {
  document.body.classList.toggle("is-locked", locked);
}

function toggleMenu(force) {
  const open = force ?? menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector("span").textContent = open ? "Close" : "Menu";
  siteNav.classList.toggle("is-open", open);
  setBodyLock(open);
}

menuToggle?.addEventListener("click", () => toggleMenu());
siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement && siteNav.classList.contains("is-open")) {
    toggleMenu(false);
  }
});

function toggleSearch(open) {
  searchPanel.classList.toggle("is-open", open);
  searchPanel.setAttribute("aria-hidden", String(!open));
  searchPanel.inert = !open;
  if (open) {
    window.setTimeout(() => document.querySelector("#site-search")?.focus(), 250);
  } else {
    searchToggle?.focus();
  }
}

searchToggle?.addEventListener("click", () => toggleSearch(true));
searchClose?.addEventListener("click", () => toggleSearch(false));

document.querySelector(".search-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = new FormData(event.currentTarget).get("q")?.toString().trim();
  showToast(query ? `Searching the collection for “${query}”` : "Enter a piece or collection to search");
});

function openBag() {
  lastFocusedElement = document.activeElement;
  bagDrawer.classList.add("is-open");
  bagDrawer.setAttribute("aria-hidden", "false");
  bagDrawer.inert = false;
  bagScrim.hidden = false;
  requestAnimationFrame(() => bagScrim.classList.add("is-visible"));
  setBodyLock(true);
  bagClose.focus();
}

function closeBag() {
  bagDrawer.classList.remove("is-open");
  bagDrawer.setAttribute("aria-hidden", "true");
  bagDrawer.inert = true;
  bagScrim.classList.remove("is-visible");
  setBodyLock(false);
  window.setTimeout(() => {
    bagScrim.hidden = true;
  }, 300);
  if (lastFocusedElement instanceof HTMLElement) {
    lastFocusedElement.focus();
  }
}

bagToggle?.addEventListener("click", openBag);
document.querySelector(".floating-bag")?.addEventListener("click", openBag);
bagClose?.addEventListener("click", closeBag);
bagScrim?.addEventListener("click", closeBag);

function renderBag() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.querySelectorAll(".bag-count").forEach((count) => {
    count.textContent = String(cart.length);
  });
  document.querySelector(".drawer-count").textContent = `(${cart.length})`;
  bagToggle.setAttribute("aria-label", `Open bag, ${cart.length} ${cart.length === 1 ? "item" : "items"}`);
  document.querySelector(".floating-bag")?.setAttribute("aria-label", `Open bag, ${cart.length} ${cart.length === 1 ? "item" : "items"}`);
  document.querySelector(".subtotal").textContent = `£${total}`;
  bagTotal.hidden = cart.length === 0;

  if (!cart.length) {
    bagItems.innerHTML = `
      <div class="bag-empty">
        <p>Your bag is waiting.</p>
        <span>Start with one piece worth repeating.</span>
      </div>
    `;
    return;
  }

  bagItems.innerHTML = cart
    .map(
      (item, index) => `
        <article class="bag-item">
          <div>
            <h3>${item.name}</h3>
            <p>One size / warm metal</p>
          </div>
          <strong>£${item.price}</strong>
          <button type="button" data-remove="${index}" aria-label="Remove ${item.name}">Remove</button>
        </article>
      `,
    )
    .join("");
}

function addToBag(name, price) {
  cart.push({ name, price });
  localStorage.setItem("kota-cart", JSON.stringify(cart));
  renderBag();

  document.querySelector(".bag-total button")?.addEventListener("click", () => {
    window.location.href = "checkout.html";
  });
  showToast(`${name} added to your bag`);
  if (productDialog.open) productDialog.close();
}

bagItems?.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  const index = Number(removeButton.dataset.remove);
  const [removed] = cart.splice(index, 1);
  localStorage.setItem("kota-cart", JSON.stringify(cart));
  renderBag();
  showToast(`${removed.name} removed`);
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    addToBag(button.dataset.product, Number(button.dataset.price));
  });
});

function showProduct(name, price) {
  document.querySelector(".dialog-product-name").textContent = name;
  document.querySelector(".dialog-price").textContent = `£${price}`;
  document.querySelector(".dialog-add").dataset.product = name;
  document.querySelector(".dialog-add").dataset.price = String(price);
  if (typeof productDialog.showModal === "function") {
    productDialog.showModal();
  }
}

document.querySelectorAll(".product-visual").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    showProduct(trigger.dataset.product, Number(trigger.dataset.price));
  });
});

document.querySelector(".dialog-close")?.addEventListener("click", () => productDialog.close());
document.querySelector(".dialog-add")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  addToBag(button.dataset.product, Number(button.dataset.price));
});

productDialog?.addEventListener("click", (event) => {
  if (event.target === productDialog) {
    productDialog.close();
  }
});

document.querySelectorAll(".collection-tabs button").forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.collection;
    document.querySelectorAll(".collection-tabs button").forEach((button) => {
      button.setAttribute("aria-selected", String(button === tab));
    });
    const update = () => {
      document.querySelectorAll(".product").forEach((product) => {
        product.hidden = category !== "all" && product.dataset.category !== category;
      });
    };
    if (document.startViewTransition && !reducedMotion.matches) {
      document.startViewTransition(update);
    } else {
      update();
    }
  });
});

document.querySelector(".newsletter-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const email = new FormData(form).get("email")?.toString().trim();
  const status = form.querySelector(".form-status");
  if (!email || !event.currentTarget.checkValidity()) {
    status.textContent = "Please enter a valid email address.";
    return;
  }
  status.textContent = "You’re on the list. Your first note from Kota will arrive soon.";
  form.reset();
});

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (bagDrawer.classList.contains("is-open")) closeBag();
  if (searchPanel.classList.contains("is-open")) toggleSearch(false);
  if (siteNav.classList.contains("is-open")) toggleMenu(false);
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .collection-tabs, .product, .collections-intro, .collection-shop-link, .story-copy, .journal-header, .care-notes > div, .newsletter > *",
);
revealTargets.forEach((element) => element.classList.add("reveal"));

const imageReveals = [];

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const children = [...entry.target.parentElement.children];
        const index = children.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.min(index, 4) * 60}ms`;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const hero = document.querySelector(".hero");
if (hero && "IntersectionObserver" in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    hero.classList.toggle("hero--away", entry.intersectionRatio < 0.5);
  }, { threshold: 0.5 });
  heroObserver.observe(hero);
}

function setMaterialProgress() {
  const story = document.querySelector(".material-story");
  if (!story) return;
  const bounds = story.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (bounds.height + innerHeight)));
  story.style.setProperty("--story-progress", progress.toFixed(3));
}

function setBrandProgress() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const progress = Math.max(0, Math.min(1, window.scrollY / Math.max(hero.offsetHeight * 0.72, 1)));
  document.querySelector(".back-to-top")?.classList.toggle("is-visible", window.scrollY > hero.offsetHeight * 0.72);
  if (!reducedMotion.matches) {
    document.querySelector(".hero-layer--portrait")?.style.setProperty("--slice-y", `${progress * -58}px`);
    document.querySelector(".hero-layer--detail")?.style.setProperty("--slice-y", `${progress * 46}px`);
  }
}

let scrollFrame = 0;
window.addEventListener(
  "scroll",
  () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      setMaterialProgress();
      setBrandProgress();
      scrollFrame = 0;
    });
  },
  { passive: true },
);
setMaterialProgress();
setBrandProgress();

document.querySelector(".back-to-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

if (!reducedMotion.matches && matchMedia("(pointer: fine)").matches) {
  const heroMedia = document.querySelector(".hero-media");
  const heroImage = heroMedia?.querySelector("img");
  heroMedia?.addEventListener("pointermove", (event) => {
    const bounds = heroMedia.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroImage.style.transform = `scale(1.08) translate(${x * -10}px, ${y * -8}px)`;
    heroImage.style.filter = `sepia(${0.2 + Math.abs(x) * 0.08}) saturate(0.88) contrast(1.06)`;
  });
  heroMedia?.addEventListener("pointerleave", () => {
    heroImage.style.transform = "scale(1.04)";
    heroImage.style.filter = "";
  });

  document.querySelectorAll(".product").forEach((card) => {
    const visual = card.querySelector(".product-visual");
    card.addEventListener("pointermove", (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      card.classList.add("is-tilting");
      card.style.transform = `rotateX(${y * -7}deg) rotateY(${x * 9}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });
}

renderBag();
