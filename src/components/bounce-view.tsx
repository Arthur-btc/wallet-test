import { ReactNode, useEffect, useRef } from "react";
import { Animated } from "react-native";

interface BounceViewProps {
  children: ReactNode;
  distance?: number; // Initial bounec pull
}

export function BounceView({ children, distance = 30 }: BounceViewProps) {
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    translateY.setValue(distance);

    Animated.spring(translateY, {
      toValue: 0,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    }).start();
  }, [distance]);

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}