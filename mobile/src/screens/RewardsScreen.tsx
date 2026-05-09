import { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { api } from "../api/client";
import { Card } from "../components/Card";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import type { Commerce, Reward } from "../types";

type Props = {
  commerce: Commerce;
};

export function RewardsScreen({ commerce }: Props) {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRewards = useCallback(async () => {
    try {
      setError(null);
      setRewards(await api.listRewards(commerce.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron cargar recompensas");
    } finally {
      setLoading(false);
    }
  }, [commerce.id]);

  useEffect(() => {
    setLoading(true);
    loadRewards();
  }, [loadRewards]);

  if (loading && rewards.length === 0) {
    return <LoadingState label="Cargando recompensas..." />;
  }

  return (
    <ScrollView
      className="flex-1 bg-mist"
      contentContainerClassName="p-5 pb-28"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadRewards} />}
    >
      <Text className="mb-4 text-3xl font-black text-ink">Recompensas</Text>
      {error ? <ErrorState message={error} /> : null}
      {rewards.length === 0 ? <EmptyState label="No hay recompensas creadas." /> : null}

      {rewards.map((reward) => (
        <Card key={reward.id}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1 pr-4">
              <Text className="text-lg font-black text-ink">{reward.title}</Text>
              <Text className="mt-1 text-slate-500">{reward.description}</Text>
            </View>
            <View
              className={`rounded-full px-3 py-1 ${
                reward.isActive ? "bg-emerald-50" : "bg-slate-100"
              }`}
            >
              <Text
                className={`text-xs font-black ${
                  reward.isActive ? "text-emerald-700" : "text-slate-400"
                }`}
              >
                {reward.isActive ? "Activa" : "Inactiva"}
              </Text>
            </View>
          </View>
          <Text
            className="mt-4 text-2xl font-black"
            style={{ color: commerce.primaryColor ?? "#0F766E" }}
          >
            {reward.requiredPoints} pts
          </Text>
        </Card>
      ))}
    </ScrollView>
  );
}

