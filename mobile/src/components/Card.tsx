import type { PropsWithChildren } from "react";
import { View } from "react-native";

export function Card({ children }: PropsWithChildren) {
  return (
    <View className="mb-4 rounded-3xl border border-emerald-900/5 bg-white p-5 shadow-sm">
      {children}
    </View>
  );
}

