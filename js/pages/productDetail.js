import { getProductById } from "../api/productApi.js";
import { getQueryParam } from "../utils/helpers.js";
import { formatPrice } from "../utils/format.js";
import { addToCart } from "../utils/storage.js";
import { renderLoading, clearState, renderEmpty } from "../components/state.js";
import { showToast } from "../components/toast.js";
import { refreshHeaderCounts } from "../components/header.js";

const loading = document.getElementById("detailLoading");
const detail = document.getElementById("productDetail");

function renderProduct(product) {
  detail.innerHTML = `
    <section class="detail-wrap">
      <article class="detail-card">
        <div class="detail-media"><img src="${product.image}" alt="${product.title}" /></div>
      </article>
      <article class="detail-card detail-info">
        <span class="kicker">${product.category}</span>
        <h1>${product.title}</h1>
        <div class="detail-meta">
          <span>⭐ ${product.rating.rate}</span>
          <span>${product.rating.count} reviews</span>
        </div>
        <div class="detail-price">${formatPrice(product.price)}</div>
        <p class="detail-desc">${product.description}</p>
        <div class="detail-actions">
          <button id="addCartBtn" class="btn btn-primary">Add to Cart</button>
          <a href="./cart.html" class="btn btn-secondary">Go to Cart</a>
        </div>
      </article>
    </section>
  `;

  document.getElementById("addCartBtn")?.addEventListener("click", () => {
    addToCart(product);
    showToast("Đã thêm vào giỏ hàng");
    refreshHeaderCounts();
  });
}

async function init() {
  const id = getQueryParam("id");
  if (!id) return;
  try {
    renderLoading(loading, "Đang tải chi tiết sản phẩm...");
    const product = await getProductById(id);
    clearState(loading);
    renderProduct(product);
  } catch {
    renderEmpty(detail, "Không thể tải chi tiết sản phẩm.");
  }
}
init();
