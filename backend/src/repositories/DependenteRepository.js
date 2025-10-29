const Dependente = require("../models/Dependente");

class DependenteRepository {
  async findAll() {
    return await Dependente.findAll();
  }

  async findById(id) {
    return await Dependente.findByPk(id);
  }

  async create(data) {
    return await Dependente.create(data);
  }

  async update(id, data) {
    const [affected] = await Dependente.update(data, { where: { id } });
    return affected;
  }

  async delete(id) {
    return await Dependente.destroy({ where: { id } });
  }
}

module.exports = new DependenteRepository();
