describe("Calculator", () => {
  const clickSequence = (sequence) => {
    sequence.forEach((value) => {
      cy.get(`[data-cy="btn-${value}"]`).click();
    });
  };

  beforeEach(() => {
    cy.visit("/");
  });

  it("adds 5 + 3 and shows 8", () => {
    clickSequence(["5", "+", "3", "="]);
    cy.get('[data-cy="display"]').should("have.value", "8");
  });

  it("subtracts 10 - 4 and shows 6", () => {
    clickSequence(["1", "0", "-", "4", "="]);
    cy.get('[data-cy="display"]').should("have.value", "6");
  });

  it("multiplies 6 * 7 and shows 42", () => {
    clickSequence(["6", "*", "7", "="]);
    cy.get('[data-cy="display"]').should("have.value", "42");
  });

  it("divides 15 / 3 and shows 5", () => {
    clickSequence(["1", "5", "/", "3", "="]);
    cy.get('[data-cy="display"]').should("have.value", "5");
  });

  it("evaluates 5E3 and shows 5000", () => {
    clickSequence(["5", "E", "3", "="]);
    cy.get('[data-cy="display"]').should("have.value", "5000");
  });
});