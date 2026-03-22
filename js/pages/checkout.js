import { getCart, getCartCount, getCartTotal, clearCart } from "../utils/storage.js";
import { formatPrice } from "../utils/format.js";
import { renderEmpty } from "../components/state.js";
import { showToast } from "../components/toast.js";
import { refreshHeaderCounts } from "../components/header.js";

const summary = document.getElementById("checkoutSummary");
const form = document.getElementById("checkoutForm");
const message = document.getElementById("checkoutMessage");

function renderSummary() {
  const cart = getCart();
  if (!cart.length) {
    renderEmpty(summary, "Không có sản phẩm để thanh toán.");
    return;
  }

  summary.innerHTML = `
    <aside class="cart-summary">
      <h3>Đơn hàng của bạn</h3>
      ${cart.map(item => `<div class="summary-row"><span>${item.title} x${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong></div>`).join("")}
      <div class="summary-row summary-total"><span>Tổng tiền</span><strong>${formatPrice(getCartTotal())}</strong></div>
    </aside>
  `;
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!getCart().length) return;
  clearCart();
  message.innerHTML = `<div class="auth-message success">Đặt hàng thành công. Cảm ơn bạn đã mua sắm tại ModernFit.</div>`;
  showToast("Mua hàng thành công");
  refreshHeaderCounts();
  renderSummary();
  form.reset();
});

renderSummary();
