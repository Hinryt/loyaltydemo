import { Text, View } from "react-native";
import { Card } from "./Card";

type Props = {
  label: string;
  value: string | number;
  accent?: string;
};

export function StatCard({ label, value, accent = "#0F766E" }: Props) {
  return (
    <View className="w-1/2 px-2">
      <Card>
        <Text className="text-3xl font-black" style={{ color: accent }}>
          {value}
        </Text>
        <Text className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </Text>
      </Card>
    </View>
  );
}

