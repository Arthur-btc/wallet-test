import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

import { theme } from "@theme/theme";
import { Container } from "@components/container";
import { Header } from "@components/header";
import { BounceView } from "@components/bounce-view";
import { Box, Row, Text } from "@components/global";
import { Input } from "@components/input";
import { Camera } from "@components/camera";
import { Button } from "@components/button";

import { useCards } from "@context/cards";
import { Card as CardProps } from "@dto/card";

import {
  expectedCVVSize,
  formatCardNumber,
  formatCVV,
  formatExpirationDate,
  isValidCardNumber,
  isValidCVV,
  isValidExpirationDate,
} from "@utils/format-validators";
import { CardMetadata, getCardMeta } from "@utils/card-meta";
import { Card } from "@components/card";
import { useNavigation } from "@react-navigation/native";
import { AppNavigationRouteProps } from "src/routes";

export function NewCard() {
  const { save } = useCards();
  const navigation = useNavigation<AppNavigationRouteProps>()

  const [showCamera, setShowCamera] = useState<boolean>(false);

  const [cardMeta, setCardMeta] = useState<CardMetadata | null>(null);

  const [cardNumber, setCardNumber] = useState<string>("");

  useEffect(() => {
    const cardMetadata = getCardMeta(cardNumber);

    setCardMeta(cardMetadata);
  }, [cardNumber]);

  const [holderName, setHolderName] = useState<string>("");
  const [expirationDate, setExpirationDate] = useState<string>("");
  const [cvv, setCvv] = useState<string>("");

  const [showCardPreview, setShowCardPreview] = useState<boolean>(false);

  function isAValidCard() {
    return (
      isValidCardNumber(cardNumber) &&
      holderName?.length > 6 &&
      isValidExpirationDate(expirationDate) &&
      isValidCVV(cvv, cardMeta?.brand)
    );
  }

  async function addCard() {
    if (showCardPreview) {
      navigation.navigate('Cards')
      return
    }

    if (!isAValidCard()) return;

    const card: CardProps = {
      number: cardNumber,
      cvv,
      expirationDate,
      holderName,
    };

    await save(card);

    setShowCardPreview(true);
  }

  return (
    <Container showShapes>
      <Header title="cadastro" />
      {showCamera && (
        <Camera
          onClose={() => setShowCamera(false)}
          onTakePicture={() => setShowCamera(false)}
        />
      )}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            gap: 20,
          }}
          bounces={false}
        >
          <BounceView>
            <Text style={{ fontSize: theme.fontSize.xxl, alignSelf: "center" }}>
              Wallet Test
            </Text>
          </BounceView>
          {showCardPreview ? (
            <Box style={{ alignItems: "center" }}>
              <Text
                style={{ fontSize: 14, marginBottom: 20 }}
              >Cartão cadastrado com sucesso!</Text>
              <Card
                data={{
                  number: cardNumber,
                  cvv,
                  expirationDate,
                  holderName,
                }}
              />
            </Box>
          ) : (
            <Box>
              <Input
                icon="camera"
                onPressIcon={() => setShowCamera(true)}
                label="Número do cartão"
                placeholder="**** **** **** ****"
                onChangeText={(text) => setCardNumber(formatCardNumber(text))}
                value={cardNumber}
                maxLength={19}
                keyboardType="numeric"
                autoComplete="cc-number"
                textContentType="creditCardNumber"
                isInvalid={!!cardNumber && !isValidCardNumber(cardNumber)}
                errorText="Número do cartão inválido"
              />
              <Input
                label="Nome como no cartão"
                placeholder="Ex: JOAO DA SILVA"
                value={holderName}
                onChangeText={setHolderName}
                isInvalid={!!holderName && holderName?.length < 6}
                errorText="Por favor informe o nome completo como no cartão"
              />
              <Row>
                <Input
                  label="Vencimento"
                  placeholder="MM/AA"
                  value={expirationDate}
                  onChangeText={(text) =>
                    setExpirationDate(formatExpirationDate(text))
                  }
                  keyboardType="number-pad"
                  maxLength={5}
                  isInvalid={
                    !!expirationDate && !isValidExpirationDate(expirationDate)
                  }
                  errorText="Por favor insira uma data valida e superior a hoje"
                />
                <Input
                  label="CVV"
                  placeholder="***"
                  value={cvv}
                  onChangeText={(text) => setCvv(formatCVV(text))}
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={expectedCVVSize(cardMeta?.brand)}
                  isInvalid={!!cvv && !isValidCVV(cvv, cardMeta?.brand)}
                  errorText="Por favor verifique o código de segurança"
                />
              </Row>
            </Box>
          )}
          <Button
            onPress={addCard}
            label={showCardPreview ? 'Ir para "Meus cartões"' : "Avançar"}
            disabled={!isAValidCard()}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
}
