const Sequelize = require("sequelize");
const { Model } = Sequelize;

class Funcionario extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        email: Sequelize.STRING,
      },
      { sequelize, tableName: "funcionario" }
    );
  }

  static associate(models) {
    this.hasMany(models.Dependente, { foreignKey: "funcionario_id" });
  }
}

module.exports = Funcionario;
