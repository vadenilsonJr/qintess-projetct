const DependenteService = require("../src/service/DependenteService");
const DependenteRepository = require("../src/repositories/DependenteRepository");
const FuncionarioRepository = require("../src/repositories/FuncionarioRepository");
const { AppError } = require("../src/middlewares/errorHandler");

jest.mock("../src/repositories/DependenteRepository");
jest.mock("../src/repositories/FuncionarioRepository");

describe("DependenteService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("should return all dependentes", async () => {
      const mockDependentes = [
        { id: 1, name: "Dependente 1" },
        { id: 2, name: "Dependente 2" },
      ];

      DependenteRepository.findAll.mockResolvedValue(mockDependentes);

      const result = await DependenteService.listar();

      expect(result).toEqual(mockDependentes);
      expect(DependenteRepository.findAll).toHaveBeenCalled();
    });
  });

  describe("obterPorId", () => {
    it("should return dependente when found", async () => {
      const mockDependente = { id: 1, name: "Dependente 1" };
      DependenteRepository.findById.mockResolvedValue(mockDependente);

      const result = await DependenteService.obterPorId(1);

      expect(result).toEqual(mockDependente);
      expect(DependenteRepository.findById).toHaveBeenCalledWith(1);
    });

    it("should throw error when dependente not found", async () => {
      DependenteRepository.findById.mockResolvedValue(null);

      await expect(DependenteService.obterPorId(1)).rejects.toThrow(
        new AppError("Dependente não encontrado", 404)
      );
    });
  });

  describe("criar", () => {
    const mockData = {
      funcionario_id: 1,
      name: "João Silva",
      telefone: "(11) 98765-4321",
      status: "Ativo",
    };

    it("should create dependente with valid data", async () => {
      FuncionarioRepository.findById.mockResolvedValue({ id: 1 });
      DependenteRepository.create.mockResolvedValue({ ...mockData, id: 1 });

      const result = await DependenteService.criar(mockData);

      expect(result).toHaveProperty("id", 1);
      expect(result.name).toBe(mockData.name);
      expect(DependenteRepository.create).toHaveBeenCalledWith(mockData);
    });

    it("should throw error when funcionario not found", async () => {
      FuncionarioRepository.findById.mockResolvedValue(null);

      await expect(DependenteService.criar(mockData)).rejects.toThrow(
        new AppError("Funcionário não encontrado", 404)
      );
    });

    it("should throw error with invalid name", async () => {
      await expect(
        DependenteService.criar({ ...mockData, name: "12" })
      ).rejects.toThrow(
        new AppError("Nome do dependente deve ter ao menos 3 caracteres", 400)
      );
    });

    it("should throw error with invalid telefone", async () => {
      await expect(
        DependenteService.criar({ ...mockData, telefone: "123" })
      ).rejects.toThrow(
        new AppError("Telefone inválido, Ex: (XX) XXXXX-XXXX", 400)
      );
    });

    it("should throw error with empty status", async () => {
      await expect(
        DependenteService.criar({ ...mockData, status: "" })
      ).rejects.toThrow(
        new AppError("Status do dependente é obrigatório", 400)
      );
    });
  });

  describe("atualizar", () => {
    const mockData = {
      name: "João Silva Atualizado",
      telefone: "(11) 98765-4321",
      status: "Inativo",
    };

    it("should update dependente with valid data", async () => {
      const mockDependente = {
        id: 1,
        ...mockData,
        update: jest.fn().mockResolvedValue(true),
      };
      DependenteRepository.findById.mockResolvedValue(mockDependente);

      const result = await DependenteService.atualizar(1, mockData);

      expect(result).toEqual(mockDependente);
      expect(mockDependente.update).toHaveBeenCalledWith(mockData);
    });

    it("should throw error when dependente not found", async () => {
      DependenteRepository.findById.mockResolvedValue(null);

      await expect(DependenteService.atualizar(1, mockData)).rejects.toThrow(
        new AppError("Dependente não encontrado", 404)
      );
    });

    it("should throw error with invalid name", async () => {
      const mockDependente = {
        id: 1,
        update: jest.fn(),
      };
      DependenteRepository.findById.mockResolvedValue(mockDependente);

      await expect(
        DependenteService.atualizar(1, { ...mockData, name: "12" })
      ).rejects.toThrow(
        new AppError("Nome do dependente deve ter ao menos 3 caracteres", 400)
      );
    });
  });

  describe("remover", () => {
    it("should delete dependente when found", async () => {
      const mockDependente = { id: 1 };
      DependenteRepository.findById.mockResolvedValue(mockDependente);
      DependenteRepository.delete.mockResolvedValue(true);

      const result = await DependenteService.remover(1);

      expect(result).toBe(true);
      expect(DependenteRepository.delete).toHaveBeenCalledWith(1);
    });

    it("should throw error when dependente not found", async () => {
      DependenteRepository.findById.mockResolvedValue(null);

      await expect(DependenteService.remover(1)).rejects.toThrow(
        new AppError("Dependente não encontrado", 404)
      );
    });
  });
});
