import { IconSymbol } from '@/components/ui/IconSymbol';
import { GCP_PATHNAME, GCS_USERS_BUCKET_NAME } from '@/constants/Constant';
import { getAllBackgrounds, getAllOverlays, getAllVariants } from '@/services/products';
import { useAuthStore } from '@/store/authStore';
import { useBackgroundStore } from '@/store/backgroundStore';
import { useMontageStore } from '@/store/montageStore';
import { useOverlayStore } from '@/store/overlayStore';
import { useTemplateStore } from '@/store/templateStore';
import { cmToPx } from '@/utils/utils';
import Feather from '@expo/vector-icons/Feather';
import Octicons from '@expo/vector-icons/Octicons';
import { Tabs, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

export default function TabLayout() {
  const router = useRouter();
  const addTemplates = useTemplateStore((state: any) => state.addTemplates);
  const addBackgrounds = useBackgroundStore((state: any) => state.addBackgrounds);
  const addOverlays = useOverlayStore((state: any) => state.addOverlays);
  const addVariantsProducts = useMontageStore((state) => state.addVariantsProducts);
  const { isAuthenticated } = useAuthStore((state) => state.auth);

  useEffect(() => {
    (async () => {
      const variantsData = await getAllVariants();
      const backgroundsData = await getAllBackgrounds();
      const overlaysData = await getAllOverlays();
      addVariantsProducts(variantsData.data.variants.results, variantsData.data.attributes);
      addTemplates(
        variantsData.data.templates.map((template: any) => ({
          ...template,
          size: {
            w: cmToPx(template.width, template.dpi),
            h: cmToPx(template.height, template.dpi),
          },
        }))
      );
      addBackgrounds(
        backgroundsData.data.backgrounds.map((background: any) => ({
          name: background.title,
          imageUrl: GCP_PATHNAME + GCS_USERS_BUCKET_NAME + '/backgrounds/' + background.image,
          group: background.group,
          parent: background.parent,
        }))
      );
      addOverlays(
        overlaysData.data.overlays.map((o: any) => ({
          imageUrl: GCP_PATHNAME + GCS_USERS_BUCKET_NAME + '/overlays/' + o.image,
          group: o.group,
          parent: o.parent,
          name: o.name,
        }))
      );
    })();
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#FFFFFF3F',
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => <View style={{ backgroundColor: '#15151B', flex: 1 }} />,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: 'Commande',
          tabBarIcon: ({ color }) => <Octicons name="checklist" size={24} color={color} />,
        }}
        listeners={() => ({
          tabPress: (e) => {
            if (!isAuthenticated) {
              e.preventDefault();
              router.push('/(auth)/login');
            }
          },
        })}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
        }}
        listeners={() => ({
          tabPress: (e) => {
            if (!isAuthenticated) {
              e.preventDefault();
              router.push('/(auth)/login');
            }
          },
        })}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    borderTopWidth: 1,
    elevation: 0,
    height: 84,
    paddingTop: 15,
  },
  tabBarLabel: {
    marginBottom: 10,
  },
});
