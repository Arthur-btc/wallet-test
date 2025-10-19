import { Text } from "react-native";
import styled from "styled-components/native";

import { LinearGradient } from "expo-linear-gradient";

interface CardContainerProps {
  colors?: string[];
}

interface CardTextProps {
  dark?: boolean;
}

export const Brand = styled(Text)<CardTextProps>`
  color: ${({ dark, theme }) =>
    !dark ? 'white' : theme.colors.grey_dark};
  font-size: ${({ theme }) => theme.fontSize.xl}px;
  font-family: ${({ theme }) => theme.font.regular};
  margin-bottom: 20px;
`;

export const Info = styled(Text)<CardTextProps>`
  color: ${({ dark, theme }) =>
    !dark ? 'white' : theme.colors.grey_dark};
  font-size: ${({ theme }) => theme.fontSize.md}px;
  font-family: ${({ theme }) => theme.font.regular};
`;

export const CardContainer = styled(LinearGradient).attrs<CardContainerProps>(
  ({ colors, theme }) => {
    const gradientColors =
      colors && colors.length > 0
        ? colors.length === 1
          ? [colors[0], colors[0]]
          : colors
        : [theme.colors.green_light, theme.colors.green_light];

    return {
      colors: gradientColors,
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    };
  }
)`
  width: 100%;
  height: 180px;
  border-radius: 16px;
  padding: 30px 15px;
  box-shadow: 4px 0px 4px #ffffff;
`;
