module.exports = {
  env: "development",
  app: {
    port: process.env.PORT || 3333,
  },
  db: {
    host: process.env.DB_HOST || "192.168.0.200",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "postgres",
    pass: process.env.DB_PASS || "postgres",
    name: process.env.DB_NAME || "qintess_dev",
    dialect: "postgres",
  },
  logLevel: "debug",
};
