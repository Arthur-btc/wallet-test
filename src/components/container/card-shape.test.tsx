import { CardShape } from "./card-shape";
import { Animated } from "react-native";
import { renderWithTheme } from "@utils/test-utils";

jest.spyOn(Animated, "sequence").mockImplementation(() => ({
  start: jest.fn(),
}) as any);

describe("CardShape", () => {
  it("renderiza corretamente com posição padrão (top)", () => {
    const { toJSON } = renderWithTheme(<CardShape />);
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza corretamente com posição bottom", () => {
    const { toJSON } = renderWithTheme(<CardShape position="bottom" />);
    expect(toJSON()).toBeTruthy();
  });

  it("executa animação quando shouldAnimate = true", () => {
    renderWithTheme(<CardShape shouldAnimate />);
    expect(Animated.sequence).toHaveBeenCalled();
  });
});