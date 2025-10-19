import { fireEvent } from "@testing-library/react-native";
import { Button } from "./index";
import { renderWithTheme } from "../../utils/test-utils";

describe("Button", () => {
  it("renderiza o label corretamente", () => {
    const { getByText } = renderWithTheme(
      <Button label="Enviar" onPress={jest.fn()} />
    );

    expect(getByText("Enviar")).toBeTruthy();
  });

  it("executa onPress quando pressionado", () => {
    const onPressMock = jest.fn();

    const { getByTestId } = renderWithTheme(
      <Button label="Enviar" onPress={onPressMock} />
    );

    fireEvent.press(getByTestId("button"));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it("não executa onPress quando está desabilitado", () => {
    const onPressMock = jest.fn();

    const { getByTestId } = renderWithTheme(
      <Button label="Enviar" onPress={onPressMock} disabled />
    );

    fireEvent.press(getByTestId("button"));
    expect(onPressMock).not.toHaveBeenCalled();
  });
});