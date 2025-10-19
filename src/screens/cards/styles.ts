import styled from "styled-components/native";

export const ScreenTitleContainer = styled.View`
  position: absolute;
  height: 180px;
  left: 0px;
  right: 0px;
  background-color: white;
  border-bottom-left-radius: 50px;
  border-bottom-right-radius: 50px;
  justify-content: flex-end;
  align-items: center;
  padding: 20px 30px;
`;

export const ScreenTitle = styled.Text`
  color: ${({ theme }) => theme.colors.light_blue};
  font-size: ${({ theme }) => theme.fontSize.lg};
`

export const HiddedCardsContainer = styled.Pressable`
  opacity: 0.6;
  position: absolute;
  bottom: -350px;
  width: 100%;
`