import { Text } from 'react-native';
import styled from 'styled-components/native';
import { ButtonVariant } from '.';

export const Btn = styled.TouchableOpacity<{ variant?: ButtonVariant }>`
  background-color: ${({ theme, variant, disabled }) => {
    if (disabled) return theme.colors.grey_light;
    if (variant === 'primary') return theme.colors.light_blue;
    return theme.colors.green_light;
  }};
  padding: 10px;
  border-radius: 7px;
  align-items: center;
  height: 55px;
  justify-content: center;
  align-items: center;
  width: 100%;
`;

export const BtnText = styled(Text) <{ variant?: ButtonVariant }>`
  color: ${({ theme, variant, disabled }) => {
    if (disabled) return theme.colors.grey;
    if (variant === 'primary') return 'white';
    return theme.colors.dark_blue;
  }};
  font-size: ${({ theme }) => theme.fontSize.lg}px;
  font-family: ${({ theme }) => theme.font.regular};
`;
