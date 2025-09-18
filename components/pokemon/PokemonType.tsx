import { Colors } from "@/contants/Colors"
import { View, ViewStyle } from "react-native"
import { ThemedText } from "../ThemedText"

type Props = {
    name: keyof (typeof Colors)['type']
}

export function PokemonType({ name }: Props) {
    return <View style={[roostyle, {backgroundColor: Colors.type[name]}]}>
        <ThemedText color="grayWhite" variant="subtitle3" style={{textTransform: 'capitalize'}}>
            {name}
        </ThemedText>
    </View>
}

const roostyle = {
    flex: 0,
    height: 20,
    paddingHorizontal: 8,
    borderRadius: 8
} satisfies ViewStyle