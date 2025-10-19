import { useRef, useEffect } from "react";
import { CameraView, PhotoResult, useCameraPermissions } from "expo-camera";
import { Feather } from "@expo/vector-icons";
import {
  CloseBtn,
  Container,
  Guide,
  GuideContainer,
  TakePictureBtnContainer,
  TakePictureBtnContent,
} from "./styles";

interface CameraProps {
  onClose?: () => void;
  onTakePicture?: (photo: PhotoResult) => void;
}

export function Camera({ onClose, onTakePicture }: CameraProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  if (!permission || !permission.granted) return null;

  async function takePicture() {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      if (onTakePicture) {
        onTakePicture(photo);
      }
    }
  }

  return (
    <Container testID="camera-container">
      <CameraView
        testID="camera-view"
        style={{ flex: 1, flexDirection: "column-reverse", padding: 40 }}
        ref={cameraRef}
      >
        <TakePictureBtnContainer
          testID="take-picture-btn"
          onPress={takePicture}
        >
          <TakePictureBtnContent />
        </TakePictureBtnContainer>

        <GuideContainer>
          <Guide />
        </GuideContainer>
      </CameraView>

      <CloseBtn testID="close-button" onPress={onClose}>
        <Feather name="x" color="white" size={28} />
      </CloseBtn>
    </Container>
  );
}