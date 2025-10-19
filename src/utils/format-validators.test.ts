import {
  isValidCardNumber,
  formatCardNumber,
  maskCardNumber,
  isValidExpirationDate,
  formatExpirationDate,
  isValidCVV,
  expectedCVVSize,
  formatCVV,
} from "./format-validators";

describe("format-validators utils", () => {
  // -------------------------------
  // Card number validation
  // -------------------------------
  it("valida corretamente um número de cartão válido (Luhn)", () => {
    expect(isValidCardNumber("4111 1111 1111 1111")).toBe(true);
  });

  it("retorna falso para número de cartão inválido", () => {
    expect(isValidCardNumber("1234 5678 9876 5432")).toBe(false);
  });

  it("retorna falso para número com tamanho inválido", () => {
    expect(isValidCardNumber("41111")).toBe(false);
  });

  // -------------------------------
  // Card number formatting
  // -------------------------------
  it("formata número de cartão com espaços a cada 4 dígitos", () => {
    expect(formatCardNumber("4111111111111111")).toBe("4111 1111 1111 1111");
  });

  it("remove caracteres não numéricos ao formatar", () => {
    expect(formatCardNumber("4111-1111-1111-1111")).toBe("4111 1111 1111 1111");
  });

  // -------------------------------
  // Masking
  // -------------------------------
  it("mascara corretamente o número do cartão mantendo os últimos 4 dígitos", () => {
    expect(maskCardNumber("4111 1111 1111 1111")).toBe("•••• •••• •••• 1111");
  });

  it("retorna apenas o número se for menor ou igual ao limite visível", () => {
    expect(maskCardNumber("1234", 4)).toBe("1234");
  });

  it("funciona sem formatação (preserveFormatting = false)", () => {
    const masked = maskCardNumber("4111111111111111", 4, "*", false);
    expect(masked).toBe("**** **** **** 1111");
  });

  // -------------------------------
  // Expiration date
  // -------------------------------
  it("formata data de expiração corretamente", () => {
    expect(formatExpirationDate("1224")).toBe("12/24");
    expect(formatExpirationDate("12")).toBe("12");
  });

  it("valida data de expiração válida (futura)", () => {
    const nextYear = new Date().getFullYear() + 1;
    const yearShort = nextYear.toString().slice(-2);
    expect(isValidExpirationDate(`12/${yearShort}`)).toBe(true);
  });

  it("retorna falso para data inválida", () => {
    expect(isValidExpirationDate("13/25")).toBe(false);
    expect(isValidExpirationDate("00/00")).toBe(false);
    expect(isValidExpirationDate("abcd")).toBe(false);
  });

  // -------------------------------
  // CVV
  // -------------------------------
  it("valida CVV padrão com 3 dígitos", () => {
    expect(isValidCVV("123")).toBe(true);
    expect(isValidCVV("12")).toBe(false);
  });

  it("valida CVV de American Express com 4 dígitos", () => {
    expect(isValidCVV("1234", "amex")).toBe(true);
    expect(isValidCVV("123", "amex")).toBe(false);
  });

  it("retorna tamanho esperado do CVV para cada bandeira", () => {
    expect(expectedCVVSize("amex")).toBe(4);
    expect(expectedCVVSize("visa")).toBe(3);
    expect(expectedCVVSize()).toBe(3);
  });

  it("formata CVV, removendo caracteres não numéricos", () => {
    expect(formatCVV("12a3")).toBe("123");
    expect(formatCVV("12345", "amex")).toBe("1234");
  });
});