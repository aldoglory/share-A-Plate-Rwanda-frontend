import api from "../api/api";

// Food a recipient has picked up, looked up by their registration number
export const getCollectedItemsOfRecipient = (registrationNumber) =>
  api.get(`/collected-items/recipient/${registrationNumber}`);

export const deleteCollectedItem = (id) => api.delete(`/collected-items/delete/${id}`);
