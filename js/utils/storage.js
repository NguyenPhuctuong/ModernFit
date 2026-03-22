import { STORAGE_KEYS } from "./constants.js";

function read(key, fallback) {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : fallback;
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function registerUser(user) {
  const users = read(STORAGE_KEYS.USERS, []);
  const exists = users.some(item => item.email.toLowerCase() === user.email.toLowerCase());
  if (exists) return { success: false, message: "Email đã tồn tại." };
  users.push(user);
  write(STORAGE_KEYS.USERS, users);
  return { success: true, message: "Đăng ký thành công." };
}

export function loginUser(email, password) {
  const users = read(STORAGE_KEYS.USERS, []);
  const found = users.find(item => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
  if (!found) return { success: false, message: "Email hoặc mật khẩu không đúng." };
  write(STORAGE_KEYS.CURRENT_USER, { name: found.name, email: found.email });
  return { success: true, message: "Đăng nhập thành công." };
}

export function getCurrentUser() {
  return read(STORAGE_KEYS.CURRENT_USER, null);
}
export function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

export function getCart() {
  return read(STORAGE_KEYS.CART, []);
}
export function saveCart(cart) {
  write(STORAGE_KEYS.CART, cart);
}
export function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart(cart);
}
export function updateCartQuantity(productId, action) {
  const updated = getCart()
    .map(item => {
      if (item.id === productId) {
        if (action === "increase") item.quantity += 1;
        if (action === "decrease") item.quantity -= 1;
      }
      return item;
    })
    .filter(item => item.quantity > 0);
  saveCart(updated);
}
export function removeFromCart(productId) {
  saveCart(getCart().filter(item => item.id !== productId));
}
export function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}
export function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}
export function clearCart() {
  localStorage.removeItem(STORAGE_KEYS.CART);
}

export function getAdminProducts() {
  return read(STORAGE_KEYS.ADMIN_PRODUCTS, []);
}
export function saveAdminProducts(items) {
  write(STORAGE_KEYS.ADMIN_PRODUCTS, items);
}
export function upsertAdminProduct(product) {
  const items = getAdminProducts();
  const index = items.findIndex(item => item.id === product.id);
  if (index >= 0) items[index] = product;
  else items.unshift(product);
  saveAdminProducts(items);
}
export function deleteAdminProduct(productId) {
  saveAdminProducts(getAdminProducts().filter(item => item.id !== productId));
}
