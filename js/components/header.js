import { getCurrentUser, logoutUser, getCartCount, getAdminProducts } from "../utils/storage.js";

function currentPage() {
  return window.location.pathname.split("/").pop() || "index.html";
}
function active(page) {
  return currentPage() === page ? "active" : "";
}

export function renderHeader() {
  const host = document.getElementById("siteHeader");
  if (!host) return;
  const user = getCurrentUser();

  host.innerHTML = `
    <div class="site-header">
      <div class="container navbar">
        <a href="./index.html" class="brand">
          <img src="./assets/logo.svg" alt="ModernFit logo" />
          ModernFit
        </a>
        <nav class="nav-links">
          <a class="nav-link ${active("index.html")}" href="./index.html">Trang chủ</a>
          <a class="nav-link ${active("products.html")}" href="./products.html">Sản phẩm</a>
          <a class="nav-link badge-wrap ${active("cart.html")}" href="./cart.html">Giỏ hàng <span class="badge" id="cartCount">${getCartCount()}</span></a>
          <a class="nav-link badge-wrap ${active("admin.html")}" href="./admin.html">Admin <span class="badge" id="adminCount">${getAdminProducts().length}</span></a>
        </nav>
        <div class="nav-actions">
          ${user
            ? `<span class="user-chip">Hi, ${user.name}</span><button id="logoutBtn" class="btn btn-secondary">Đăng xuất</button>`
            : `<a href="./login.html" class="btn btn-secondary">Đăng nhập</a><a href="./register.html" class="btn btn-primary">Đăng ký</a>`}
        </div>
      </div>
    </div>
  `;

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    logoutUser();
    window.location.href = "./login.html";
  });
}
export function refreshHeaderCounts() {
  const cartCount = document.getElementById("cartCount");
  const adminCount = document.getElementById("adminCount");
  if (cartCount) cartCount.textContent = getCartCount();
  if (adminCount) adminCount.textContent = getAdminProducts().length;
}
