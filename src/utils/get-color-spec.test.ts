import { isLightColor } from "./get-color-spec";

describe("isLightColor", () => {
  it("retorna true para cores claras em formato hexadecimal", () => {
    expect(isLightColor("#ffffff")).toBe(true); // branco
    expect(isLightColor("#eeeeee")).toBe(true);
  });

  it("retorna false para cores escuras em formato hexadecimal", () => {
    expect(isLightColor("#000000")).toBe(false); // preto
    expect(isLightColor("#222222")).toBe(false);
  });

  it("retorna true para formato rgb com cores claras", () => {
    expect(isLightColor("rgb(240, 240, 240)")).toBe(true);
  });

  it("retorna false para formato rgb com cores escuras", () => {
    expect(isLightColor("rgb(10, 10, 10)")).toBe(false);
  });

  it("suporta formato hexadecimal curto (#fff)", () => {
    expect(isLightColor("#fff")).toBe(true);
    expect(isLightColor("#000")).toBe(false);
  });

  it("retorna false para formato hexadecimal inválido", () => {
    expect(isLightColor("#ffff")).toBe(false);
    expect(isLightColor("#12")).toBe(false);
  });

  it("retorna false para strings inválidas", () => {
    expect(isLightColor("azul")).toBe(false);
    expect(isLightColor("")).toBe(false);
  });

  it("retorna false para rgb malformado", () => {
    expect(isLightColor("rgb(255, 255)")).toBe(false);
  });
});