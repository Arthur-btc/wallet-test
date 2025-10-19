import styled from "styled-components/native";

interface ContainerProps {
  position?: number;
}

export const Container = styled.Pressable<ContainerProps>`
  gap: 20px;
  width: 100%;
  position: absolute;
  ${({ position = 0 }) =>
    position > 0 &&
    `
      top: ${position * 70}px;
      z-index: ${position * 100};
    `}
`;
