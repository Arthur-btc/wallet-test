import { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { ShapeContainer } from "./styles";

interface CardShapeProps {
  position?: "top" | "bottom";
  shouldAnimate?: boolean;
}

export function CardShape({
  position = "top",
  shouldAnimate = false,
}: CardShapeProps) {
  const scaleY = useRef(new Animated.Value(1)).current;
  const scaleX = useRef(new Animated.Value(1)).current;
  const shake = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (shouldAnimate) {
      Animated.sequence([
        Animated.parallel([
          Animated.spring(scaleY, {
            toValue: 1.6,
            friction: 3,
            tension: 120,
            useNativeDriver: true,
          }),
          Animated.spring(scaleX, {
            toValue: 1.2,
            friction: 3,
            tension: 120,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(shake, {
              toValue: 1,
              duration: 70,
              useNativeDriver: true,
            }),
            Animated.timing(shake, {
              toValue: -1,
              duration: 70,
              useNativeDriver: true,
            }),
            Animated.timing(shake, {
              toValue: 1,
              duration: 70,
              useNativeDriver: true,
            }),
            Animated.timing(shake, {
              toValue: 0,
              duration: 70,
              useNativeDriver: true,
            }),
          ]),
        ]),
      ]).start();
    } else {
      scaleY.setValue(1);
      scaleX.setValue(1);
      shake.setValue(0);
    }
  }, [shouldAnimate, scaleY, scaleX, shake]);

  const translateX = shake.interpolate({
    inputRange: [-1, 1],
    outputRange: [-3, 3],
  });

  const cardPosition =
    position === "top" ? { top: -80, left: -70 } : { bottom: -80, right: -70 };

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          transform: [{ rotate: "-35deg" }, { scaleY }, { scaleX }, { translateX }],
        },
        cardPosition,
      ]}
    >
      <ShapeContainer />
    </Animated.View>
  );
}
