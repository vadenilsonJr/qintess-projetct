const { Model, DataTypes } = require("sequelize");

class Funcionario extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "O nome é obrigatório" },
            len: { args: [3, 100], msg: "O nome deve ter entre 3 e 100 caracteres" },
          },
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: { msg: "Este e-mail já está cadastrado" },
          validate: {
            notEmpty: { msg: "O e-mail é obrigatório" },
            isEmail: { msg: "Formato de e-mail inválido" },
          },
        },
      },
      {
        sequelize,
        tableName: "funcionario",
        underscored: true,
      }
    );
  }

  static associate(models) {
    this.hasMany(models.Dependente, { foreignKey: "funcionario_id" });
  }
}

module.exports = Funcionario;
