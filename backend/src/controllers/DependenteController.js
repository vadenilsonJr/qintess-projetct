const DependenteService = require("../service/DependenteService");

module.exports = {
  async index(req, res) {
    try {
      const dependentes = await DependenteService.listar();
      return res.json(dependentes);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ error: "Erro ao listar dependentes" });
    }
  },

  async store(req, res) {
    try {
      const dependente = await DependenteService.criar(req.body);
      return res.status(201).json(dependente);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ error: err.message || "Erro ao criar dependente" });
    }
  },

  async update(req, res) {
    try {
      const dependente = await DependenteService.atualizar(req.params.id, req.body);
      return res.json(dependente);
    } catch (err) {
      console.error(err);
      const status = /não encontrado/i.test(err.message) ? 404 : 400;
      return res.status(status).json({ error: err.message || "Erro ao atualizar dependente" });
    }
  },

  async destroy(req, res) {
    try {
      await DependenteService.remover(req.params.id);
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      const status = /não encontrado/i.test(err.message) ? 404 : 400;
      return res.status(status).json({ error: err.message || "Erro ao excluir dependente" });
    }
  },
};