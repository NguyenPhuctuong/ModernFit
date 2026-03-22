import { truncateText } from "../utils/helpers.js";
import { formatPrice } from "../utils/format.js";

export function renderProductCards(items, container) {
  if (!container) return;
  container.innerHTML = items.map(item => `
    <article class="product-card">
      <a href="./product-detail.html?id=${item.id}" class="product-media">
        <img src="${item.image}" alt="${item.title}" />
      </a>
      <p class="product-category">${item.category}</p>
      <h3 class="product-title">${truncateText(item.title, 52)}</h3>
      <div class="product-row">
        <span class="product-price">${formatPrice(item.price)}</span>
        <span class="product-rating">⭐ ${item.rating?.rate ?? 4.5}</span>
      </div>
      <div class="product-actions">
        <a href="./product-detail.html?id=${item.id}" class="btn btn-secondary">Xem chi tiết</a>
        <button class="btn btn-primary add-cart-btn" data-id="${item.id}">Add to Cart</button>
      </div>
    </article>
  `).join("");
}
