import api from "./api";

export const getDependentes = () => api.get("/dependentes");
export const createDependente = (data) => api.post("/dependente", data);
export const updateDependente = (id, data) =>
  api.put(`/dependente/${id}`, data);
export const deleteDependente = (id) => api.delete(`/dependente/${id}`);
