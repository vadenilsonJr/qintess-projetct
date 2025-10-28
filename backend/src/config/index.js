const path = require("path");
const dotenv = require("dotenv");

// seleciona qual .env usar
const envFile =
  process.env.NODE_ENV === "production"
    ? ".env"
    : `.env.${process.env.NODE_ENV || "development"}`;

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

const environments = {
  development: require("./env/development"),
  production: require("./env/production"),
  test: require("./env/test"),
};

const currentEnv = process.env.NODE_ENV || "development";
const config = environments[currentEnv];

console.log(`Ambiente carregado: ${currentEnv} (${envFile})`);

module.exports = config;
