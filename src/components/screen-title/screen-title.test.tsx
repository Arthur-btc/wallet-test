import { render } from "@testing-library/react-native";
import { ThemeProvider } from "styled-components/native";
import { theme } from "@theme/theme";
import { ScreenTitle } from "./index";

describe("ScreenTitle", () => {
  it("renderiza o texto corretamente", () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <ScreenTitle>Meus cartões</ScreenTitle>
      </ThemeProvider>
    );

    expect(getByText("Meus cartões")).toBeTruthy();
  });

  it("renderiza o container e o texto", () => {
    const { getByText, toJSON } = render(
      <ThemeProvider theme={theme}>
        <ScreenTitle>Carteira</ScreenTitle>
      </ThemeProvider>
    );

    expect(getByText("Carteira")).toBeTruthy();
    expect(toJSON()).toMatchSnapshot();
  });
});