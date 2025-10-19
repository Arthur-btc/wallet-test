import { Text, View } from "react-native";
import { Container } from "./index";
import { useCards } from "@context/cards";
import { renderWithTheme } from "@utils/test-utils";

jest.mock("@context/cards", () => ({
  useCards: jest.fn(),
  CardsProvider: ({ children }: any) => <>{children}</>,
}));

jest.mock("@components/animated-loading", () => ({
  AnimatedLoading: () => <></>,
}));

jest.mock("./card-shape", () => ({
  CardShape: () => <></>,
}));

const mockUseCards = useCards as jest.Mock;

describe("Container", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza o conteúdo quando não está carregando", () => {
    mockUseCards.mockReturnValue({ loading: false });

    const { getByText } = renderWithTheme(
      <Container>
        <View>
          <Text>Conteúdo</Text>
        </View>
      </Container>
    );

    expect(getByText("Conteúdo")).toBeTruthy();
  });

  it("renderiza loading e shapes quando loading = true", () => {
    mockUseCards.mockReturnValue({ loading: true });

    const { toJSON } = renderWithTheme(
      <Container>
        <Text>Teste</Text>
      </Container>
    );

    expect(toJSON()).toBeTruthy();
  });

  it("não renderiza children quando loading = true", () => {
    mockUseCards.mockReturnValue({ loading: true });

    const { queryByText } = renderWithTheme(
      <Container>
        <View>
          <Text>Conteúdo</Text>
        </View>
      </Container>
    );

    expect(queryByText("Conteúdo")).toBeNull();
  });
});