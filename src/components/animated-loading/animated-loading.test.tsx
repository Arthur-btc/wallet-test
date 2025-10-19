// animated-loading.test.tsx
import { render } from "@testing-library/react-native";
import { AnimatedLoading } from "./index";
import { Animated } from "react-native";

// Faz com que Animated.timing execute imediatamente
jest.spyOn(Animated, "timing").mockImplementation((value, config) => {
  return {
    start: (cb?: () => void) => {
      if (cb) cb();
    },
  } as any;
});

describe("AnimatedLoading", () => {
  it("não renderiza quando show é false", () => {
    const { queryByTestId } = render(<AnimatedLoading show={false} />);
    expect(queryByTestId("animated-loading")).toBeNull();
  });

  it("renderiza quando show é true", () => {
    const { getByTestId } = render(<AnimatedLoading show />);
    expect(getByTestId("animated-loading")).toBeTruthy();
  });

  it("chama onEndAnimation quando animação termina", () => {
    const onEndAnimation = jest.fn();
    render(<AnimatedLoading show={false} onEndAnimation={onEndAnimation} />);
    expect(onEndAnimation).toHaveBeenCalled();
  });
});