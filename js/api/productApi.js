const BASE_URL = "https://fakestoreapi.com/products";

async function parseResponse(response, message) {
  if (!response.ok) throw new Error(message);
  return response.json();
}

export async function getAllProducts() {
  const response = await fetch(BASE_URL);
  return parseResponse(response, "Không thể tải sản phẩm.");
}
export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  return parseResponse(response, "Không thể tải chi tiết sản phẩm.");
}
export async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories`);
  return parseResponse(response, "Không thể tải danh mục.");
}
export function filterProducts(items, keyword = "", category = "all") {
  const search = keyword.toLowerCase().trim();
  return items.filter(item => {
    const matchKeyword = !search || item.title.toLowerCase().includes(search);
    const matchCategory = category === "all" || item.category === category;
    return matchKeyword && matchCategory;
  });
}
export function sortProducts(items, sortValue = "default") {
  const cloned = [...items];
  if (sortValue === "price-asc") return cloned.sort((a, b) => a.price - b.price);
  if (sortValue === "price-desc") return cloned.sort((a, b) => b.price - a.price);
  if (sortValue === "name-asc") return cloned.sort((a, b) => a.title.localeCompare(b.title));
  return cloned;
}
