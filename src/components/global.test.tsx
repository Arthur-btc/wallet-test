import { Box, Row, Text } from "./global";
import { renderWithTheme } from "@utils/test-utils";

describe("Global styled components", () => {
  it("renderiza Box corretamente", () => {
    const { toJSON } = renderWithTheme(
      <Box>
        <Text>Conteúdo</Text>
      </Box>
    );
    expect(toJSON()).toBeTruthy();
  });

  it("renderiza Row corretamente com filhos", () => {
    const { getByText } = renderWithTheme(
      <Row>
        <Text>Item 1</Text>
        <Text>Item 2</Text>
      </Row>
    );
    expect(getByText("Item 1")).toBeTruthy();
    expect(getByText("Item 2")).toBeTruthy();
  });

  it("renderiza Text corretamente", () => {
    const { getByText } = renderWithTheme(<Text>Texto simples</Text>);
    expect(getByText("Texto simples")).toBeTruthy();
  });
});