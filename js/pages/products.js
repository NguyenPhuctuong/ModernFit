import { getAllProducts, getCategories, filterProducts, sortProducts } from "../api/productApi.js";
import { renderProductCards } from "../components/cards.js";
import { renderLoading, clearState, renderEmpty } from "../components/state.js";
import { addToCart } from "../utils/storage.js";
import { debounce } from "../utils/helpers.js";
import { showToast } from "../components/toast.js";
import { refreshHeaderCounts } from "../components/header.js";

const loading = document.getElementById("productsLoading");
const list = document.getElementById("productsList");
const empty = document.getElementById("productsEmpty");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const sortSelect = document.getElementById("sortSelect");

let allProducts = [];
let filteredProducts = [];

function bindActions() {
  document.querySelectorAll(".add-cart-btn").forEach(button => {
    button.addEventListener("click", () => {
      const product = filteredProducts.find(item => item.id === Number(button.dataset.id));
      addToCart(product);
      showToast("Đã thêm vào giỏ hàng");
      refreshHeaderCounts();
    });
  });
}

function applyFilters() {
  filteredProducts = sortProducts(
    filterProducts(allProducts, searchInput.value, categorySelect.value),
    sortSelect.value
  );

  if (!filteredProducts.length) {
    list.innerHTML = "";
    renderEmpty(empty, "Không tìm thấy sản phẩm.");
    return;
  }
  empty.innerHTML = "";
  renderProductCards(filteredProducts, list);
  bindActions();
}

async function init() {
  try {
    renderLoading(loading, "Đang tải danh sách sản phẩm...");
    const [products, categories] = await Promise.all([getAllProducts(), getCategories()]);
    allProducts = products.filter(item => ["men's clothing","women's clothing"].includes(item.category));
    filteredProducts = [...allProducts];
    categorySelect.innerHTML = `<option value="all">Tất cả danh mục</option>${categories.filter(c => ["men's clothing","women's clothing"].includes(c)).map(c => `<option value="${c}">${c}</option>`).join("")}`;
    clearState(loading);
    renderProductCards(filteredProducts, list);
    bindActions();
  } catch {
    renderEmpty(empty, "Không thể tải sản phẩm.");
  }
}

searchInput?.addEventListener("input", debounce(applyFilters, 250));
categorySelect?.addEventListener("change", applyFilters);
sortSelect?.addEventListener("change", applyFilters);

init();
