const Sequelize = require("sequelize");
const { Model } = Sequelize;

class Dependente extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        telefone: Sequelize.STRING,
        status: Sequelize.ENUM("ATIVO", "INATIVO"),
        funcionario_id: Sequelize.INTEGER,
      },
      { sequelize, tableName: "dependente" }
    );
  }

  static associate(models) {
    this.belongsTo(models.Funcionario, { foreignKey: "funcionario_id" });
  }
}

module.exports = Dependente;
