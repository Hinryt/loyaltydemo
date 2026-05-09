import { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, Text } from "react-native";
import { api } from "../api/client";
import { Card } from "../components/Card";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import type { Commerce, InactiveClientAlert } from "../types";

type Props = {
  commerce: Commerce;
};

export function AlertsScreen({ commerce }: Props) {
  const [alerts, setAlerts] = useState<InactiveClientAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAlerts = useCallback(async () => {
    try {
      setError(null);
      const data = await api.listInactiveAlerts(commerce.id);
      setAlerts(data.alerts);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron cargar alertas");
    } finally {
      setLoading(false);
    }
  }, [commerce.id]);

  useEffect(() => {
    setLoading(true);
    loadAlerts();
  }, [loadAlerts]);

  if (loading && alerts.length === 0) {
    return <LoadingState label="Buscando clientes inactivos..." />;
  }

  return (
    <ScrollView
      className="flex-1 bg-mist"
      contentContainerClassName="p-5 pb-28"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadAlerts} />}
    >
      <Text className="mb-2 text-3xl font-black text-ink">Alertas</Text>
      <Text className="mb-5 text-slate-500">
        Clientes que no visitan hace mas de 30 dias.
      </Text>

      {error ? <ErrorState message={error} /> : null}
      {alerts.length === 0 ? (
        <EmptyState label="No hay clientes inactivos para contactar." />
      ) : null}

      {alerts.map((alert) => (
        <Card key={alert.client.id}>
          <Text className="text-lg font-black text-ink">{alert.client.fullName}</Text>
          <Text className="mt-1 text-slate-500">{alert.client.phone}</Text>
          <Text className="mt-4 rounded-2xl bg-amber-50 p-4 font-semibold text-amber-800">
            {alert.message}
          </Text>
        </Card>
      ))}
    </ScrollView>
  );
}

