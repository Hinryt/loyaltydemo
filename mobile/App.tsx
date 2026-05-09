import "./global.css";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { api } from "./src/api/client";
import { LoadingState, ErrorState } from "./src/components/StateViews";
import { Tabs, type TabKey } from "./src/navigation/Tabs";
import { AlertsScreen } from "./src/screens/AlertsScreen";
import { ClientDetailScreen } from "./src/screens/ClientDetailScreen";
import { ClientsScreen } from "./src/screens/ClientsScreen";
import { DashboardScreen } from "./src/screens/DashboardScreen";
import { RewardsScreen } from "./src/screens/RewardsScreen";
import type { Commerce } from "./src/types";

export default function App() {
  const [commerce, setCommerce] = useState<Commerce | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  useEffect(() => {
    api
      .listCommerces()
      .then((commerces) => {
        setCommerce(commerces[0] ?? null);
        if (commerces.length === 0) {
          setError("No hay comercios. Ejecuta el seed del backend.");
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "No se pudo conectar al API");
      })
      .finally(() => setLoading(false));
  }, []);

  const selectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    setActiveTab("detail");
  };

  const renderScreen = () => {
    if (!commerce) {
      return <ErrorState message={error ?? "No hay comercio seleccionado"} />;
    }

    if (activeTab === "dashboard") return <DashboardScreen commerce={commerce} />;
    if (activeTab === "clients") {
      return <ClientsScreen commerce={commerce} onSelectClient={selectClient} />;
    }
    if (activeTab === "detail") {
      return (
        <ClientDetailScreen
          commerce={commerce}
          clientId={selectedClientId}
          onBackToClients={() => setActiveTab("clients")}
        />
      );
    }
    if (activeTab === "rewards") return <RewardsScreen commerce={commerce} />;
    return <AlertsScreen commerce={commerce} />;
  };

  if (loading) {
    return <LoadingState label="Conectando con la demo..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-mist">
      <StatusBar style="dark" />
      {renderScreen()}
      {commerce ? (
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          color={commerce.primaryColor ?? undefined}
        />
      ) : null}
    </SafeAreaView>
  );
}
