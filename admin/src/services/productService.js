import { api } from "./api";

export const productService = {
  getAll: async () => {
    const response = await api.get("/api/products");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/api/products/${id}`);
    return response.data;
  },

  create: async (payload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("price", payload.price);
    formData.append("status", payload.status);

    if (payload.image) {
      formData.append("image", payload.image);
    }

    const response = await api.post("/api/products", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  update: async (id, payload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("price", payload.price);
    formData.append("status", payload.status);

    if (payload.image instanceof File) {
      formData.append("image", payload.image);
    }

    const response = await api.put(`/api/products/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },

  remove: async (id) => {
    const response = await api.delete(`/api/products/${id}`);
    return response.data;
  },
};