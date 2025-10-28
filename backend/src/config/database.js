const path = require("path");
const dotenv = require("dotenv");

// Detecta qual arquivo .env deve ser usado
const envFile =
  process.env.NODE_ENV === "production"
    ? ".env"
    : `.env.${process.env.NODE_ENV || "development"}`;

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

// Carrega o módulo de configuração correspondente
const environments = {
  development: require("./env/development"),
  production: require("./env/production"),
  test: require("./env/test"),
};

const currentEnv = process.env.NODE_ENV || "development";
const config = environments[currentEnv];

console.log("Sequelize carregando ambiente:", currentEnv);
console.log("DB_HOST:", config.db.host);
console.log("DB_NAME:", config.db.name);

module.exports = {
  dialect: "postgres",
  host: config.db.host,
  port: config.db.port,
  username: config.db.user,
  password: config.db.pass,
  database: config.db.name,
  define: {
    timestamps: true,
    underscored: true,
    underscoredAll: true,
  },
};
