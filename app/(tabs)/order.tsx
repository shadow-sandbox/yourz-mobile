import { getOrders } from '@/services/order';
import { useAuthStore } from '@/store/authStore';
import { FontAwesome } from '@expo/vector-icons';
import dayjs from 'dayjs';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

export default function OrderScreen() {
  const { isAuthenticated } = useAuthStore((state) => state.auth);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      if (!isAuthenticated) return;
      setIsLoading(true);
      const { results } = await getOrders();
      setOrders(results);
      setIsLoading(false);
    })();
  }, []);

  const renderStatus = (status: string) => (
    <View style={[styles.statusBadge, { backgroundColor: statusColors[status] || '#888' }]}>
      <Text style={styles.statusText}>{statusLabels[status] || status}</Text>
    </View>
  );

  const renderPaymentMethod = (method: string) => (
    <View>
      {method === 'MasterCard' && <FontAwesome name="cc-mastercard" size={24} color="#FFCF5E" />}
      {method === 'Visa' && <FontAwesome name="cc-visa" size={24} color="#FFCF5E" />}
    </View>
  );

  const OrderItemView = ({ item }: any) => (
    <Pressable
      style={styles.card}
      android_ripple={{ color: '#222' }}
      onPress={() => router.push({ pathname: '/order/[id]', params: { id: item.id } })}
    >
      <View style={styles.row}>
        <Text style={styles.orderNumber}>#{item.number}</Text>
        <Text style={styles.orderDate}>{dayjs(item.date_created).format('D MMM YYYY')}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.cardBrand}>{renderPaymentMethod(item.billing?.card?.brand) || '—'}</Text>
        {renderStatus(item.status)}
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>
          Quantité: <Text style={styles.value}>{item.item_quantity}</Text>
        </Text>
        <Text style={styles.label}>
          Total: <Text style={styles.value}>{Number(item.grand_total).toFixed(2)} €</Text>
        </Text>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#15151B' }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Commandes</Text>
      </View>
      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#FFF" />
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.centered}>
          <Text style={{ color: '#888', fontSize: 16 }}>Aucune commande trouvée.</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={({ id }) => String(id)}
          renderItem={({ item }) => <OrderItemView item={item} />}
          contentContainerStyle={{ padding: 20, paddingTop: 0 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#23232A',
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderNumber: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  orderDate: {
    color: '#AAA',
    fontSize: 14,
  },
  cardBrand: {
    color: '#CCC',
    fontSize: 14,
  },
  statusBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  statusText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  label: {
    color: '#AAA',
    fontSize: 14,
  },
  value: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
