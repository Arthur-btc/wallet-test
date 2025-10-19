import { ScreenTitleContainer, ScreenTitleText } from "./styles";

interface ScreenTitleProps {
    children: string
}

export function ScreenTitle({ children }: ScreenTitleProps) {
  return (
    <ScreenTitleContainer>
      <ScreenTitleText>{children}</ScreenTitleText>
    </ScreenTitleContainer>
  );
}
