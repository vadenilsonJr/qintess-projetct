const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");
const config = require("../config");

const port = config.app.port;

const swaggerSpec = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Qintess API",
      version: "1.0.0",
      description: "Documentação interativa da API Qintess",
    },
    servers: [{ url: `http://localhost:${port}/qintess` }],
  },
  apis: ["./src/routes/*.js"],
});

const options = {
  customCssUrl:
    "https://cdn.jsdelivr.net/npm/swagger-ui-themes@3.0.0/themes/3.x/theme-flattop.css",
  swaggerOptions: {
    docExpansion: "none",
    defaultModelsExpandDepth: -1,
  },
};

function setupSwagger(app) {
  app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerSpec, options));
}

module.exports = setupSwagger;
