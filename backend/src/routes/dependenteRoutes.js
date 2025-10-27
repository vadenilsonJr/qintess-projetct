const { Router } = require("express");
const DependenteController = require("../controllers/DependenteController");

const router = Router();

router.get("/dependentes", DependenteController.index);
router.post("/dependente", DependenteController.store);
router.put("/dependente/:id", DependenteController.update);
router.delete("/dependente/:id", DependenteController.destroy);

module.exports = router;
