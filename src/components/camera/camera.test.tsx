import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { Camera } from "./index";

const mockTakePicture = jest.fn().mockResolvedValue({ uri: "mock.jpg" });

jest.mock("expo-camera", () => {
  const React = require("react");
  const { View } = require("react-native");

  const CameraView = React.forwardRef((props, ref) => {
    if (ref && typeof ref === "object") {
      ref.current = { takePictureAsync: mockTakePicture };
    }
    return (
      <View testID="camera-view" {...props}>
        {props.children}
      </View>
    );
  });

  return {
    CameraView,
    useCameraPermissions: jest.fn(() => [{ granted: true }, jest.fn()]),
  };
});

describe("Camera", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("não renderiza se permissão não foi concedida", () => {
    const { useCameraPermissions } = require("expo-camera");
    useCameraPermissions.mockReturnValueOnce([{ granted: false }, jest.fn()]);

    const { queryByTestId } = render(<Camera />);
    expect(queryByTestId("camera-container")).toBeNull();
  });

  it("renderiza se permissão foi concedida", () => {
    const { getByTestId } = render(<Camera />);
    expect(getByTestId("camera-container")).toBeTruthy();
  });

  it("chama onClose ao pressionar o botão de fechar", () => {
    const onClose = jest.fn();
    const { getByTestId } = render(<Camera onClose={onClose} />);
    fireEvent.press(getByTestId("close-button"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("chama onTakePicture ao pressionar o botão de foto", async () => {
    const onTakePicture = jest.fn();
    const { getByTestId } = render(<Camera onTakePicture={onTakePicture} />);

    const takeBtn = getByTestId("take-picture-btn");
    fireEvent.press(takeBtn);

    await waitFor(() => {
      expect(mockTakePicture).toHaveBeenCalledTimes(1);
      expect(onTakePicture).toHaveBeenCalledWith({ uri: "mock.jpg" });
    });
  });
});
