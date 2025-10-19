import { TextInputProps } from "react-native";
import {
  Container,
  ThemedInput,
  Label,
  InputBox,
  Pressable,
  Error,
} from "./styles";
import { Feather } from "@expo/vector-icons";

type InputProps = TextInputProps & {
  label?: string;
  icon?: string;
  onPressIcon?: () => void;
  isInvalid?: boolean;
  errorText?: string;
};

export function Input({
  label,
  icon,
  onPressIcon,
  isInvalid,
  errorText,
  ...props
}: InputProps) {
  return (
    <Container>
      {label && <Label>{label}</Label>}
      <InputBox>
        {!!icon && !!onPressIcon && (
          <Pressable
            onPress={onPressIcon}
            accessibilityRole="button"
            testID="input-icon-button"
          >
            <Feather name={icon as any} color="white" size={18} />
          </Pressable>
        )}
        <ThemedInput style={!!icon && { paddingLeft: 60 }} {...props} />
      </InputBox>
      {!!errorText && isInvalid && <Error>{errorText}</Error>}
    </Container>
  );
}
