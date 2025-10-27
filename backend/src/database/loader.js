const Funcionario = require("../models/Funcionario");
const Dependente = require("../models/Dependente");

module.exports = (sequelize) => {
  const models = [Funcionario, Dependente];
  models.forEach((m) => m.init(sequelize));
  models.forEach((m) => m.associate && m.associate(sequelize.models));
  return sequelize;
};
