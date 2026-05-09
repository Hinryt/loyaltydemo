import { useCallback, useEffect, useState } from "react";
import { Alert, RefreshControl, ScrollView, Text, View } from "react-native";
import { api } from "../api/client";
import { Card } from "../components/Card";
import { PrimaryButton } from "../components/PrimaryButton";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import type { Client, Commerce, Reward } from "../types";

type Props = {
  commerce: Commerce;
  clientId: string | null;
  onBackToClients: () => void;
};

const formatDate = (value?: string | null) => {
  if (!value) return "Sin visitas";
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
};

export function ClientDetailScreen({ commerce, clientId, onBackToClients }: Props) {
  const [client, setClient] = useState<Client | null>(null);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(Boolean(clientId));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!clientId) return;

    try {
      setError(null);
      const [clientData, rewardData] = await Promise.all([
        api.getClient(clientId),
        api.listRewards(commerce.id)
      ]);
      setClient(clientData);
      setRewards(rewardData.filter((reward) => reward.isActive));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo cargar el cliente");
    } finally {
      setLoading(false);
    }
  }, [clientId, commerce.id]);

  useEffect(() => {
    setLoading(Boolean(clientId));
    loadDetail();
  }, [loadDetail, clientId]);

  const registerVisit = async () => {
    if (!client) return;
    setSaving(true);
    try {
      const result = await api.registerVisit(client.id, 10);
      setClient((current) => ({ ...current, ...result.client }));
    } catch (err) {
      Alert.alert("No se pudo registrar", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const redeem = async (reward: Reward) => {
    if (!client) return;
    setSaving(true);
    try {
      const result = await api.redeemReward(client.id, reward.id);
      setClient((current) => ({ ...current, ...result.client }));
    } catch (err) {
      Alert.alert("Canje rechazado", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  if (!clientId) {
    return (
      <ScrollView className="flex-1 bg-mist" contentContainerClassName="p-5 pb-28">
        <Text className="mb-4 text-3xl font-black text-ink">Detalle</Text>
        <EmptyState label="Selecciona un cliente desde la lista para ver el detalle." />
        <View className="mt-4">
          <PrimaryButton onPress={onBackToClients} color={commerce.primaryColor ?? undefined}>
            Ver clientes
          </PrimaryButton>
        </View>
      </ScrollView>
    );
  }

  if (loading && !client) {
    return <LoadingState label="Cargando detalle..." />;
  }

  return (
    <ScrollView
      className="flex-1 bg-mist"
      contentContainerClassName="p-5 pb-28"
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadDetail} />}
    >
      {error ? <ErrorState message={error} /> : null}

      {client ? (
        <>
          <Card>
            <Text className="text-3xl font-black text-ink">{client.fullName}</Text>
            <Text className="mt-2 text-slate-500">{client.phone}</Text>
            {client.email ? <Text className="text-slate-500">{client.email}</Text> : null}

            <View className="mt-5 flex-row">
              <View className="mr-3 flex-1 rounded-3xl bg-emerald-50 p-4">
                <Text
                  className="text-3xl font-black"
                  style={{ color: commerce.primaryColor ?? "#0F766E" }}
                >
                  {client.points}
                </Text>
                <Text className="text-xs font-bold uppercase text-slate-500">Puntos</Text>
              </View>
              <View className="flex-1 rounded-3xl bg-amber-50 p-4">
                <Text className="text-3xl font-black text-clay">{client.visitsCount}</Text>
                <Text className="text-xs font-bold uppercase text-slate-500">Visitas</Text>
              </View>
            </View>

            <Text className="mt-4 text-slate-500">
              Ultima visita: {formatDate(client.lastVisitAt)}
            </Text>
          </Card>

          <View className="mb-4">
            <PrimaryButton
              disabled={saving}
              onPress={registerVisit}
              color={commerce.primaryColor ?? undefined}
            >
              Registrar visita (+10 puntos)
            </PrimaryButton>
          </View>

          <Text className="mb-3 text-2xl font-black text-ink">Canjear recompensa</Text>
          {rewards.map((reward) => (
            <Card key={reward.id}>
              <Text className="text-lg font-black text-ink">{reward.title}</Text>
              <Text className="mt-1 text-slate-500">{reward.description}</Text>
              <View className="mt-4 flex-row items-center justify-between">
                <Text className="font-bold text-slate-600">
                  {reward.requiredPoints} puntos
                </Text>
                <PrimaryButton
                  disabled={saving || client.points < reward.requiredPoints}
                  onPress={() => redeem(reward)}
                  color={commerce.primaryColor ?? undefined}
                >
                  Canjear
                </PrimaryButton>
              </View>
            </Card>
          ))}
        </>
      ) : null}
    </ScrollView>
  );
}

