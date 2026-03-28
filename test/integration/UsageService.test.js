const UsageService = require("../../src/services/UsageService");

describe("UsageService", () => {
  let creditServiceMock;
  let service;
  let user;
  let plan;

  beforeEach(() => {
    // Crie um mock do CreditService com o método consumeCredits

    // Crie uma instância do UsageService passando o mock

    // Crie um usuário simples com id (ex: "1")

    // Crie um plano vazio

    creditServiceMock = {
      consumeCredits: jest.fn(),
    };

    service = new UsageService(creditServiceMock);

    user = {
      id: "1",
    };

    plan = {};

    service.logs = [];
  });

  test("Deve chamar o serviço de crédito com custo de REPORT", () => {
    // Execute o método registerUsage com ação "REPORT"
    // Verifique se consumeCredits foi chamado com:
    // user, custo 10, e plan

    service.registerUsage(user, "REPORT", plan);

    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(
      user,
      10,
      plan,
    );
  });

  test("Deve chamar o serviço de crédito com custo de EXPORT", () => {
    // Execute o método registerUsage com ação "EXPORT"
    // Verifique se consumeCredits foi chamado com:
    // user, custo 25, e plan
    service.registerUsage(user, "EXPORT", plan);

    expect(creditServiceMock.consumeCredits).toHaveBeenCalledWith(
      user,
      25,
      plan,
    );
  });

  test("Deve registrar o uso", () => {
    // Execute o método registerUsage com uma ação válida
    // Verifique se um log foi adicionado (tamanho da lista = 1)

    service.registerUsage(user, "REPORT", plan);

    expect(service.logs.length).toBe(1);
  });

  test("Deve lançar erro para ação inválida", () => {
    // Execute o método registerUsage com uma ação inválida (ex: "INVALID")
    // Verifique se um erro é lançado com a mensagem "Invalid action"

    expect(() => {
      service.registerUsage(user, "INVALID", plan);
    }).toThrow("Invalid action");
  });
});
