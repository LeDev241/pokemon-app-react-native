import { useThemedColors } from "@/hooks/useThemdColors";
import { useEffect } from "react";
import { type ViewProps, type ViewStyle } from "react-native";
import Animeted,{
  Easing,
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = ViewProps & {
  backgroundColor: string;
};

export function RouteView({ style, backgroundColor, ...rest }: Props) {
  const colors = useThemedColors();
  const progress = useSharedValue(0);
  const animatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        progress.value,
        [0, 1],
        [colors.tint, backgroundColor ?? colors.tint]
      ),
    };
  }, [backgroundColor]);

  useEffect(() => {
    if (backgroundColor) {
        progress.value = 0;
      progress.value = withTiming(1, {
        duration: 700,
        easing: Easing.out(Easing.quad),
        reduceMotion: ReduceMotion.System,
      });
    }
  }, [backgroundColor]);

  if (!backgroundColor) {
    return (
      <SafeAreaView
        style={[routeStyle, { backgroundColor: colors.tint }, style]}
        {...rest}
      />
    );
  }

  return (
    <Animeted.View style={[{ flex: 1 }, animatedStyle, style]}>
      <SafeAreaView style={routeStyle} {...rest} />
    </Animeted.View>
  );
}

const routeStyle = {
  flex: 1,
  padding: 4,
} satisfies ViewStyle;
