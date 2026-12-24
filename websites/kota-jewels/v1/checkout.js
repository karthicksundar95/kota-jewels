const cartItems = JSON.parse(localStorage.getItem("kota-cart") || "[]");
const productsByName = new Map((window.KOTA_PRODUCTS || []).flatMap((product) => [[product.name, product], [product.slug, product]]));
let discount = 0;

function money(value) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);
}

function resolveItem(item) {
  const product = productsByName.get(item.slug) || productsByName.get(item.name);
  return {
    ...item,
    image: product?.image || "assets/product-ring-main.jpg",
    finish: product?.finish || "Warm metal",
  };
}

function totals() {
  const subtotalPence = cartItems.reduce((sum, item) => sum + Math.round(Number(item.price) * 100), 0);
  const discountPence = Math.round(subtotalPence * discount);
  const orderPence = subtotalPence - discountPence;
  const isUk = document.querySelector('[name="country"]').value === "United Kingdom";
  const standardCost = isUk && orderPence <= 2500 ? 3.95 : 0;
  const selectedShipping = document.querySelector('input[name="shipping"]:checked');
  const shippingCost = !cartItems.length ? 0 : selectedShipping.dataset.shippingName === "Standard delivery"
    ? standardCost
    : Number(selectedShipping.value);
  return {
    subtotal: subtotalPence / 100,
    discountValue: discountPence / 100,
    standardCost,
    shippingCost,
    total: (orderPence + Math.round(shippingCost * 100)) / 100,
  };
}

function renderSummary() {
  const items = document.querySelector("[data-summary-items]");
  const summary = totals();
  if (!cartItems.length) {
    items.innerHTML = "<p class=\"empty-checkout\">Your bag is empty. <a href=\"jewellery.html\">Browse all jewellery</a>.</p>";
  } else {
    items.innerHTML = cartItems
      .map(resolveItem)
      .map((item, index) => `
        <article class="checkout-item">
          <div class="checkout-item-image"><img src="${item.image}" alt="${item.name}" /><span>1</span></div>
          <div><h3>${item.name}</h3><p>${item.finish}</p><button type="button" data-remove-checkout-item="${index}">Remove</button></div>
          <strong>${money(item.price)}</strong>
        </article>
      `)
      .join("");
  }

  document.querySelector("[data-subtotal]").textContent = money(summary.subtotal);
  document.querySelector("[data-discount]").textContent = `−${money(summary.discountValue)}`;
  document.querySelector(".discount-line").hidden = !discount;
  document.querySelector("[data-standard-shipping-cost]").textContent = summary.standardCost ? money(summary.standardCost) : "Free";
  document.querySelector("[data-delivery]").textContent = !cartItems.length ? "—" : summary.shippingCost ? money(summary.shippingCost) : "Free";
  document.querySelector("[data-total]").textContent = money(summary.total);
  document.querySelector("[data-pay-total]").textContent = money(summary.total);
  document.querySelector(".checkout-pay-button").disabled = !cartItems.length;
}

document.querySelector("[data-summary-items]").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-checkout-item]");
  if (!button) return;
  cartItems.splice(Number(button.dataset.removeCheckoutItem), 1);
  localStorage.setItem("kota-cart", JSON.stringify(cartItems));
  renderSummary();
});

document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.querySelectorAll(".shipping-option").forEach((option) => option.classList.toggle("is-selected", option.contains(radio)));
    renderSummary();
  });
});

document.querySelector('[name="country"]').addEventListener("change", renderSummary);

document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.querySelectorAll(".payment-method").forEach((method) => method.classList.toggle("is-selected", method.contains(radio)));
    const cardFields = document.querySelector(".card-fields");
    const isCard = radio.value === "card";
    cardFields.hidden = !isCard;
    cardFields.querySelectorAll("input").forEach((input) => {
      input.required = isCard;
    });
  });
});

document.querySelector(".discount-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = new FormData(event.currentTarget).get("code").toString().trim().toUpperCase();
  const status = document.querySelector(".discount-status");
  if (code === "KOTA10") {
    discount = 0.1;
    status.textContent = "KOTA10 applied — 10% off your order.";
  } else if (!code) {
    status.textContent = "Enter a discount code.";
    return;
  } else {
    discount = 0;
    status.textContent = "That code is not recognised.";
  }
  renderSummary();
});

const walletDialog = document.querySelector(".wallet-dialog");
document.querySelectorAll("[data-wallet]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("[data-wallet-title]").textContent = button.dataset.wallet;
    walletDialog.showModal();
  });
});
document.querySelector("[data-close-wallet]").addEventListener("click", () => walletDialog.close());
document.querySelector("[data-wallet-cancel]").addEventListener("click", () => walletDialog.close());
walletDialog.addEventListener("click", (event) => {
  if (event.target === walletDialog) walletDialog.close();
});
walletDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") walletDialog.close();
});

function validateCheckout(form) {
  let valid = true;
  form.querySelectorAll("[required]").forEach((field) => {
    const wrapper = field.closest(".field");
    let message = "";
    if (field.type === "checkbox" && !field.checked) message = "Please accept to continue.";
    if (field.type !== "checkbox" && !field.value.trim()) message = "This field is required.";
    if (field.type === "email" && field.value && !field.validity.valid) message = "Enter a valid email address.";
    if (wrapper) {
      wrapper.classList.toggle("has-error", Boolean(message));
      const error = wrapper.querySelector(".field-error");
      if (error) error.textContent = message;
    }
    if (message) valid = false;
  });
  return valid;
}

document.querySelector(".checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateCheckout(form)) {
    form.querySelector(":invalid, .has-error input")?.focus();
    return;
  }
  showCheckoutToast("Demo order validated. Connect a hosted payment provider to complete payment.");
});

function showCheckoutToast(message) {
  const toast = document.querySelector(".checkout-toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 4200);
}

document.querySelector('[name="cardNumber"]').addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
});
document.querySelector('[name="expiry"]').addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
  event.target.value = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
});

renderSummary();
