import { getAdminProducts, upsertAdminProduct, deleteAdminProduct } from "../utils/storage.js";
import { formatPrice } from "../utils/format.js";
import { renderEmpty } from "../components/state.js";
import { showToast } from "../components/toast.js";
import { openModal, closeModal } from "../components/modal.js";
import { refreshHeaderCounts } from "../components/header.js";

const form = document.getElementById("adminForm");
const resetBtn = document.getElementById("resetBtn");
const list = document.getElementById("adminList");
const empty = document.getElementById("adminEmpty");
const deleteModal = document.getElementById("deleteModal");
const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
const cancelDeleteBtn = document.getElementById("cancelDeleteBtn");
let deletingId = null;

function resetForm() {
  form.reset();
  document.getElementById("editId").value = "";
}

function renderList() {
  const items = getAdminProducts();
  if (!items.length) {
    list.innerHTML = "";
    renderEmpty(empty, "Chưa có sản phẩm local nào.");
    refreshHeaderCounts();
    return;
  }

  empty.innerHTML = "";
  list.innerHTML = items.map(item => `
    <article class="cart-item">
      <div class="cart-thumb"><img src="${item.image}" alt="${item.title}" /></div>
      <div>
        <h3 class="cart-title">${item.title}</h3>
        <p class="cart-meta">${item.category}</p>
        <p class="cart-meta">${formatPrice(item.price)}</p>
      </div>
      <button class="btn btn-secondary edit-btn" data-id="${item.id}">Sửa</button>
      <button class="btn btn-danger delete-btn" data-id="${item.id}">Xóa</button>
    </article>
  `).join("");

  document.querySelectorAll(".edit-btn").forEach(button => {
    button.addEventListener("click", () => {
      const item = items.find(product => product.id === button.dataset.id);
      document.getElementById("editId").value = item.id;
      document.getElementById("title").value = item.title;
      document.getElementById("price").value = item.price;
      document.getElementById("category").value = item.category;
      document.getElementById("image").value = item.image;
      document.getElementById("description").value = item.description || "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", () => {
      deletingId = button.dataset.id;
      openModal(deleteModal);
    });
  });

  refreshHeaderCounts();
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const editId = document.getElementById("editId").value;
  const item = {
    id: editId || `local-${Date.now()}`,
    title: document.getElementById("title").value.trim(),
    price: Number(document.getElementById("price").value),
    category: document.getElementById("category").value.trim(),
    image: document.getElementById("image").value.trim(),
    description: document.getElementById("description").value.trim(),
    rating: { rate: 4.8, count: 10 }
  };
  upsertAdminProduct(item);
  showToast(editId ? "Đã cập nhật sản phẩm" : "Đã thêm sản phẩm");
  resetForm();
  renderList();
});

resetBtn?.addEventListener("click", resetForm);

confirmDeleteBtn?.addEventListener("click", () => {
  if (deletingId) {
    deleteAdminProduct(deletingId);
    showToast("Đã xóa sản phẩm");
    deletingId = null;
    closeModal(deleteModal);
    renderList();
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

renderList();
