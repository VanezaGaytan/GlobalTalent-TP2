import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

import Screen from "../../components/Screen";
import Title from "../../components/Title";
import AppText from "../../components/AppText";

import { getServiceById } from "../../features/services/services.logic";

export default function ServiceDetails() {
  const { id } = useLocalSearchParams();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadService() {
      try {
        const data = await getServiceById(id);
        setService(data);
      } catch (err) {
        setError("Service introuvable.");
      } finally {
        setLoading(false);
      }
    }

    loadService();
  }, [id]);

  if (loading) {
    return (
      <Screen>
        <AppText>Chargement du service...</AppText>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <AppText style={{ color: "red" }}>{error}</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <Title>{service.title}</Title>
      <AppText>{service.description}</AppText>
      <AppText style={{ marginTop: 10 }}>
        Prix : {service.price} €
      </AppText>
    </Screen>
  );
}


//Nous utilison une API distanxe (DummyJSON) 
//  Deux appels fonctionnels (liste + détail)
//  États UI : loading, error, data
// Architecture séparée (api / logic / ui / screen)
