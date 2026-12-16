import api from "../api/api";

export const getAllDonors = () => api.get("/donors/all");
export const getDonorById = (id) => api.get(`/donors/${id}`);
export const createDonor =  (data) => api.post ("/donors/save",data);
export const updateDonor = (id, data) => api.put (`/donors/update/${id}`,data);
export const deleteDonor = (id) =>api.delete('/donors/delete/${id}');

//give a food type to a donor

export const addFoodTypeToDonor = (donorId, foodTypeId) => api.put(`/donors/${donorId}/food-types/${foodTypeId}`);

// move donor to another collection point 
export const changeDonorCollectionPoint = (donorId, pointNumber) => api.patch (`/donors/${donorId}/collection-point`, null, {params: {pointNumber}});