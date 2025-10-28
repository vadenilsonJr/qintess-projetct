const { Model, DataTypes } = require("sequelize");

class Dependente extends Model {
  static init(sequelize) {
    super.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "O nome do dependente é obrigatório" },
            len: { args: [3, 100], msg: "O nome deve ter entre 3 e 100 caracteres" },
          },
        },
        telefone: {
          type: DataTypes.STRING,
          allowNull: false,
          validate: {
            notEmpty: { msg: "O telefone é obrigatório" },
            is: {
              args: [/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/],
              msg: "Telefone inválido. Use o formato (XX) XXXXX-XXXX",
            },
          },
        },
        status: {
          type: DataTypes.ENUM("ATIVO", "INATIVO"),
          allowNull: false,
          validate: {
            isIn: {
              args: [["ATIVO", "INATIVO"]],
              msg: "O status deve ser ATIVO ou INATIVO",
            },
          },
        },
        funcionario_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          validate: {
            notNull: { msg: "O ID do funcionário é obrigatório" },
            isInt: { msg: "O ID do funcionário deve ser um número inteiro" },
            min: { args: [1], msg: "O ID do funcionário deve ser válido" },
          },
        },
      },
      {
        sequelize,
        tableName: "dependente",
        underscored: true,
      }
    );
  }

  static associate(models) {
    this.belongsTo(models.Funcionario, { foreignKey: "funcionario_id" });
  }
}

module.exports = Dependente;
