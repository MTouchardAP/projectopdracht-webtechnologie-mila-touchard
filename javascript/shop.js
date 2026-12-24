const productCards = document.querySelectorAll(".shop-product");

const cartCount = document.querySelector(".cart-count");
const cartItems = document.querySelector(".cart-items");
const emptyCartMessage = document.querySelector(".cart-section .empty-message");
const subtotalPrice = document.querySelector(".subtotal-price");
const checkoutButton = document.querySelector(".checkout-button");

const wishlistItems = document.querySelector(".wishlist-items");
const emptyWishlistMessage = document.querySelector(
  ".wishlist-section .empty-message",
);

const checkoutDialog = document.querySelector(".checkout-dialog");
const closeDialogButton = document.querySelector(".dialog-close");
const checkoutItems = document.querySelector(".checkout-items");
const checkoutTotalPrice = document.querySelector(".checkout-total-price");
const placeOrderButton = document.querySelector(".place-order-button");
const checkoutContent = document.querySelector(".checkout-content");
const orderConfirmation = document.querySelector(".order-confirmation");

// ÉÉN TOESTAND PER PRODUCT

const products = Array.from(productCards).map((card) => {
  const priceText = card.querySelector(".product-price").textContent;

  const price = Math.round(
    Number(priceText.replace(/[^\d,]/g, "").replace(",", ".")) * 100,
  );

  return {
    id: card.dataset.id,
    card: card,
    price: price,
    quantity: 0,
    inWishlist: false,
  };
});

// PRIJS WEERGEVEN

function formatPrice(price) {
  return new Intl.NumberFormat("nl-BE", {
    style: "currency",
    currency: "EUR",
  }).format(price / 100);
}

// PRODUCT TOEVOEGEN AAN HET WINKELMANDJE

function addToCart(product) {
  product.quantity++;
  updateCart();
}

// AANTAL AANPASSEN

function changeQuantity(product, amount) {
  product.quantity += amount;

  if (product.quantity < 0) {
    product.quantity = 0;
  }

  updateCart();
}

// PRODUCT VOLLEDIG VERWIJDEREN UIT HET WINKELMANDJE

function removeFromCart(product) {
  product.quantity = 0;
  updateCart();
}

// TELLER OP PRODUCTKAART BIJWERKEN

function updateProductCard(product) {
  const actions = product.card.querySelector(".product-actions");
  let counter = actions.querySelector(".quantity-control");

  if (product.quantity > 0) {
    if (!counter) {
      const addButton = actions.querySelector(":scope > .cart-button");

      counter = document.createElement("div");
      counter.className = "quantity-control";

      const minusButton = document.createElement("button");
      minusButton.type = "button";
      minusButton.className = "cart-button";
      minusButton.textContent = "−";
      minusButton.setAttribute("aria-label", "Aantal verminderen");

      const quantityDisplay = document.createElement("span");
      quantityDisplay.className = "quantity-value";

      const plusButton = document.createElement("button");
      plusButton.type = "button";
      plusButton.className = "cart-button";
      plusButton.textContent = "+";
      plusButton.setAttribute("aria-label", "Aantal verhogen");

      counter.append(minusButton, quantityDisplay, plusButton);
      addButton.replaceWith(counter);
    }

    counter.querySelector(".quantity-value").textContent = product.quantity;
  } else if (counter) {
    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "cart-button";
    addButton.textContent = "In winkelmandje";

    counter.replaceWith(addButton);
  }
}

// PRODUCTREGEL IN HET WINKELMANDJE MAKEN

function createCartItem(product) {
  const item = document.createElement("li");
  item.className = "cart-item";

  const image = product.card.querySelector(".product-image");

  const itemImage = document.createElement("div");
  itemImage.className = "cart-item-image";
  itemImage.style.backgroundImage = getComputedStyle(image).backgroundImage;

  const itemInfo = document.createElement("div");
  itemInfo.className = "cart-item-info";

  const name = document.createElement("p");
  name.className = "cart-item-name";
  name.textContent = product.card.querySelector("h4").textContent;

  const details = document.createElement("div");
  details.className = "cart-item-details";

  const price = document.createElement("span");
  price.textContent = formatPrice(product.price);

  const quantity = document.createElement("span");
  quantity.textContent = `×${product.quantity}`;

  details.append(price, quantity);
  itemInfo.append(name, details);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-cart-item";
  removeButton.textContent = "×";
  removeButton.setAttribute("aria-label", "Product verwijderen");

  removeButton.addEventListener("click", () => {
    removeFromCart(product);
  });

  item.append(itemImage, itemInfo, removeButton);

  return item;
}

// WINKELMANDJE BIJWERKEN

function updateCart() {
  let totalQuantity = 0;
  let subtotal = 0;

  cartItems.replaceChildren();

  products.forEach((product) => {
    updateProductCard(product);

    if (product.quantity > 0) {
      totalQuantity += product.quantity;
      subtotal += product.price * product.quantity;

      cartItems.appendChild(createCartItem(product));
    }
  });

  cartCount.textContent = totalQuantity;
  subtotalPrice.textContent = formatPrice(subtotal);

  emptyCartMessage.hidden = totalQuantity > 0;
  checkoutButton.disabled = totalQuantity === 0;
}

// VERLANGLIJST AANPASSEN

function toggleWishlist(product) {
  product.inWishlist = !product.inWishlist;
  updateWishlist();
}

// PRODUCT VERWIJDEREN VIA DE CHIP

function removeFromWishlist(product) {
  product.inWishlist = false;
  updateWishlist();
}

// VERLANGLIJST BIJWERKEN

function updateWishlist() {
  wishlistItems.replaceChildren();

  products.forEach((product) => {
    const wishlistButton = product.card.querySelector(".wishlist-button");

    wishlistButton.classList.toggle("active", product.inWishlist);

    wishlistButton.textContent = product.inWishlist ? "♥" : "♡";

    wishlistButton.setAttribute("aria-pressed", product.inWishlist);

    wishlistButton.setAttribute(
      "aria-label",
      product.inWishlist
        ? "Verwijderen uit verlanglijst"
        : "Toevoegen aan verlanglijst",
    );

    if (product.inWishlist) {
      const chip = document.createElement("li");
      chip.className = "wishlist-chip";

      const name = document.createElement("span");
      name.textContent = product.card.querySelector("h4").textContent;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-wishlist-item";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", "Verwijderen uit verlanglijst");

      removeButton.addEventListener("click", () => {
        removeFromWishlist(product);
      });

      chip.append(name, removeButton);
      wishlistItems.appendChild(chip);
    }
  });

  emptyWishlistMessage.hidden = wishlistItems.children.length > 0;
}

// BESTELLING TONEN IN DE DIALOOG

function updateCheckout() {
  checkoutItems.replaceChildren();

  let total = 0;

  products.forEach((product) => {
    if (product.quantity > 0) {
      const productTotal = product.price * product.quantity;
      total += productTotal;

      const item = document.createElement("li");
      item.className = "checkout-item";

      const name = document.createElement("span");
      name.className = "checkout-item-name";
      name.textContent = `${product.card.querySelector("h4").textContent} ×${product.quantity}`;

      const price = document.createElement("span");
      price.className = "checkout-item-price";
      price.textContent = formatPrice(productTotal);

      item.append(name, price);
      checkoutItems.appendChild(item);
    }
  });

  checkoutTotalPrice.textContent = formatPrice(total);
}

// AFREKENEN OPENT DE DIALOOG

checkoutButton.addEventListener("click", () => {
  if (products.every((product) => product.quantity === 0)) {
    return;
  }

  updateCheckout();

  checkoutContent.hidden = false;
  orderConfirmation.hidden = true;

  checkoutDialog.showModal();
});

// DIALOOG SLUITEN

closeDialogButton.addEventListener("click", () => {
  checkoutDialog.close();
});

// BESTELLING PLAATSEN

placeOrderButton.addEventListener("click", () => {
  checkoutContent.hidden = true;
  orderConfirmation.hidden = false;

  // Winkelmandje leegmaken na de bestelling
  products.forEach((product) => {
    product.quantity = 0;
  });

  updateCart();

  setTimeout(() => {
    checkoutDialog.close();
  }, 1500);
});

// KNOPPEN OP PRODUCTKAARTEN

productCards.forEach((card) => {
  const product = products.find((item) => item.card === card);

  // Klikken op de productkaart
  card.addEventListener("click", (event) => {
    const target = event.target;

    // Winkelmandje-knoppen
    if (target.closest(".cart-button")) {
      const button = target.closest(".cart-button");

      if (button.textContent === "In winkelmandje") {
        addToCart(product);
      } else if (button.textContent === "−") {
        changeQuantity(product, -1);
      } else if (button.textContent === "+") {
        changeQuantity(product, 1);
      }
    }

    // Wishlist-knop
    if (target.closest(".wishlist-button")) {
      toggleWishlist(product);
    }
  });
});

// INITIËLE WEERGAVE

updateCart();
updateWishlist();
