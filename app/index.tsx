import { Card } from "@/components/Card";
import { PokemonCard } from "@/components/pokemon/PokemonCard";
import { RouteView } from "@/components/RouteView";
import { Row } from "@/components/Row";
import { SearchBar } from "@/components/SearchBar";
import { SortButton } from "@/components/SortButton";
import { ThemedText } from "@/components/ThemedText";
import { getPokemonId } from "@/functions/pokemons";
import { useFetchQuery, useInfiniteFecthQuery } from "@/hooks/useFetchQuery";
import { useThemedColors } from "@/hooks/useThemdColors";
import { Link } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  const colors = useThemedColors();

  const { data, isFetching, fetchNextPage } =
    useInfiniteFecthQuery("/pokemon?limit=21");

  const [search, setSearch] = useState("");

  const [sortKey, setSortKey] = useState<"id" | "name">("id");

  const pokemons =
    data?.pages.flatMap((page) =>
      page.results.map((r) => ({ name: r.name, id: getPokemonId(r.url) }))
    ) ?? [];

  const filteredPkemons = [
    ...(search
      ? pokemons.filter(
          (p) =>
            p.name.includes(search.toLowerCase()) || p.id.toString() === search
        )
      : pokemons),
  ].sort((a, b) => (a[sortKey] > b[sortKey] ? -1 : 1));

  return (
    <RouteView>
      <Row style={styles.header} gap={12}>
        <Image
          source={require("@/assets/images/pokeball.png")}
          style={{ width: 32, height: 32 }}
        />
        <ThemedText variant="headline" color="grayWhite">
          Pokédex
        </ThemedText>
      </Row>
      <Row gap={16} style={styles.form}>
        <SearchBar value={search} onChange={setSearch} />
        <SortButton value={sortKey} onChange={setSortKey} />
      </Row>

      <Card style={styles.body}>
        <FlatList
          data={filteredPkemons}
          numColumns={3}
          contentContainerStyle={(styles.gridGap, styles.list)}
          columnWrapperStyle={styles.gridGap}
          ListFooterComponent={
            isFetching ? <ActivityIndicator color={colors.tint} /> : null
          }
          onEndReached={search ? undefined : () => fetchNextPage()}
          renderItem={({ item }) => (
            <PokemonCard
              id={item.id}
              name={item.name}
              style={{ flex: 1 / 3 }}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </Card>
    </RouteView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 12,
    paddingBottom: 8,
  },
  body: {
    flex: 1,
    marginTop: 16,
  },
  gridGap: {
    gap: 8,
  },
  list: {
    padding: 12,
  },
  form: {
    paddingHorizontal: 12,
  },
});
