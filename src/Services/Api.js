// services/api.js
const API_BASE_URL = "https://rupchorcha-backend.vercel.app";

export const api = {
  // Fetch products with filters
  async getProducts(filters = {}) {
    const {
      category = "ALL",
      search = "",
      tag = "",
      minPrice = "",
      maxPrice = "",
      sortBy = "featured",
      page = 1,
      limit = 12,
    } = filters;

    const params = new URLSearchParams();
    if (category !== "ALL") params.append("category", category);
    if (search) params.append("search", search);
    if (tag) params.append("tag", tag);
    if (minPrice) params.append("minPrice", minPrice);
    if (maxPrice) params.append("maxPrice", maxPrice);
    params.append("sortBy", sortBy);
    params.append("page", page);
    params.append("limit", limit);

    const response = await fetch(`${API_BASE_URL}/api/products?${params}`);
    return await response.json();
  },

  // Fetch all categories
  async getCategories() {
    const response = await fetch(`${API_BASE_URL}/api/categories`);
    return await response.json();
  },

  // Fetch all tags
  async getTags() {
    const response = await fetch(`${API_BASE_URL}/api/tags`);
    return await response.json();
  },

  // Fetch product by slug
  async getProductBySlug(slug) {
    const response = await fetch(`${API_BASE_URL}/api/products/${slug}`);
    return await response.json();
  },
};
