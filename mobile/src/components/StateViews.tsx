import { ActivityIndicator, Text, View } from "react-native";

export function LoadingState({ label = "Cargando..." }: { label?: string }) {
  return (
    <View className="flex-1 items-center justify-center p-8">
      <ActivityIndicator />
      <Text className="mt-3 text-slate-500">{label}</Text>
    </View>
  );
}

export function EmptyState({ label }: { label: string }) {
  return (
    <View className="rounded-3xl border border-dashed border-slate-300 bg-white p-6">
      <Text className="text-center text-slate-500">{label}</Text>
    </View>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <View className="rounded-3xl border border-red-100 bg-red-50 p-5">
      <Text className="font-semibold text-red-700">{message}</Text>
    </View>
  );
}

