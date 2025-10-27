const Dependente = require("../models/Dependente");

module.exports = {
  async index(req, res) {
    try {
      const dependentes = await Dependente.findAll();
      return res.json(dependentes);
    } catch (err) {
      console.error(err);
      return res.status(400).json({ error: "Erro ao listar dependentes" });
    }
  },

  async store(req, res) {
    try {
      const { funcionario_id, name, telefone, status } = req.body;
      if (!funcionario_id || !funcionario_id.toString().trim()) {
        return res
          .status(400)
          .json({ error: "ID do funcionário é obrigatório" });
      }
      if (!name || !name.trim()) {
        return res
          .status(400)
          .json({ error: "Nome do dependente é obrigatório" });
      }
      if (name.length < 3) {
        return res
          .status(400)
          .json({ error: "Nome do dependente deve ter ao menos 3 caracteres" });
      }
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(name)) {
        return res.status(400).json({
          error: "Nome do dependente deve conter apenas letras e espaços",
        });
      }
      if (!telefone || !telefone.trim()) {
        return res
          .status(400)
          .json({ error: "Telefone do dependente é obrigatório" });
      }
      if (!/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(telefone)) {
        return res.status(400).json({
          error: "Telefone inválido, Ex: (XX) XXXXX-XXXX",
        });
      }
      if (!status || !status.trim()) {
        return res.status(400).json({
          error: "Status do dependente é obrigatório",
        });
      }
      const dependente = await Dependente.create({
        funcionario_id,
        name,
        telefone,
        status,
      });
      return res.status(201).json(dependente);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao criar dependente" });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, telefone, status } = req.body;
      const dependente = await Dependente.findByPk(id);
      if (!dependente) {
        return res.status(404).json({ error: "Dependente não encontrado" });
      }
      if (!name || !name.trim()) {
        return res
          .status(400)
          .json({ error: "Nome do dependente é obrigatório" });
      }
      if (name.length < 3) {
        return res
          .status(400)
          .json({ error: "Nome do dependente deve ter ao menos 3 caracteres" });
      }
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(name)) {
        return res.status(400).json({
          error: "Nome do dependente deve conter apenas letras e espaços",
        });
      }
      if (!telefone || !telefone.trim()) {
        return res
          .status(400)
          .json({ error: "Telefone do dependente é obrigatório" });
      }
      if (!/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(telefone)) {
        return res.status(400).json({
          error: "Telefone inválido, Ex: (XX) XXXXX-XXXX",
        });
      }
      if (!status || !status.trim()) {
        return res.status(400).json({
          error: "Status do dependente é obrigatório",
        });
      }
      await Dependente.update({ name, telefone, status }, { where: { id } });
      return res
        .status(200)
        .json({ message: "dependente atualizado com sucesso." });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao atualizar dependente" });
    }
  },

  async destroy(req, res) {
    try {
      const { id } = req.params;
      const dependente = await Dependente.findByPk(id);
      if (!dependente) {
        return res.status(404).json({ error: "Dependente não encontrado" });
      }
      await Dependente.destroy();
      return res
        .status(204)
        .json({ message: "dependente removido com sucesso." });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao excluir dependente" });
    }
  },
};
