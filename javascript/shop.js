// PRODUCTEN

const shopItems = [
  {
    id: 1,
    image: "assets/sakura-miku.png",
    name: "Hatsune Miku – Sakura Dream",
    description:
      "Een prachtige Miku-figurine met zachte roze kleuren en bloemige details.",
    price: 39.99,
    detailPage: "product-sakura-miku.html",
    quantity: 0,
    inWishlist: false,
  },
  {
    id: 2,
    image: "assets/shizuku-marin.png",
    name: "Marin Kitagawa – Shizuku Cosplay",
    description:
      "Een elegante figurine van Marin in haar herkenbare Shizuku-cosplay.",
    price: 49.99,
    detailPage: "product-shizuku-marin.html",
    quantity: 0,
    inWishlist: false,
  },
  {
    id: 3,
    image: "assets/classic-miku.png",
    name: "Hatsune Miku – Classic Stage",
    description:
      "De iconische Vocaloid-ster in haar klassieke outfit, klaar voor haar volgende optreden.",
    price: 34.99,
    detailPage: "product-classic-miku.html",
    quantity: 0,
    inWishlist: false,
  },
  {
    id: 4,
    image: "assets/magical-miku.png",
    name: "Hatsune Miku – Magical Melody",
    description:
      "Een kleurrijke Miku-figurine met een magische uitstraling en speelse details.",
    price: 44.99,
    detailPage: "product-magical-miku.html",
    quantity: 0,
    inWishlist: false,
  },
  {
    id: 5,
    image: "assets/school-marin.png",
    name: "Marin Kitagawa – School Day",
    description:
      "Marin in een schattige schooloutfit, perfect voor iedere animecollectie.",
    price: 32.99,
    detailPage: "product-school-marin.html",
    quantity: 0,
    inWishlist: false,
  },
  {
    id: 6,
    image: "assets/summer-marin.png",
    name: "Marin Kitagawa – Summer Style",
    description:
      "Een zomerse Marin-figurine met een frisse, vrolijke en kleurrijke uitstraling.",
    price: 36.99,
    detailPage: "product-marin-summer.html",
    quantity: 0,
    inWishlist: false,
  },
];

// ELEMENTEN OPHALEN

const productList = document.querySelector(".product-list");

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

// PRIJS WEERGEVEN

function formatPrice(price) {
  return "€" + price.toFixed(2).replace(".", ",");
}

// PRODUCTKAARTJES MAKEN

function createProductCards() {
  shopItems.forEach((product) => {
    const card = document.createElement("article");
    card.className = "shop-product";
    card.dataset.id = product.id;

    // Productafbeelding
    const image = document.createElement("a");
    image.href = product.detailPage;
    image.className = "product-image";
    image.style.backgroundImage = "url('" + product.image + "')";
    image.setAttribute("aria-label", "Bekijk " + product.name);

    // Productinformatie
    const info = document.createElement("div");
    info.className = "product-info";

    const heading = document.createElement("div");
    heading.className = "product-heading";

    const name = document.createElement("h4");
    name.textContent = product.name;

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    heading.appendChild(name);
    heading.appendChild(price);

    const description = document.createElement("p");
    description.textContent = product.description;

    info.appendChild(heading);
    info.appendChild(description);

    // Productknoppen
    const actions = document.createElement("div");
    actions.className = "product-actions";

    const wishlistButton = document.createElement("button");
    wishlistButton.className = "wishlist-button";
    wishlistButton.type = "button";
    wishlistButton.textContent = "♡";
    wishlistButton.setAttribute("aria-label", "Toevoegen aan verlanglijst");
    wishlistButton.setAttribute("aria-pressed", "false");

    const cartButton = document.createElement("button");
    cartButton.className = "cart-button";
    cartButton.type = "button";
    cartButton.dataset.action = "add";
    cartButton.textContent = "In winkelmandje";

    actions.appendChild(wishlistButton);
    actions.appendChild(cartButton);

    card.appendChild(image);
    card.appendChild(info);
    card.appendChild(actions);

    productList.appendChild(card);

    product.card = card;
  });
}

// PRODUCT TOEVOEGEN AAN WINKELMANDJE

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

// PRODUCT VERWIJDEREN UIT WINKELMANDJE

function removeFromCart(product) {
  product.quantity = 0;

  updateCart();
}

// TELLER OP PRODUCTKAART AANPASSEN

function updateProductCard(product) {
  const actions = product.card.querySelector(".product-actions");
  let counter = actions.querySelector(".quantity-control");

  if (product.quantity > 0) {
    if (!counter) {
      const addButton = actions.querySelector(".cart-button");

      counter = document.createElement("div");
      counter.className = "quantity-control";

      const minusButton = document.createElement("button");
      minusButton.type = "button";
      minusButton.className = "cart-button";
      minusButton.dataset.action = "decrease";
      minusButton.textContent = "−";

      const quantityDisplay = document.createElement("span");
      quantityDisplay.className = "quantity-value";

      const plusButton = document.createElement("button");
      plusButton.type = "button";
      plusButton.className = "cart-button";
      plusButton.dataset.action = "increase";
      plusButton.textContent = "+";

      counter.appendChild(minusButton);
      counter.appendChild(quantityDisplay);
      counter.appendChild(plusButton);

      actions.removeChild(addButton);
      actions.appendChild(counter);
    }

    counter.querySelector(".quantity-value").textContent = product.quantity;
  } else if (counter) {
    const addButton = document.createElement("button");

    addButton.type = "button";
    addButton.className = "cart-button";
    addButton.dataset.action = "add";
    addButton.textContent = "In winkelmandje";

    actions.removeChild(counter);
    actions.appendChild(addButton);
  }
}

// PRODUCTREGEL IN WINKELMANDJE MAKEN

function createCartItem(product) {
  const item = document.createElement("li");
  item.className = "cart-item";

  const itemImage = document.createElement("div");
  itemImage.className = "cart-item-image";
  itemImage.style.backgroundImage = "url('" + product.image + "')";

  const itemInfo = document.createElement("div");
  itemInfo.className = "cart-item-info";

  const name = document.createElement("p");
  name.className = "cart-item-name";
  name.textContent = product.name;

  const details = document.createElement("div");
  details.className = "cart-item-details";

  const price = document.createElement("span");
  price.textContent = formatPrice(product.price);

  const quantity = document.createElement("span");
  quantity.textContent = "×" + product.quantity;

  details.appendChild(price);
  details.appendChild(quantity);

  itemInfo.appendChild(name);
  itemInfo.appendChild(details);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-cart-item";
  removeButton.textContent = "×";
  removeButton.setAttribute("aria-label", "Product verwijderen");

  removeButton.addEventListener("click", () => {
    removeFromCart(product);
  });

  item.appendChild(itemImage);
  item.appendChild(itemInfo);
  item.appendChild(removeButton);

  return item;
}

// WINKELMANDJE BIJWERKEN

function updateCart() {
  let totalQuantity = 0;
  let subtotal = 0;

  cartItems.textContent = "";

  shopItems.forEach((product) => {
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

// PRODUCT UIT VERLANGLIJST VERWIJDEREN

function removeFromWishlist(product) {
  product.inWishlist = false;

  updateWishlist();
}

// VERLANGLIJST BIJWERKEN

function updateWishlist() {
  wishlistItems.textContent = "";

  shopItems.forEach((product) => {
    const wishlistButton = product.card.querySelector(".wishlist-button");

    wishlistButton.classList.toggle("active", product.inWishlist);
    wishlistButton.textContent = product.inWishlist ? "♥" : "♡";

    wishlistButton.setAttribute("aria-pressed", product.inWishlist);

    if (product.inWishlist) {
      wishlistButton.setAttribute("aria-label", "Verwijderen uit verlanglijst");

      const chip = document.createElement("li");
      chip.className = "wishlist-chip";

      const name = document.createElement("span");
      name.textContent = product.name;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-wishlist-item";
      removeButton.textContent = "×";

      removeButton.addEventListener("click", () => {
        removeFromWishlist(product);
      });

      chip.appendChild(name);
      chip.appendChild(removeButton);

      wishlistItems.appendChild(chip);
    } else {
      wishlistButton.setAttribute("aria-label", "Toevoegen aan verlanglijst");
    }
  });

  emptyWishlistMessage.hidden = wishlistItems.children.length > 0;
}

// BESTELLING TONEN

function updateCheckout() {
  checkoutItems.textContent = "";

  let total = 0;

  shopItems.forEach((product) => {
    if (product.quantity > 0) {
      const productTotal = product.price * product.quantity;

      total += productTotal;

      const item = document.createElement("li");
      item.className = "checkout-item";

      const name = document.createElement("span");
      name.className = "checkout-item-name";
      name.textContent = product.name + " ×" + product.quantity;

      const price = document.createElement("span");
      price.className = "checkout-item-price";
      price.textContent = formatPrice(productTotal);

      item.appendChild(name);
      item.appendChild(price);

      checkoutItems.appendChild(item);
    }
  });

  checkoutTotalPrice.textContent = formatPrice(total);
}

// AFREKENEN

checkoutButton.addEventListener("click", () => {
  if (shopItems.every((product) => product.quantity === 0)) {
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

  // Alleen gekochte producten verwijderen uit de wishlist
  shopItems.forEach((product) => {
    if (product.quantity > 0) {
      product.quantity = 0;
      product.inWishlist = false;
    }
  });

  updateCart();
  updateWishlist();
});

// KNOPPEN OP PRODUCTKAARTEN

productList.addEventListener("click", (event) => {
  const card = event.target.closest(".shop-product");

  if (!card) {
    return;
  }

  const id = Number(card.dataset.id);
  const product = shopItems.find((item) => item.id === id);

  if (!product) {
    return;
  }

  // Winkelmandje-knoppen
  const cartButton = event.target.closest(".cart-button");

  if (cartButton) {
    const action = cartButton.dataset.action;

    if (action === "add") {
      addToCart(product);
    } else if (action === "decrease") {
      changeQuantity(product, -1);
    } else if (action === "increase") {
      changeQuantity(product, 1);
    }
  }

  // Wishlist-knop
  if (event.target.closest(".wishlist-button")) {
    toggleWishlist(product);
  }
});

createProductCards();
updateCart();
updateWishlist();
