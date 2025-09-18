import { Image, StyleSheet, TextInput, View } from "react-native";
import { Row } from "@/components/Row";
import { useThemedColors } from "@/hooks/useThemdColors";

type Props = {
  value: string;
  onChange: (s: string) => void;
};

export function SearchBar({ value, onChange }: Props) {
  const colors = useThemedColors();
  return (
    <Row
      gap={8}
      style={[styles.wrapper, { backgroundColor: colors.grayWhite }]}
    >
      <Image
        source={require("@/assets/images/search-icon.png")}
        style={{ width: 16, height: 16 }}
      />
      <TextInput
        style={styles.input}
        placeholder="Rechercher..."
        placeholderTextColor={colors.grayDark}
        onChangeText={onChange}
        value={value}
      />
    </Row>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    borderRadius: 16,
    height: 40,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    lineHeight: 20,
    paddingVertical: 0
  }
  
});
