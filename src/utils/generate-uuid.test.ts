import { generateUUID } from "./generate-uuid";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe("generateUUID", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    delete (globalThis as any).crypto;
  });

  it("gera UUID válido via crypto.randomUUID quando disponível", () => {
    (globalThis as any).crypto = {
      randomUUID: jest.fn(() => "123e4567-e89b-12d3-a456-426614174000"),
    };

    const result = generateUUID();
    expect(result).toBe("123e4567-e89b-12d3-a456-426614174000");
  });


  it("gera UUIDs únicos em chamadas consecutivas", () => {
    delete (globalThis as any).crypto;

    const ids = new Set<string>();
    for (let i = 0; i < 100; i++) {
      ids.add(generateUUID());
    }

    // Verifica se todos são únicos
    expect(ids.size).toBe(100);
  });
});
