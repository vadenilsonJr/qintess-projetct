const FuncionarioRepository = require("../repositories/FuncionarioRepository");
const { AppError } = require("../middlewares/errorHandler");

class FuncionarioService {
  async listar() {
    return await FuncionarioRepository.findAll();
  }

  async buscarPorId(id) {
    const funcionario = await FuncionarioRepository.findById(id);
    if (!funcionario) {
      throw new AppError("Funcionário não encontrado", 404);
    }
    return funcionario;
  }

  async criar({ name, email }) {
    if (!name || !name.trim()) {
      throw new AppError("Nome do funcionário é obrigatório", 400);
    }
    if (!email || !email.trim()) {
      throw new AppError("Email do funcionário é obrigatório", 400);
    }
    return await FuncionarioRepository.create({ name, email });
  }

  async atualizar(id, { name, email }) {
    const funcionario = await FuncionarioRepository.findById(id);
    if (!funcionario) throw new AppError("Funcionário não encontrado", 404);

    if (!name || !name.trim()) {
      throw new AppError("Nome do funcionário é obrigatório", 400);
    }
    if (!email || !email.trim()) {
      throw new AppError("Email do funcionário é obrigatório", 400);
    }

    await funcionario.update({ name, email });
    return funcionario;
  }

  async remover(id) {
    const funcionario = await FuncionarioRepository.findById(id);
    if (!funcionario) throw new AppError("Funcionário não encontrado", 404);

    await FuncionarioRepository.delete(id);
    return true;
  }
}

module.exports = new FuncionarioService();
