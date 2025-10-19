import styled from "styled-components/native";

export const Container = styled.View`
  position: absolute;
  background-color: #333;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100000;
`;

export const TakePictureBtnContainer = styled.TouchableOpacity`
  border-width: 1px;
  border-color: #eaeaea;
  width: 50px;
  height: 50px;
  border-radius: 50px;
  padding: 2px;
  align-items: center;
  justify-content: center;
  align-self: center;
`;

export const TakePictureBtnContent = styled.View`
  background-color: #eaeaea;
  width: 42px;
  height: 42px;
  border-radius: 50px;
`;

export const GuideContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;
export const Guide = styled.View`
  border-color: #eaeaea4d;
  border-radius: 20px;
  border-width: 3px;
  width: 100%;
  height: 200px;
  border-style: dashed;
`;


export const CloseBtn = styled.TouchableOpacity`
  width: 50px;
  height: 50px;
  border-radius: 50px;
  align-items: center;
  justify-content: center;
  align-self: center;
  position: absolute;
  top: 50px;
  left: 20px;
`;