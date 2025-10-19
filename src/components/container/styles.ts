import styled from 'styled-components/native';

export const Background = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.dark_blue};
`;

export const Content = styled.View`
  flex: 1;
  padding: 100px 40px 60px;
`;

export const ShapeContainer = styled.View`
  width: 350px;
  height: 235px;
  background-color: ${({ theme }) => theme.colors.grey_light};
  border-radius: 50px;
  opacity: 0.2;
`;
