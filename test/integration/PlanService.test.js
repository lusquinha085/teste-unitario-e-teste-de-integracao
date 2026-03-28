
  
  
  
  const PlanService = require("../../src/services/PlanService");

describe("PlanService", () => {
  test("deve resetar o crédito e desbloquear o usuário", () => {
   // Crie um usuário com:
    // credits negativo (ex: -50)
    // isBlocked como true

    // Crie um plano com:
    // monthlyCredits definido (ex: 100)

    // Execute o método applyMonthlyReset passando o usuário e o plano

    // Verifique se os créditos do usuário foram resetados para o valor do plano

    // Verifique se o usuário foi desbloqueado (isBlocked = false)
    const service = new PlanService();


    const user = {
      credits: -50,
      isBlocked: true
    };


    const plan = {
      monthlyCredits: 100
    };


    service.applyMonthlyReset(user, plan);


    expect(user.credits).toBe(100);
    expect(user.isBlocked).toBe(false);

  



  });
});
  
