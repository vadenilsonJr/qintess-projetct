const Sequelize = require("sequelize");
const dbConfig = require("../config/database");

const Funcionario = require("../models/Funcionario");
const Dependente = require("../models/Dependente");

const connection = new Sequelize(dbConfig);

Funcionario.init(connection);
Dependente.init(connection);

Funcionario.associate && Funcionario.associate(connection.models);
Dependente.associate && Dependente.associate(connection.models);

module.exports = connection;
