const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./database");
const { errorHandler } = require("./middlewares/errorHandler");
const logger = require("./config/logger");
const funcionarioRoutes = require("./routes/funcionarioRoutes");
const dependenteRoutes = require("./routes/dependenteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
});

app.use("/qintess", funcionarioRoutes);
app.use("/qintess", dependenteRoutes);

app.use(errorHandler);

module.exports = app;
