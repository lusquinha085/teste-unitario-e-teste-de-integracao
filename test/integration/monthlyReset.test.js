const db = require("../../src/database/fakeDB");

const PlanService = require("../../src/services/PlanService");

describe("Integration - Monthly Reset", () => {
  let service;
  let user;
  let plan;
  beforeEach(() => {
    // Limpe os dados do banco fake antes de cada teste
    // (users e plans)
    db.users = [];
    db.plans = [];
  });

  service = new PlanService();
  // Crie um usuário com:
  // id (ex: "u1")
  // créditos negativos (ex: -120)
  // usuário bloqueado (isBlocked: true)
  // Crie um plano com:
  // quantidade de créditos mensais (ex: 100)
  user = {
    id: "u1",
    credits: -120,
    isBlocked: true,
  };

  plan = {
    monthlyReset: 100,
  };

  // Crie uma instância do PlanService
  // Execute o método applyMonthlyReset passando o usuário e o plano
  // Verifique se os créditos do usuário foram resetados para o valor do plano
  // Verifique se o usuário foi desbloqueado (isBlocked = false)
  test("deve resetar os créditos e desbloquear o usuário", () => {
    service.applyMonthlyReset(user, plan);
    expect(user.credits).toBe(100);
    expect(user.isBlocked).toBe(false);
  });
});
