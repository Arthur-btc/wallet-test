import { Animated } from "react-native";
import { BounceView } from "./bounce-view";
import { Text } from "./global";
import { renderWithTheme } from "@utils/test-utils";

jest.spyOn(Animated, "spring").mockImplementation(() => ({
  start: jest.fn(),
}) as any);

describe("BounceView", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza corretamente os filhos", () => {
    const { getByText } = renderWithTheme(
      <BounceView>
        <Text>Conteúdo</Text>
      </BounceView>
    );
    expect(getByText("Conteúdo")).toBeTruthy();
  });

  it("chama Animated.spring ao montar", () => {
    renderWithTheme(
      <BounceView>
        <Text>Teste</Text>
      </BounceView>
    );
    expect(Animated.spring).toHaveBeenCalled();
  });

  it("usa o valor inicial de distância informado", () => {
    const setValueSpy = jest.spyOn(Animated.Value.prototype, "setValue");
    renderWithTheme(
      <BounceView distance={50}>
        <Text>Distância</Text>
      </BounceView>
    );
    expect(setValueSpy).toHaveBeenCalledWith(50);
  });
});