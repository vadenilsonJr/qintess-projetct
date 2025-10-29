const FuncionarioService = require("../src/service/FuncionarioService");
const FuncionarioRepository = require("../src/repositories/FuncionarioRepository");
const { AppError } = require("../src/middlewares/errorHandler");

jest.mock("../src/repositories/FuncionarioRepository");

describe("FuncionarioService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("listar", () => {
    it("should return all funcionarios", async () => {
      const mockFuncionarios = [
        { id: 1, name: "Funcionário 1", email: "func1@email.com" },
        { id: 2, name: "Funcionário 2", email: "func2@email.com" },
      ];

      FuncionarioRepository.findAll.mockResolvedValue(mockFuncionarios);

      const result = await FuncionarioService.listar();

      expect(result).toEqual(mockFuncionarios);
      expect(FuncionarioRepository.findAll).toHaveBeenCalled();
    });
  });

  describe("buscarPorId", () => {
    it("should return funcionario when found", async () => {
      const mockFuncionario = {
        id: 1,
        name: "Funcionário 1",
        email: "func1@email.com",
      };
      FuncionarioRepository.findById.mockResolvedValue(mockFuncionario);

      const result = await FuncionarioService.buscarPorId(1);

      expect(result).toEqual(mockFuncionario);
      expect(FuncionarioRepository.findById).toHaveBeenCalledWith(1);
    });

    it("should throw error when funcionario not found", async () => {
      FuncionarioRepository.findById.mockResolvedValue(null);

      await expect(FuncionarioService.buscarPorId(1)).rejects.toThrow(
        new AppError("Funcionário não encontrado", 404)
      );
    });
  });

  describe("criar", () => {
    const mockData = {
      name: "João Silva",
      email: "joao@email.com",
    };

    it("should create funcionario with valid data", async () => {
      FuncionarioRepository.create.mockResolvedValue({ ...mockData, id: 1 });

      const result = await FuncionarioService.criar(mockData);

      expect(result).toHaveProperty("id", 1);
      expect(result.name).toBe(mockData.name);
      expect(FuncionarioRepository.create).toHaveBeenCalledWith(mockData);
    });

    it("should throw error with empty name", async () => {
      await expect(
        FuncionarioService.criar({ ...mockData, name: "" })
      ).rejects.toThrow(new AppError("Nome do funcionário é obrigatório", 400));
    });

    it("should throw error with empty email", async () => {
      await expect(
        FuncionarioService.criar({ ...mockData, email: "" })
      ).rejects.toThrow(
        new AppError("Email do funcionário é obrigatório", 400)
      );
    });
  });

  describe("atualizar", () => {
    const mockData = {
      name: "João Silva Atualizado",
      email: "joao.atualizado@email.com",
    };

    it("should update funcionario with valid data", async () => {
      const mockFuncionario = {
        id: 1,
        ...mockData,
        update: jest.fn().mockResolvedValue(true),
      };
      FuncionarioRepository.findById.mockResolvedValue(mockFuncionario);

      const result = await FuncionarioService.atualizar(1, mockData);

      expect(result).toEqual(mockFuncionario);
      expect(mockFuncionario.update).toHaveBeenCalledWith(mockData);
    });

    it("should throw error when funcionario not found", async () => {
      FuncionarioRepository.findById.mockResolvedValue(null);

      await expect(FuncionarioService.atualizar(1, mockData)).rejects.toThrow(
        new AppError("Funcionário não encontrado", 404)
      );
    });

    it("should throw error with empty name", async () => {
      const mockFuncionario = {
        id: 1,
        update: jest.fn(),
      };
      FuncionarioRepository.findById.mockResolvedValue(mockFuncionario);

      await expect(
        FuncionarioService.atualizar(1, { ...mockData, name: "" })
      ).rejects.toThrow(new AppError("Nome do funcionário é obrigatório", 400));
    });

    it("should throw error with empty email", async () => {
      const mockFuncionario = {
        id: 1,
        update: jest.fn(),
      };
      FuncionarioRepository.findById.mockResolvedValue(mockFuncionario);

      await expect(
        FuncionarioService.atualizar(1, { ...mockData, email: "" })
      ).rejects.toThrow(
        new AppError("Email do funcionário é obrigatório", 400)
      );
    });
  });

  describe("remover", () => {
    it("should delete funcionario when found", async () => {
      const mockFuncionario = { id: 1 };
      FuncionarioRepository.findById.mockResolvedValue(mockFuncionario);
      FuncionarioRepository.delete.mockResolvedValue(true);

      const result = await FuncionarioService.remover(1);

      expect(result).toBe(true);
      expect(FuncionarioRepository.delete).toHaveBeenCalledWith(1);
    });

    it("should throw error when funcionario not found", async () => {
      FuncionarioRepository.findById.mockResolvedValue(null);

      await expect(FuncionarioService.remover(1)).rejects.toThrow(
        new AppError("Funcionário não encontrado", 404)
      );
    });
  });
});
