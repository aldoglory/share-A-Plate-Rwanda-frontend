import api from "../api/api";

export const getAllRecipients = () => api.get("/recipients/all");
export const createRecipient = (data) => api.post("/recipients/save", data);
export const updateRecipient = (id, data) => api.put(`/recipients/update/${id}`, data);
export const deleteRecipient = (id) => api.delete(`/recipients/delete/${id}`);

export const searchRecipientsByOrganisationName = (organisationName) =>
  api.get("/recipients/by-organisation-name", { params: { organisationName } });

export const getRecipientsOfDonor = (donorId) => api.get(`/recipients/of-donor/${donorId}`);
