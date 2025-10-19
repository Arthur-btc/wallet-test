import { theme } from "@theme/theme";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Container, Content, Pressable, Title } from "./styles";

type HeaderProps = {
  title: string;
  variant?: "solid" | "outline";
  onAdd?: () => void;
  screenName?: string;
};

export function Header({
  title,
  variant = "outline",
  onAdd,
}: HeaderProps) {
  const navigation = useNavigation();

  return (
    <Container variant={variant}>
      <Content>
        <Pressable
          onPress={() => navigation.goBack()}
          testID="cp-header-back-btn"
        >
          <Feather
            name="arrow-left"
            size={26}
            color={theme.colors.light_blue}
          />
        </Pressable>
        <Title variant={variant}>{title}</Title>
        <Pressable
          visible={!!onAdd}
          disabled={!onAdd}
          onPress={onAdd}
          testID="cp-header-add-btn"
        >
          <Feather name="plus" size={26} color={theme.colors.light_blue} />
        </Pressable>
      </Content>
    </Container>
  );
}
