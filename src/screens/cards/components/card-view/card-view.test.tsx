import { render } from "@testing-library/react-native";
import { CardView } from "./index";
import { Card } from "@components/card";
import { Button } from "@components/button";
import { BounceView } from "@components/bounce-view";

jest.mock("@components/card", () => ({
  Card: jest.fn(() => <></>),
}));

jest.mock("@components/button", () => ({
  Button: jest.fn(() => <></>),
}));

jest.mock("@components/bounce-view", () => ({
  BounceView: jest.fn(({ children }) => <>{children}</>),
}));

describe("CardView", () => {
  const mockCard = {
    id: "1",
    number: "4111111111111111",
    holderName: "Arthur",
    expirationDate: "12/34",
    cvv: "123",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza o componente Card corretamente", () => {
    render(<CardView card={mockCard} />);
    expect(Card).toHaveBeenCalled();
  });

  it("renderiza o botão quando selected = true", () => {
    render(<CardView card={mockCard} selected />);
    expect(Button).toHaveBeenCalled();
  });

  it("não renderiza o botão quando selected = false", () => {
    render(<CardView card={mockCard} selected={false} />);
    expect(Button).not.toHaveBeenCalled();
  });

  it("envolve o conteúdo no BounceView quando animate = true", () => {
    render(<CardView card={mockCard} animate />);
    expect(BounceView).toHaveBeenCalled();
  });

  it("não envolve no BounceView quando animate = false", () => {
    render(<CardView card={mockCard} animate={false} />);
    expect(BounceView).not.toHaveBeenCalled();
  });
});
