import { Container } from "@components/container";
import { useCards } from "@context/cards";
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { AppNavigationRouteProps } from "src/routes";
import { Header } from "@components/header";
import { ScreenTitle } from "@components/screen-title";

import { Card as CardProps } from "@dto/card";
import { CardView } from "./components/card-view";
import { Box, Text } from "@components/global";
import { HiddedCardsContainer } from "./styles";
import { Button } from "@components/button";

export function Cards() {
  const navigation = useNavigation<AppNavigationRouteProps>();
  const { cards, fetchCards } = useCards();

  const [selectedCard, setSelectedCard] = useState<CardProps | null>(null);

  const [selectableCards, setSelectableCards] = useState<CardProps[]>(cards);

  useEffect(() => {
    fetchCards();
  }, []);

  function selectCard(card: CardProps) {
    setSelectedCard(card);
    setSelectableCards(cards?.filter((c) => c.id !== card.id));
  }

  function reset() {
    setSelectableCards([selectedCard, ...selectableCards]);
    setSelectedCard(null);
  }

  return (
    <Container>
      <Header
        variant="solid"
        title="Wallet Test"
        onAdd={() => navigation.navigate("NewCard")}
      />
      <ScreenTitle>Meus cartões</ScreenTitle>
      <Box style={{ marginTop: 80, flex: 1, justifyContent: "center" }}>
        {!selectedCard ? (
          <Box>
            <ScrollView
              bounces={false}
              style={{ maxHeight: 220 + selectableCards?.length * 40 }}
              contentContainerStyle={{ gap: 20, alignItems: "center" }}
            >
              {selectableCards?.length > 0 ? (
                <Box style={{ height: 180 + selectableCards?.length * 40 }}>
                  {selectableCards?.map((card, index) => (
                    <CardView
                      animate
                      key={card.id}
                      onPress={() => selectCard(card)}
                      position={index}
                      card={card}
                    />
                  ))}
                </Box>
              ) : (
                <Box style={{ alignItems: 'center', gap: 20 }}>
                  <Text style={{ fontSize: 16, textAlign: 'center'}}>Você ainda não tem cartões cadastrados!</Text>
                  <Button label="Cadastrar meu primeiro cartão" onPress={() => navigation.navigate('NewCard')} />
                </Box>
              )}
              {cards?.length > 0 && <Text>Usar este cartão</Text>}
            </ScrollView>
          </Box>
        ) : (
          <Box style={{ marginTop: -300 }}>
            <CardView selected onPress={() => {}} animate card={selectedCard} />
            <HiddedCardsContainer>
              {selectableCards?.map((card, index) => (
                <CardView
                  key={card.id}
                  animate
                  onPress={reset}
                  position={index}
                  card={card}
                />
              ))}
            </HiddedCardsContainer>
          </Box>
        )}
      </Box>
    </Container>
  );
}
