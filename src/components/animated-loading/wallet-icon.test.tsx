import { render } from "@testing-library/react-native";
import { WalletIcon } from "./wallet-icon";

describe("WalletIcon", () => {
  it("renderiza corretamente com tamanho e cor padrão", () => {
    const { getByTestId } = render(<WalletIcon />);
    const svg = getByTestId("wallet-icon");
    expect(svg.props.width).toBe(24);
    expect(svg.props.fill).toBe("none");
  });

  it("renderiza com tamanho customizado", () => {
    const { getByTestId } = render(<WalletIcon size={60} />);
    const svg = getByTestId("wallet-icon");

    expect(svg.props.width).toBe(60);
    expect(svg.props.height).toBe(60);
  });
});
