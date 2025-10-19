import styled from "styled-components/native";

export const Box = styled.View`
  width: 100%;
`;

export const Row = styled.View`
  width: 100%;
  flex-direction: row;
  gap: 15px;
`;

export const Text = styled.Text`
  font-size: ${({ theme }) => theme.fontSize.sm}px;
  font-family: ${({ theme }) => theme.font.regular};
  color: white
`;
