import { fireEvent } from "@testing-library/react-native";
import { Input } from "./index";
import { renderWithTheme } from "@utils/test-utils";

describe("Input", () => {
  it("renderiza o label corretamente", () => {
    const { getByText } = renderWithTheme(<Input label="Nome completo" />);
    expect(getByText("Nome completo")).toBeTruthy();
  });

  it("renderiza o input com placeholder", () => {
    const { getByPlaceholderText } = renderWithTheme(
      <Input placeholder="Digite seu nome" />
    );
    expect(getByPlaceholderText("Digite seu nome")).toBeTruthy();
  });

  it("renderiza o ícone e chama onPressIcon ao pressionar", () => {
    const mockPress = jest.fn();
    const { getByRole } = renderWithTheme(
      <Input icon="eye" onPressIcon={mockPress} />
    );

    const button = getByRole("button");
    fireEvent.press(button);
    expect(mockPress).toHaveBeenCalledTimes(1);
  });

  it("renderiza mensagem de erro quando isInvalid e errorText são verdadeiros", () => {
    const { getByText } = renderWithTheme(
      <Input isInvalid errorText="Campo obrigatório" />
    );
    expect(getByText("Campo obrigatório")).toBeTruthy();
  });

  it("não renderiza mensagem de erro quando isInvalid é falso", () => {
    const { queryByText } = renderWithTheme(
      <Input errorText="Campo obrigatório" isInvalid={false} />
    );
    expect(queryByText("Campo obrigatório")).toBeNull();
  });
});