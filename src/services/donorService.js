import api from "../api/api";

export const getAllDonors = () => api.get("/donors/all");
export const getDonorById = (id) => api.get(`/donors/${id}`);
export const createDonor = (data) => api.post("/donors/save", data);
export const updateDonor = (id, data) => api.put(`/donors/update/${id}`, data);
export const deleteDonor = (id) => api.delete(`/donors/delete/${id}`);

export const addFoodTypeToDonor = (donorId, foodTypeId) =>
  api.put(`/donors/${donorId}/food-types/${foodTypeId}`);

// Move a donor to another collection point
export const changeDonorCollectionPoint = (donorId, pointNumber) =>
  api.patch(`/donors/${donorId}/collection-point`, null, { params: { pointNumber } });
