import { Card as CardDto } from '@dto/card';
import { CardContainer, Brand, Info } from './styles';

import { StyleProp, ViewStyle } from 'react-native';
import { maskCardNumber } from '@utils/format-validators';
import { getCardMeta } from '@utils/card-meta';
import { isLightColor } from '@utils/get-color-spec';

type CardProps = {
  data: CardDto;
  style?: StyleProp<ViewStyle>;
};

export function Card({ data }: CardProps) {
  if (!data) return null;

  const cardMeta = getCardMeta(data.number)

  const dark = isLightColor(cardMeta.colors[0])

  return (
    // @ts-ignore
    <CardContainer colors={cardMeta.colors}>
      <Brand dark={dark}>{cardMeta?.displayName ?? ''}</Brand>
      <Info dark={dark}>{data?.holderName}</Info>
      <Info dark={dark}>{maskCardNumber(data?.number)}</Info>
      <Info dark={dark}>Validade {data?.expirationDate}</Info>
    </CardContainer>
  );
}