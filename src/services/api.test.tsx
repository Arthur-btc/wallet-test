import { api } from "./api";

describe("API service", () => {
  it("cria a instância axios com a baseURL correta", () => {
    expect(api.defaults.baseURL).toBe("http://192.168.15.6:3000");
  });

  it("registra um interceptor de requisição", () => {
    const interceptor = (api.interceptors.request as any).handlers?.[0];
    expect(interceptor).toBeDefined();
    expect(typeof interceptor?.fulfilled).toBe("function");
  });
});