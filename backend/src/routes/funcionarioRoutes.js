const { Router } = require("express");
const funcionarioController = require("../controllers/funcionarioController");
const router = Router();

/**
 * @swagger
 * tags:
 *   - name: Funcionários
 *     description: Endpoints de gerenciamento de funcionários
 */

/**
 * @swagger
 * /funcionarios:
 *   get:
 *     summary: Lista todos os funcionários
 *     tags: [Funcionários]
 *     responses:
 *       200:
 *         description: Lista de funcionários retornada com sucesso
 */
router.get("/funcionarios", funcionarioController.list);

/**
 * @swagger
 * /funcionario/{id}:
 *   get:
 *     summary: Busca um funcionário pelo ID
 *     tags: [Funcionários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: ID do funcionário
 *     responses:
 *       200:
 *         description: Funcionário encontrado com sucesso
 *       404:
 *         description: Funcionário não encontrado
 */
router.get("/funcionario/:id", funcionarioController.getById);

/**
 * @swagger
 * /funcionario:
 *   post:
 *     summary: Cria um novo funcionário
 *     tags: [Funcionários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email]
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *     responses:
 *       201:
 *         description: Funcionário criado com sucesso
 *       400:
 *         description: Erro de validação
 */
router.post("/funcionario", funcionarioController.create);

/**
 * @swagger
 * /funcionario/{id}:
 *   put:
 *     summary: Atualiza os dados de um funcionário
 *     tags: [Funcionários]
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
 *               email: { type: string }
 *     responses:
 *       200:
 *         description: Funcionário atualizado com sucesso
 *       404:
 *         description: Funcionário não encontrado
 */
router.put("/funcionario/:id", funcionarioController.update);

/**
 * @swagger
 * /funcionario/{id}:
 *   delete:
 *     summary: Remove um funcionário
 *     tags: [Funcionários]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *     responses:
 *       204:
 *         description: Funcionário removido com sucesso
 *       404:
 *         description: Funcionário não encontrado
 */
router.delete("/funcionario/:id", funcionarioController.delete);

module.exports = router;
