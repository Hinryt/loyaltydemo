import { Pressable, Text, View } from "react-native";

export type TabKey = "dashboard" | "clients" | "detail" | "rewards" | "alerts";

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: "dashboard", label: "Inicio" },
  { key: "clients", label: "Clientes" },
  { key: "detail", label: "Detalle" },
  { key: "rewards", label: "Premios" },
  { key: "alerts", label: "Alertas" }
];

type Props = {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
  color?: string;
};

export function Tabs({ activeTab, onChange, color = "#0F766E" }: Props) {
  return (
    <View className="absolute bottom-0 left-0 right-0 border-t border-slate-200 bg-white px-3 pb-6 pt-3">
      <View className="flex-row justify-between">
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onChange(tab.key)}
              className="flex-1 items-center rounded-2xl py-3"
              style={{ backgroundColor: active ? `${color}18` : "transparent" }}
            >
              <Text
                className="text-xs font-black"
                style={{ color: active ? color : "#64748B" }}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

