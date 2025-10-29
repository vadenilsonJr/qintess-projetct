const FuncionarioRepository = require("../repositories/FuncionarioRepository");
const { AppError } = require("../middlewares/errorHandler");

class FuncionarioService {
  async listar() {
    return await FuncionarioRepository.findAll();
  }

  async buscarPorId(id) {
    return await this.validateFuncionario(id);
  }

  async criar({ name, email }) {
    this.validateName(name);
    this.validateEmail(email);

    return await FuncionarioRepository.create({ name, email });
  }

  async atualizar(id, { name, email }) {
    const funcionario = await this.validateFuncionario(id);

    this.validateName(name);
    this.validateEmail(email);

    await funcionario.update({ name, email });
    return funcionario;
  }

  async remover(id) {
    await this.validateFuncionario(id);

    await FuncionarioRepository.delete(id);
    return true;
  }

  validateName(name) {
    const isNameEmpty = !name || !name.trim();
    if (isNameEmpty) {
      throw new AppError("Nome do funcionário é obrigatório", 400);
    }
  }

  validateEmail(email) {
    const isEmailEmpty = !email || !email.trim();
    if (isEmailEmpty) {
      throw new AppError("Email do funcionário é obrigatório", 400);
    }
  }

  async validateFuncionario(id) {
    const funcionario = await FuncionarioRepository.findById(id);
    if (!funcionario) {
      throw new AppError("Funcionário não encontrado", 404);
    }
    return funcionario;
  }
}

module.exports = new FuncionarioService();
