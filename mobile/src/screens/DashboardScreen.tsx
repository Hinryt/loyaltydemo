import { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { api } from "../api/client";
import { Card } from "../components/Card";
import { ErrorState, LoadingState } from "../components/StateViews";
import { StatCard } from "../components/StatCard";
import type { Commerce, DashboardSummary } from "../types";

type Props = {
  commerce: Commerce;
};

export function DashboardScreen({ commerce }: Props) {
  const [dashboard, setDashboard] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    try {
      setError(null);
      const data = await api.getDashboard(commerce.id);
      setDashboard(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo cargar el dashboard");
    } finally {
      setLoading(false);
    }
  }, [commerce.id]);

  useEffect(() => {
    setLoading(true);
    loadDashboard();
  }, [loadDashboard]);

  if (loading && !dashboard) {
    return <LoadingState label="Preparando demo..." />;
  }

  return (
    <ScrollView
      className="flex-1 bg-mist"
      contentContainerClassName="p-5 pb-28"
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={loadDashboard} />
      }
    >
      <Card>
        <Text className="text-sm font-bold uppercase tracking-widest text-slate-400">
          Comercio seleccionado
        </Text>
        <Text className="mt-2 text-3xl font-black text-ink">{commerce.name}</Text>
        <Text className="mt-2 text-base text-slate-600">{commerce.description}</Text>
      </Card>

      {error ? <ErrorState message={error} /> : null}

      <View className="-mx-2 mt-2 flex-row flex-wrap">
        <StatCard
          label="Clientes"
          value={dashboard?.totalClients ?? 0}
          accent={commerce.primaryColor ?? undefined}
        />
        <StatCard
          label="Visitas"
          value={dashboard?.totalVisits ?? 0}
          accent={commerce.primaryColor ?? undefined}
        />
        <StatCard
          label="Inactivos"
          value={dashboard?.inactiveClients ?? 0}
          accent="#D97706"
        />
        <StatCard
          label="Recompensas"
          value={dashboard?.activeRewards ?? 0}
          accent={commerce.primaryColor ?? undefined}
        />
      </View>

      <Card>
        <Text className="text-xl font-black text-ink">Propuesta de valor</Text>
        <Text className="mt-2 text-slate-600">
          Reemplaza tarjetas fisicas por puntos digitales, visitas registradas y
          alertas accionables para recuperar clientes.
        </Text>
      </Card>
    </ScrollView>
  );
}

