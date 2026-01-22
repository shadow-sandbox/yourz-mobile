import { getMontage } from '@/services/montage';
import { getOrder } from '@/services/order';
import { useMontageStore } from '@/store/montageStore';
import Entypo from '@expo/vector-icons/Entypo';
import dayjs from 'dayjs';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Order as swellOrder } from 'swell-js';

const statusColors: Record<string, string> = {
  payment_pending: '#FFA500',
  delivery_pending: '#2ECC40',
  complete: '#3498DB',
  canceled: '#E74C3C',
};

const statusLabels: Record<string, string> = {
  payment_pending: 'Non payé',
  delivery_pending: 'Payé',
  complete: 'Complète',
  canceled: 'Annulée',
};

const API_SERVER_URL = process.env.VITE_SERVER_URL + '/api';

export const CLOUD_IMAGE_URL = process.env.EXPO_PUBLIC_IMAGE_SERVER_URL
  ? process.env.EXPO_PUBLIC_IMAGE_SERVER_URL
  : API_SERVER_URL + '/getMontageImage';

export default function OrderDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [order, setOrder] = useState<swellOrder | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dataSources, setDataSources] = useState<any[]>([]);

  const variantProducts = useMontageStore((state) => state.variantProducts);

  const formatDataSource = async (order: swellOrder, variantProducts: any) => {
    const items = order.items || [];
    const montageIds = (order?.metadata as any)?.montages;
    const montages = await Promise.all(montageIds?.map((id: string) => getMontage(id)));

    return montages.map((montage: any, i: number) => {
      const previewImageUrl = `${CLOUD_IMAGE_URL}/tr:w-270,h-360,c-at_max?id=${montage.objectId}&v=${montage.version}`;
      const product = variantProducts.find((variant: any) => variant.id === montage.idVariant);
      return {
        key: i,
        imageUrl: previewImageUrl,
        items: items[Math.min(i, items.length - 1)],
        quantity: montage.quantity,
        price: product?.price,
        total: montage.quantity * product?.price,
        name: product?.name || 'Produit',
      };
    });
  };

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      const order = await getOrder(id as string);
      const dataSources = await formatDataSource(order, variantProducts);
      setOrder(order);
      setDataSources(dataSources);
      setIsLoading(false);
    })();
  }, [id]);

  const renderStatus = (status: string) => (
    <View style={[styles.statusBadge, { backgroundColor: statusColors[status] || '#888' }]}>
      <Text style={styles.statusText}>{statusLabels[status] || status}</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen
        name="Order"
        options={{
          headerTitle: `Commande N° ${order?.number || ''}`,
          headerLeft: () => (
            <TouchableOpacity style={{ paddingHorizontal: 20 }} onPress={() => router.back()}>
              <Entypo name="chevron-thin-left" size={24} color="white" />
            </TouchableOpacity>
          ),
        }}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {isLoading || !order ? (
            <View style={styles.centered}>
              <ActivityIndicator size="large" color="#FFF" />
            </View>
          ) : (
            <View style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.label}>Numéro :</Text>
                <Text style={styles.value}>{order.number}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Total :</Text>
                <Text style={styles.value}>{Number(order.grand_total).toFixed(2)} €</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Quantité :</Text>
                <Text style={styles.value}>{order.item_quantity}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Status :</Text>
                {renderStatus(order.status as string)}
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Date :</Text>
                <Text style={styles.value}>{dayjs(order.date_created).format('D MMM YYYY')}</Text>
              </View>
              <View style={styles.divider} />
              <Text style={[styles.title]}>Articles</Text>
              {dataSources.length === 0 ? (
                <Text style={styles.emptyText}>Aucun article trouvé.</Text>
              ) : (
                dataSources.map((item) => (
                  <View key={item.key} style={styles.itemCard}>
                    <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemInfo}>Quantité: {item.quantity}</Text>
                      <Text style={styles.itemInfo}>Prix: {Number(item.price).toFixed(2)} €</Text>
                      <Text style={styles.itemInfo}>Total: {Number(item.total).toFixed(2)} €</Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#15151B',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#23232A',
    padding: 22,
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontWeight: 'bold',
    color: '#AAA',
    fontSize: 16,
  },
  value: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginLeft: 8,
  },
  statusText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 16,
    borderRadius: 1,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#292933',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  itemImage: {
    width: 60,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#444',
  },
  itemName: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  itemInfo: {
    color: '#CCC',
    fontSize: 14,
    marginBottom: 2,
  },
  emptyText: {
    color: '#888',
    fontSize: 15,
    textAlign: 'center',
    marginVertical: 12,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
