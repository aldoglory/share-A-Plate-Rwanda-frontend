import api from "../api/api";

export const getAllCollectionPoints = () => api.get("/collection-points/all");
export const getFreeCollectionPoints = () => api.get("/collection-points/free");
export const createCollectionPoint = (data) => api.post("/collection-points/save", data);
export const updateCollectionPoint = (id, data) => api.put(`/collection-points/update/${id}`, data);
export const deleteCollectionPoint = (id) => api.delete(`/collection-points/delete/${id}`);
