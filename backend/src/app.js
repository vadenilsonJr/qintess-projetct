require("dotenv").config();
require("./database");

const express = require("express");
const cors = require("cors");
const { errorHandler } = require("./middlewares/errorHandler");
const logger = require("./config/logger");
const funcionarioRoutes = require("./routes/funcionarioRoutes");
const dependenteRoutes = require("./routes/dependenteRoutes");
const setupSwagger = require("./config/swagger");

const app = express();

app.use(cors());
app.use(express.json());

setupSwagger(app);

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
});

app.use("/qintess", funcionarioRoutes);
app.use("/qintess", dependenteRoutes);

app.use(errorHandler);

module.exports = app;
