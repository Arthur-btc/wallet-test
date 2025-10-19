import { Card } from "@components/card";
import { Card as CardProps } from "@dto/card";
import { Container } from "./styles";
import { BounceView } from "@components/bounce-view";
import { PressableProps } from "react-native";
import { Button } from "@components/button";

interface CardItemProps {
  selected?: boolean;
  card: CardProps;
  position?: number;
  animate?: boolean;
}

export function CardView({
  card,
  selected,
  position = 0,
  animate = false,
  ...props
}: CardItemProps & PressableProps) {
  const CardContainer = () => (
    <Container position={position} {...props}>
      <Card data={card} />
      {selected && <Button label="pagar com este cartão" onPress={() => {}} />}
    </Container>
  );

  return animate ? (
    <BounceView>
      <CardContainer />
    </BounceView>
  ) : (
    <CardContainer />
  );
}
