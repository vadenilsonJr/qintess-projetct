const DependenteRepository = require("../repositories/DependenteRepository");
const { AppError } = require("../middlewares/errorHandler");
const FuncionarioRepository = require("../repositories/FuncionarioRepository");

class DependenteService {
  async listar() {
    return await DependenteRepository.findAll();
  }

  async obterPorId(id) {
    return await this.validateDependente(id);
  }

  async criar({ funcionario_id, name, telefone, status }) {
    this.validateName(name);
    this.validateTelefone(telefone);
    this.validateStatus(status);

    await this.validateFuncionario(funcionario_id);

    return await DependenteRepository.create({
      funcionario_id,
      name,
      telefone,
      status,
    });
  }

  async atualizar(id, { name, telefone, status }) {
    const dependente = await this.validateDependente(id);

    this.validateName(name);
    this.validateTelefone(telefone);
    this.validateStatus(status);

    await dependente.update({ name, telefone, status });
    return dependente;
  }

  async remover(id) {
    const dependente = await DependenteRepository.findById(id);
    if (!dependente) throw new AppError("Dependente não encontrado", 404);

    await DependenteRepository.delete(id);
    return true;
  }

  validateName(name) {
    const isNameEmpty = !name || !name.trim();
    const isNameTooShort = name && name.length < 3;
    const isNameFormatValid = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(name);

    if (isNameEmpty) {
      throw new AppError("Nome do dependente é obrigatório", 400);
    }
    if (isNameTooShort) {
      throw new AppError(
        "Nome do dependente deve ter ao menos 3 caracteres",
        400
      );
    }
    if (!isNameFormatValid) {
      throw new AppError(
        "Nome do dependente deve conter apenas letras e espaços",
        400
      );
    }
  }

  validateTelefone(telefone) {
    const isTelefoneEmpty = !telefone || !telefone.trim();
    const isTelefoneFormatValid = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(
      telefone
    );

    if (isTelefoneEmpty) {
      throw new AppError("Telefone do dependente é obrigatório", 400);
    }
    if (!isTelefoneFormatValid) {
      throw new AppError("Telefone inválido, Ex: (XX) XXXXX-XXXX", 400);
    }
  }

  validateStatus(status) {
    const isStatusEmpty = !status || !status.trim();
    if (isStatusEmpty) {
      throw new AppError("Status do dependente é obrigatório", 400);
    }
  }

  async validateFuncionario(funcionario_id) {
    const isFuncionarioIdValid =
      funcionario_id !== undefined && funcionario_id !== null;
    if (!isFuncionarioIdValid) {
      throw new AppError("ID do funcionário é obrigatório", 400);
    }

    const funcionario = await FuncionarioRepository.findById(funcionario_id);
    if (!funcionario) {
      throw new AppError("Funcionário não encontrado", 404);
    }

    return funcionario;
  }

  async validateDependente(id) {
    const dependente = await DependenteRepository.findById(id);
    if (!dependente) {
      throw new AppError("Dependente não encontrado", 404);
    }
    return dependente;
  }
}

module.exports = new DependenteService();
