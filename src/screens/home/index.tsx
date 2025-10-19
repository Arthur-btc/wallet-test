import { Button } from "@components/button";
import { Container } from "@components/container";
import { theme } from "@theme/theme";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BtnContainer } from "./styles";
import { AppNavigationRouteProps } from "src/routes";
import { Text } from "@components/global";

export function Home() {
  const navigation = useNavigation<AppNavigationRouteProps>();

  return (
    <Container showShapes>
      <SafeAreaView
        style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
      >
        <Text style={{ fontSize: theme.fontSize.xxl, marginBottom: 20 }}>
          Wallet Test
        </Text>
        <BtnContainer>
          <Button
            label="Meus cartões"
            onPress={() => navigation.navigate("Cards")}
          />
          <Button
            variant="secondary"
            label="Cadastrar cartão"
            onPress={() => navigation.navigate("NewCard")}
          />
        </BtnContainer>
      </SafeAreaView>
    </Container>
  );
}
