import styled from "styled-components/native";

export const Container = styled.View`
  width: 100%;
  margin-bottom: 35px;
  flex: 1;
  margin-bottom: ${({ theme }) => theme.spacing.md}px;
  gap: 5px;
`;

export const InputBox = styled.View`
  height: 45px;
  width: 100%;
`;

export const ThemedInput = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.grey,
}))`
  width: 100%;
  height: 45px;
  background-color: #fff;
  border-radius: 5px;
  padding: 10px 15px;
  font-size: ${({ theme }) => theme.fontSize.sm}px;
  font-family: ${({ theme }) => theme.font.regular};
  color: #333;
`;

export const Label = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.xs}px;
  color: #fff;
  font-family: ${({ theme }) => theme.font.regular};
`;

export const Pressable = styled.TouchableOpacity`
  height: 36px;
  width: 36px;
  border-radius: 36px;
  background-color: ${({ theme }) => theme.colors.light_blue};
  align-items: center;
  justify-content: center;
  position: absolute;
  z-index: 100;
  top: 4.5px;
  left: 7px;
`;


export const Error = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.xs - 2}px;
  color: #ef4444;
  font-family: ${({ theme }) => theme.font.regular};
`;