const { create } = require("../models/Dependente");
const FuncionarioService = require("../service/FuncionarioService");

module.exports = {
  async list(req, res) {
    try {
      const funcionarios = await FuncionarioService.listar();
      return res.json(funcionarios);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao listar funcionarios" });
    }
  },

  async getById(req, res) {
    try {
      const funcionario = await FuncionarioService.buscarPorId(req.params.id);
      return res.json(funcionario);
    } catch (err) {
      console.error(err);
      const status = /não encontrado/i.test(err.message) ? 404 : 500;
      return res
        .status(status)
        .json({ error: err.message || "Erro ao buscar funcionario" });
    }
  },

  async create(req, res) {
    try {
      const funcionario = await FuncionarioService.criar(req.body);
      return res.status(201).json(funcionario);
    } catch (err) {
      console.error(err);
      return res
        .status(400)
        .json({ error: err.message || "Erro ao criar funcionario" });
    }
  },

  async update(req, res) {
    try {
      const funcionario = await FuncionarioService.atualizar(
        req.params.id,
        req.body
      );
      return res.json(funcionario);
    } catch (err) {
      console.error(err);
      const status = /não encontrado/i.test(err.message) ? 404 : 400;
      return res
        .status(status)
        .json({ error: err.message || "Erro ao atualizar funcionario" });
    }
  },

  async delete(req, res) {
    try {
      await FuncionarioService.remover(req.params.id);
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      const status = /não encontrado/i.test(err.message) ? 404 : 400;
      return res
        .status(status)
        .json({ error: err.message || "Erro ao excluir funcionario" });
    }
  },
};
