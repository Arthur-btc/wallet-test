import styled from "styled-components/native";

export type THeaderVariant = "solid" | "outline";

export const Container = styled.SafeAreaView<{ variant: THeaderVariant }>`
  background-color: ${({ variant }) =>
    variant === "solid" ? "white" : "transparent"};
  z-index: 1;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;

  ${({ variant, theme }) => {
    if (variant === "solid") {
      return `
        shadow-color: ${theme.colors.dark_blue};
        shadow-opacity: 0.15;
        shadow-offset: 0px 6px;
        shadow-radius: 6px;
        elevation: 6;
    `;
    }
  }}
`;

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 10px 30px;
`;

export const Pressable = styled.TouchableOpacity<{ visible?: boolean }>`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  opacity: ${({ visible = true }) => (visible ? 1 : 0)};
`;

export const Title = styled.Text<{ variant?: THeaderVariant }>`
  font-family: ${({ theme }) => theme.font.regular};
  font-size: 20px;
  color: ${({ variant = "outline", theme }) =>
    variant === "outline" ? theme.colors.light_blue : theme.colors.dark_blue};
  text-align: center;
  padding: 10px;
`;
