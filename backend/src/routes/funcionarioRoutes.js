const { Router } = require("express");
const FuncionarioController = require("../controllers/FuncionarioController");

const router = Router();

router.get("/funcionarios", FuncionarioController.index);
router.post("/funcionario", FuncionarioController.store);
router.put("/funcionario/:id", FuncionarioController.update);
router.delete("/funcionario/:id", FuncionarioController.destroy);

module.exports = router;
