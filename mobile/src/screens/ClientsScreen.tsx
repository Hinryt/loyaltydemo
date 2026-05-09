import { useCallback, useEffect, useState } from "react";
import { Pressable, RefreshControl, ScrollView, Text, View } from "react-native";
import { api } from "../api/client";
import { Card } from "../components/Card";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import type { Client, Commerce } from "../types";

type Props = {
  commerce: Commerce;
  onSelectClient: (clientId: string) => void;
};

export function ClientsScreen({ commerce, onSelectClient }: Props) {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadClients = useCallback(async () => {
    try {
      setError(null);
      setClients(await api.listClients(commerce.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudieron cargar clientes");
    } finally {
      setLoading(false);
    }
  }, [commerce.id]);

  useEffect(() => {
    setLoading(true);
    loadClients();
  }, [loadClients]);

  if (loading && clients.length === 0) {
    return <LoadingState label="Cargando clientes..." />;
  }

  return (
    <ScrollView
      className="flex-1 bg-mist"
      contentContainerClassName="p-5 pb-28"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadClients} />}
    >
      <Text className="mb-4 text-3xl font-black text-ink">Clientes</Text>
      {error ? <ErrorState message={error} /> : null}
      {clients.length === 0 ? <EmptyState label="No hay clientes registrados." /> : null}

      {clients.map((client) => (
        <Pressable key={client.id} onPress={() => onSelectClient(client.id)}>
          <Card>
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-4">
                <Text className="text-lg font-black text-ink">{client.fullName}</Text>
                <Text className="mt-1 text-slate-500">{client.phone}</Text>
              </View>
              <View className="rounded-2xl bg-emerald-50 px-3 py-2">
                <Text
                  className="font-black"
                  style={{ color: commerce.primaryColor ?? "#0F766E" }}
                >
                  {client.points} pts
                </Text>
              </View>
            </View>
            <Text className="mt-3 text-sm text-slate-500">
              {client.visitsCount} visitas registradas
            </Text>
          </Card>
        </Pressable>
      ))}
    </ScrollView>
  );
}

