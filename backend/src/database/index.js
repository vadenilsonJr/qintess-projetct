const { Sequelize } = require("sequelize");
const config = require("../config");
const Funcionario = require("../models/Funcionario");
const Dependente = require("../models/Dependente");

const connection = new Sequelize(
  config.db.name,
  config.db.user,
  config.db.pass,
  {
    host: config.db.host,
    port: config.db.port,
    dialect: config.db.dialect,
    logging: config.env === "development" ? console.log : false,
  }
);

Funcionario.init(connection);
Dependente.init(connection);

Funcionario.associate(connection.models);
Dependente.associate(connection.models);

module.exports = connection;
