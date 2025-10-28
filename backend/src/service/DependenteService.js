const DependenteRepository = require("../repositories/DependenteRepository");
const { AppError } = require("../middlewares/errorHandler");

class DependenteService {
  async listar() {
    return await DependenteRepository.findAll();
  }

  async obterPorId(id) {
    const dependente = await DependenteRepository.findById(id);
    if (!dependente) {
      throw new AppError("Dependente não encontrado", 404);
    }
    return dependente;
  }

  async criar({ funcionario_id, name, telefone, status }) {
    if (!funcionario_id && funcionario_id !== 0) {
      throw new AppError("ID do funcionário é obrigatório", 400);
    }
    if (!name || !name.trim()) {
      throw new AppError("Nome do dependente é obrigatório", 400);
    }
    if (name.length < 3) {
      throw new AppError(
        "Nome do dependente deve ter ao menos 3 caracteres",
        400
      );
    }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(name)) {
      throw new AppError(
        "Nome do dependente deve conter apenas letras e espaços",
        400
      );
    }
    if (!telefone || !telefone.trim()) {
      throw new AppError("Telefone do dependente é obrigatório", 400);
    }
    if (!/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/.test(telefone)) {
      throw new AppError("Telefone inválido, Ex: (XX) XXXXX-XXXX", 400);
    }
    if (!status || !status.trim()) {
      throw new AppError("Status do dependente é obrigatório", 400);
    }

    return await DependenteRepository.create({
      funcionario_id,
      name,
      telefone,
      status,
    });
  }

  async atualizar(id, { name, telefone, status }) {
    const dependente = await DependenteRepository.findById(id);
    if (!dependente) throw new AppError("Dependente não encontrado", 404);

    if (!name || !name.trim()) {
      throw new AppError("Nome do dependente é obrigatório", 400);
    }
    if (name.length < 3) {
      throw new AppError(
        "Nome do dependente deve ter ao menos 3 caracteres",
        400
      );
    }
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\\s]+$/.test(name)) {
      throw new AppError(
        "Nome do dependente deve conter apenas letras e espaços",
        400
      );
    }
    if (!telefone || !telefone.trim()) {
      throw new AppError("Telefone do dependente é obrigatório", 400);
    }
    if (!/^\(?(\d{2})\)?\s?\d{4,5}-?\d{4}$/.test(telefone)) {
      throw new AppError("Telefone inválido, Ex: (XX) XXXXX-XXXX", 400);
    }
    if (!status || !status.trim()) {
      throw new AppError("Status do dependente é obrigatório", 400);
    }

    await dependente.update({ name, telefone, status });
    return dependente;
  }

  async remover(id) {
    const dependente = await DependenteRepository.findById(id);
    if (!dependente) throw new AppError("Dependente não encontrado", 404);

    await DependenteRepository.delete(id);
    return true;
  }
}

module.exports = new DependenteService();
