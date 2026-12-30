document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartCountEl = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastMsgEl = document.getElementById("cartToastMessage");
  const cartToast = bootstrap.Toast.getOrCreateInstance(toastEl);

  function updateCartUI() {
    cartCountEl.textContent = cart.length;
    cartItemsEl.innerHTML = "";

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<li class="list-group-item text-muted">Your cart is currently empty.</li>';
      cartTotalEl.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      cartItemsEl.appendChild(li);
    });

    cartTotalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      cart.push({ name, price });
      updateCartUI();

      toastMsgEl.textContent = `${name} added to cart!`;
      cartToast.show();
    });
  });

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      updateCartUI();
    });
  }

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      if (!contactForm.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      contactForm.classList.add("was-validated");
    });
  }
});