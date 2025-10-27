const Funcionario = require("../models/Funcionario");

module.exports = {
  async index(req, res) {
    try {
      const funcionarios = await Funcionario.findAll();
      return res.json(funcionarios);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao listar funcionarios" });
    }
  },

  async store(req, res) {
    try {
      const { name, email } = req.body;
      if (!name || !name.trim()) {
        return res
          .status(400)
          .json({ error: "Nome do funcionário é obrigatório" });
      }
      if (!email || !email.trim()) {
        return res
          .status(400)
          .json({ error: "Email do funcionário é obrigatório" });
      }
      const funcionario = await Funcionario.create({ name, email });
      return res.status(201).json(funcionario);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao criar funcionario" });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;
      const funcionario = await Funcionario.findByPk(id);
      if (!funcionario) {
        return res.status(404).json({ error: "Funcionário não encontrado" });
      }
      if (!name || !name.trim()) {
        return res
          .status(400)
          .json({ error: "Nome do funcionário é obrigatório" });
      }
      if (!email || !email.trim()) {
        return res
          .status(400)
          .json({ error: "Email do funcionário é obrigatório" });
      }
      await Funcionario.update({ name, email }, { where: { id } });
      return res.json({ message: "funcionario atualizado com sucesso." });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao atualizar funcionario" });
    }
  },

  async destroy(req, res) {
    try {
      const { id } = req.params;
      const funcionario = await Funcionario.findByPk(id);
      if (!funcionario) {
        return res.status(404).json({ error: "Funcionário não encontrado" });
      }
      await Funcionario.destroy({ where: { id } });
      return res.status(204).send();
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao excluir funcionario" });
    }
  },
};
