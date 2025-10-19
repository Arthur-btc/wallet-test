import { maskCardNumber } from "@utils/format-validators";
import { getCardMeta } from "@utils/card-meta";
import { isLightColor } from "@utils/get-color-spec";
import { renderWithTheme } from "../../utils/test-utils";
import { Card } from "./index";

jest.mock("@utils/format-validators");
jest.mock("@utils/card-meta");
jest.mock("@utils/get-color-spec");

describe("Card", () => {
  const mockData = {
    number: "4111111111111111",
    holderName: "Arthur Bittencourt",
    expirationDate: "12/34",
    cvv: "123",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("não renderiza quando data é nula", () => {
    const { toJSON } = renderWithTheme(<Card data={null as any} />);
    expect(toJSON()).toBeNull();
  });

  it("renderiza corretamente as informações do cartão", () => {
    (getCardMeta as jest.Mock).mockReturnValue({
      displayName: "Visa",
      colors: ["#ffffff"],
    });
    (isLightColor as jest.Mock).mockReturnValue(true);
    (maskCardNumber as jest.Mock).mockReturnValue("**** **** **** 1111");

    const { getByText } = renderWithTheme(<Card data={mockData} />);

    expect(getByText("Visa")).toBeTruthy();
    expect(getByText("Arthur Bittencourt")).toBeTruthy();
    expect(getByText("**** **** **** 1111")).toBeTruthy();
    expect(getByText("Validade 12/34")).toBeTruthy();
  });
});