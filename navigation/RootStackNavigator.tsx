import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { getCommonScreenOptions } from "./screenOptions";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import GeneratorScreen from "@/screens/GeneratorScreen";

export type RootStackParamList = {
  Generator: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const { theme, isDark } = useTheme();
  
  return (
    <Stack.Navigator
      screenOptions={getCommonScreenOptions({
        theme: {
          backgroundRoot: theme.backgroundRoot,
          text: theme.text,
        },
        isDark,
        transparent: true,
      })}
    >
      <Stack.Screen
        name="Generator"
        component={GeneratorScreen}
        options={{
          headerTitle: () => <HeaderTitle />,
        }}
      />
    </Stack.Navigator>
  );
}
