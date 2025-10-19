import { Container } from "./styles";
import { WalletIcon } from "./wallet-icon";
import { Animated } from "react-native";
import { useEffect, useRef, useState } from "react";
import { theme } from "@theme/theme";

interface AnimatedLoadingProps {
  show: boolean;
  onEndAnimation?: () => void;
}

export function AnimatedLoading({
  show,
  onEndAnimation,
}: AnimatedLoadingProps) {
  const [visible, setVisible] = useState(false);
  const [iconColor, setIconColor] = useState(theme.colors.light_blue);

  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  function animate() {
    Animated.timing(scale, {
      toValue: 1.6,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onEndAnimation?.();
      Animated.timing(opacity, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }).start(() => {
        setVisible(false);
      });
    });
  }

  useEffect(() => {
    const id = scale.addListener(({ value }) => {
      if (value > 1.2) {
        setIconColor(theme.colors.green_light);
      } else {
        setIconColor(theme.colors.light_blue);
      }
    });

    return () => {
      scale.removeListener(id);
    };
  }, []);

  useEffect(() => {
    if (show) {
      setVisible(true);
    } else {
      animate();
    }
  }, [show]);

  if (!visible) return null;

  return (
    <Container testID="animated-loading">
      <Animated.View style={{ opacity, transform: [{ scale }] }}>
        <WalletIcon size={60} color={iconColor} />
      </Animated.View>
    </Container>
  );
}
