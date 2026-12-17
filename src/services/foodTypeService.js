import api from "../api/api";

export const getAllFoodTypes = () => api.get("/food-types/all");
export const createFoodType = (data) => api.post("/food-types/save", data);
export const updateFoodType = (id, data) => api.put(`/food-types/update/${id}`, data);
export const deleteFoodType = (id) => api.delete(`/food-types/delete/${id}`);
