import { detectCardBrand, getCardMeta } from "./card-meta";

describe("detectCardBrand", () => {
  it("detecta corretamente cartões Visa", () => {
    expect(detectCardBrand("4111111111111111")).toBe("visa");
  });

  it("detecta corretamente cartões Mastercard (prefixo 51–55)", () => {
    expect(detectCardBrand("5500000000000004")).toBe("mastercard");
  });

  it("detecta corretamente cartões Mastercard (prefixo 2221–2720)", () => {
    expect(detectCardBrand("2221000000000000")).toBe("mastercard");
  });

  it("detecta corretamente cartões American Express", () => {
    expect(detectCardBrand("371449635398431")).toBe("amex");
  });

  it("detecta corretamente cartões Elo", () => {
    expect(detectCardBrand("5066990000000000")).toBe("elo");
  });

  it("detecta corretamente cartões Diners Club", () => {
    expect(detectCardBrand("30569309025904")).toBe("diners");
  });

  it("detecta corretamente cartões Maestro", () => {
    expect(detectCardBrand("5018000000000000")).toBe("maestro");
  });

  it("retorna 'unknown' para números inválidos", () => {
    expect(detectCardBrand("9999999999999999")).toBe("unknown");
    expect(detectCardBrand("abcd")).toBe("unknown");
    expect(detectCardBrand("")).toBe("unknown");
  });
});

describe("getCardMeta", () => {
  it("retorna metadados corretos para Visa", () => {
    const meta = getCardMeta("4111111111111111");
    expect(meta.brand).toBe("visa");
    expect(meta.displayName).toBe("Visa");
    expect(meta.colors).toEqual(["#1a4fb4"]);
    expect(meta.cardType).toBe("credit");
  });

  it("retorna metadados corretos para Mastercard", () => {
    const meta = getCardMeta("5500000000000004");
    expect(meta.displayName).toBe("Mastercard");
    expect(meta.colors).toContain("#ff5f00");
  });

  it("retorna metadados corretos para Elo", () => {
    const meta = getCardMeta("5066990000000000");
    expect(meta.displayName).toBe("Elo");
    expect(meta.colors).toContain("#6b2b9a");
  });

  it("retorna metadados corretos para entrada já como string de marca", () => {
    const meta = getCardMeta("amex");
    expect(meta.brand).toBe("amex");
    expect(meta.displayName).toBe("American Express");
  });

  it("retorna padrão unknown para marca inválida", () => {
    const meta = getCardMeta("xyz");
    expect(meta.brand).toBe("unknown");
    expect(meta.displayName).toBeNull();
    expect(meta.colors).toEqual(["#4b5563"]);
  });
});