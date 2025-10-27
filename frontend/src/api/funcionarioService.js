import api from "./api";

export const getFuncionarios = () => api.get("/funcionarios");
export const createFuncionario = (data) => api.post("/funcionario", data);
export const updateFuncionario = (id, data) =>
  api.put(`/funcionario/${id}`, data);
export const deleteFuncionario = (id) => api.delete(`/funcionario/${id}`);
