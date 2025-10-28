module.exports = {
  env: "production",
  app: {
    port: process.env.PORT || 3333,
  },
  db: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER,
    pass: process.env.DB_PASS,
    name: process.env.DB_NAME || "qintess",
    dialect: "postgres",
  },
  logLevel: "info",
};
