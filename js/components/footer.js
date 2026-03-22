export function renderFooter() {
  const host = document.getElementById("siteFooter");
  if (!host) return;

  host.innerHTML = `
    <div class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <h3 class="footer-title">ModernFit</h3>
            <p>Website bán quần áo sử dụng Fake Store API, có đầy đủ product list, detail, cart, checkout, login và admin.</p>
          </div>
          <div>
            <h3 class="footer-title">Danh mục</h3>
            <div class="footer-links">
              <a href="./index.html">Trang chủ</a>
              <a href="./products.html">Sản phẩm</a>
              <a href="./cart.html">Giỏ hàng</a>
            </div>
          </div>
          <div>
            <h3 class="footer-title">Tài khoản</h3>
            <div class="footer-links">
              <a href="./login.html">Đăng nhập</a>
              <a href="./register.html">Đăng ký</a>
              <a href="./admin.html">Admin</a>
            </div>
          </div>
        </div>
        <div class="footer-copy">Built with Fake Store API and localStorage.</div>
      </div>
    </div>
  `;
}
