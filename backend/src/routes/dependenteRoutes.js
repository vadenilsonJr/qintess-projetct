const { Router } = require("express");
const dependenteController = require("../controllers/dependenteController");
const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Dependentes
 *     description: Endpoints de gerenciamento de dependentes
 */

/**
 * @swagger
 * /dependentes:
 *   get:
 *     summary: Lista todos os dependentes
 *     tags: [Dependentes]
 *     responses:
 *       200:
 *         description: Lista de dependentes retornada com sucesso
 */
router.get("/dependentes", dependenteController.list);

/**
 * @swagger
 * /dependente/{id}:
 *   get:
 *     summary: Busca um dependente pelo ID
 *     tags: [Dependentes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: ID do dependente
 *     responses:
 *       200:
 *         description: Dependente encontrado com sucesso
 *       404:
 *         description: Dependente não encontrado
 */
router.get("/dependente/:id", dependenteController.getById);

/**
 * @swagger
 * /dependente:
 *   post:
 *     summary: Cria um novo dependente
 *     tags: [Dependentes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, telefone, status, funcionario_id]
 *             properties:
 *               name: { type: string }
 *               telefone: { type: string }
 *               status: { type: string }
 *               funcionario_id: { type: integer }
 *     responses:
 *       201:
 *         description: Dependente criado com sucesso
 */
router.post("/dependente", dependenteController.create);

/**
 * @swagger
 * /dependente/{id}:
 *   put:
 *     summary: Atualiza um dependente existente
 *     tags: [Dependentes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               telefone: { type: string }
 *               status: { type: string }
 *     responses:
 *       200:
 *         description: Dependente atualizado
 *       404:
 *         description: Dependente não encontrado
 */
router.put("/dependente/:id", dependenteController.update);

/**
 * @swagger
 * /dependente/{id}:
 *   delete:
 *     summary: Remove um dependente
 *     tags: [Dependentes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *     responses:
 *       204:
 *         description: Dependente removido com sucesso
 */
router.delete("/dependente/:id", dependenteController.delete);

module.exports = router;
