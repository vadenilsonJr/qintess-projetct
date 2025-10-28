const Funcionario = require("../models/Funcionario");

class FuncionarioRepository {
  async findAll() {
    return await Funcionario.findAll();
  }

  async findById(id) {
    return await Funcionario.findByPk(id);
  }

  async create(data) {
    return await Funcionario.create(data);
  }

  async update(id, data) {
    const [affected] = await Funcionario.update(data, { where: { id } });
    return affected; // número de linhas afetadas
  }

  async delete(id) {
    return await Funcionario.destroy({ where: { id } });
  }
}

module.exports = new FuncionarioRepository();