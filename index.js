import { FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import Screen from "../../components/Screen";
import Title from "../../components/Title";
import AppText from "../../components/AppText";

import { getAllServices } from "../../features/services/services.logic";
import { ServiceItem } from "../../features/services/services.ui";

export default function ServicesScreen() {
  const router = useRouter();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadServices() {
      try {
        const data = await getAllServices();
        setServices(data);
      } catch (e) {
        console.warn(e);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  if (loading) {
    return (
      <Screen>
        <AppText>Chargement...</AppText>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <AppText>Erreur lors du chargement des services</AppText>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={services}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ServiceItem
            service={item}
            onPress={() => router.push(`/services/${item.id}`)}
          />
        )}
        ListHeaderComponent={
          <Title style={{ marginVertical: 20 }}>
            Nos services
          </Title>
        }
        contentContainerStyle={{
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  );
}


//loading 
//Erreur 
//Data 
//API distance
//Responsive OK 

