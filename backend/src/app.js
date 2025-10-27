const express = require("express");
const cors = require("cors");
require("./database");

const funcionarioRoutes = require("./routes/funcionarioRoutes");
const dependenteRoutes = require("./routes/dependenteRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/qintess", funcionarioRoutes);
app.use("/qintess", dependenteRoutes);

module.exports = app;
