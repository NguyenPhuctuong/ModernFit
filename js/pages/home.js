import { getAllProducts } from "../api/productApi.js";
import { renderProductCards } from "../components/cards.js";
import { renderLoading, clearState, renderEmpty } from "../components/state.js";
import { addToCart } from "../utils/storage.js";
import { showToast } from "../components/toast.js";
import { refreshHeaderCounts } from "../components/header.js";

const loading = document.getElementById("featuredLoading");
const list = document.getElementById("featuredProducts");
let products = [];

function bindActions() {
  document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", () => {
      const product = products.find(item => item.id === Number(button.dataset.id));
      addToCart(product);
      showToast("Đã thêm vào giỏ hàng");
      refreshHeaderCounts();
    });
  });
}

async function init() {
  try {
    renderLoading(loading, "Đang tải sản phẩm nổi bật...");
    products = (await getAllProducts()).filter(item => ["men's clothing","women's clothing"].includes(item.category)).slice(0, 4);
    clearState(loading);
    renderProductCards(products, list);
    bindActions();
  } catch {
    renderEmpty(loading, "Không thể tải sản phẩm.");
  }
}
init();
