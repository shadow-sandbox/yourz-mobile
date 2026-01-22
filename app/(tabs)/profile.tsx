import Button from '@/components/Button';
import { logout } from '@/services/auth';
import { useAuthStore } from '@/store/authStore';
import { useMontageStore } from '@/store/montageStore';
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import SimpleLineIcons from '@expo/vector-icons/SimpleLineIcons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Profile = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const cleanMontages = useMontageStore((state) => state.cleanMontages);
  const authLogout = useAuthStore((state) => state.logout);
  const { account } = useAuthStore((state) => state.auth);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      cleanMontages();
      authLogout();
      router.push('/(tabs)');
    } catch (error) {
      console.error('❌ Logout failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, paddingBottom: 84, backgroundColor: '#15151B' }}>
      <View style={styles.container}>
        <FontAwesome name="user-circle" size={100} color="white" style={styles.avatar} />
        <Text style={styles.profileName}>{account?.name}</Text>
        <Text style={styles.profileEmail}>{account?.email}</Text>
        <View style={styles.cardWrapper}>
          <TouchableOpacity onPress={() => {}}>
            <View style={styles.card}>
              <View style={styles.cardIcon}>
                <AntDesign name="user" size={24} color="white" />
                <Text style={styles.cardTitle}>Info personnel</Text>
              </View>
              <Feather name="chevron-right" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.cardWrapper}>
          <TouchableOpacity onPress={() => {}}>
            <View style={styles.card}>
              <View style={styles.cardIcon}>
                <Feather name="lock" size={24} color="white" />
                <Text style={styles.cardTitle}>Mot de passe</Text>
              </View>
              <Feather name="chevron-right" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.cardWrapper}>
          <TouchableOpacity onPress={() => {}}>
            <View style={styles.card}>
              <View style={styles.cardIcon}>
                <SimpleLineIcons name="handbag" size={24} color="white" />
                <Text style={styles.cardTitle}>Commande</Text>
              </View>
              <Feather name="chevron-right" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        <View style={{ width: '100%', marginTop: 'auto' }}>
          <Button title="Déconnexion" onPress={handleLogout} disabled={isLoading} isLoading={isLoading}>
            <MaterialIcons name="logout" size={18} color="black" />
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  button: {
    width: '100%',
  },
  profileName: {
    fontSize: 22,
    fontWeight: 600,
    color: '#ffcf5e',
    marginTop: 10,
  },
  profileEmail: {
    fontSize: 14,
    color: '#FFFFFF3F',
    marginBottom: 20,
  },
  avatar: {
    marginTop: 20,
    marginBottom: 10,
  },
  text: {
    color: 'white',
  },
  cardWrapper: {
    width: '100%',
    marginTop: 16,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#1E1E24',
  },
  card: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    color: 'white',
  },
});

export default Profile;
