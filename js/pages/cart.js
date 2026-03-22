import { getCart, updateCartQuantity, removeFromCart, getCartCount, getCartTotal } from "../utils/storage.js";
import { formatPrice } from "../utils/format.js";
import { renderEmpty } from "../components/state.js";
import { openModal, closeModal } from "../components/modal.js";
import { showToast } from "../components/toast.js";
import { refreshHeaderCounts } from "../components/header.js";

const cartList = document.getElementById("cartList");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");
const deleteModal = document.getElementById("deleteModal");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
let deletingId = null;

function renderCart() {
  const cart = getCart();
  if (!cart.length) {
    cartList.innerHTML = "";
    cartSummary.innerHTML = "";
    renderEmpty(cartEmpty, "Giỏ hàng của bạn đang trống.");
    refreshHeaderCounts();
    return;
  }

  cartEmpty.innerHTML = "";
  cartList.innerHTML = `
    <div class="cart-list">
      ${cart.map(item => `
        <article class="cart-item">
          <div class="cart-thumb"><img src="${item.image}" alt="${item.title}" /></div>
          <div>
            <h3 class="cart-title">${item.title}</h3>
            <p class="cart-meta">${item.category}</p>
            <p class="cart-meta">${formatPrice(item.price)}</p>
          </div>
          <div class="qty-box">
            <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
            <strong>${item.quantity}</strong>
            <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
          </div>
          <button class="btn btn-danger remove-btn" data-id="${item.id}">Xóa</button>
        </article>
      `).join("")}
    </div>
  `;

  cartSummary.innerHTML = `
    <aside class="cart-summary">
      <h3>Tóm tắt đơn hàng</h3>
      <div class="summary-row"><span>Số lượng</span><strong>${getCartCount()}</strong></div>
      <div class="summary-row"><span>Vận chuyển</span><strong>Free</strong></div>
      <div class="summary-row summary-total"><span>Tổng tiền</span><strong>${formatPrice(getCartTotal())}</strong></div>
      <a href="./checkout.html" class="btn btn-primary btn-block">Buy</a>
    </aside>
  `;

  document.querySelectorAll(".qty-btn").forEach(button => {
    button.addEventListener("click", () => {
      updateCartQuantity(Number(button.dataset.id), button.dataset.action);
      renderCart();
    });
  });

  document.querySelectorAll(".remove-btn").forEach(button => {
    button.addEventListener("click", () => {
      deletingId = Number(button.dataset.id);
      openModal(deleteModal);
    });
  });

  refreshHeaderCounts();
}

confirmDeleteBtn?.addEventListener("click", () => {
  if (deletingId !== null) {
    removeFromCart(deletingId);
    showToast("Đã xóa sản phẩm");
    deletingId = null;
    closeModal(deleteModal);
    renderCart();
  }
});
cancelDeleteBtn?.addEventListener("click", () => {
  deletingId = null;
  closeModal(deleteModal);
});
deleteModal?.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    deletingId = null;
    closeModal(deleteModal);
  }
});

renderCart();
