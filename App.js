import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';

import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalMingguanScreen from './src/screens/JadwalMingguanScreen';
import { colors, fonts } from './src/theme/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Ringkasan: { active: 'grid', inactive: 'grid-outline' },
  Pertemuan: { active: 'calendar', inactive: 'calendar-outline' },
  JadwalMingguan: { active: 'list', inactive: 'list-outline' },
};

function TabIcon({ routeName, focused, color }) {
  const iconSet = TAB_ICONS[routeName];
  const iconName = focused ? iconSet.active : iconSet.inactive;
  return <Ionicons name={iconName} size={22} color={color} />;
}

export default function App() {
  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  // Selagi font Plus Jakarta Sans dimuat, tampilkan loading sederhana
  // supaya tidak ada "flash" teks dengan font default sistem.
  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.neutralLight,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon routeName={route.name} focused={focused} color={color} />
          ),
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{ tabBarLabel: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={PertemuanScreen}
          options={{ tabBarLabel: 'Pertemuan' }}
        />
        <Tab.Screen
          name="JadwalMingguan"
          component={JadwalMingguanScreen}
          options={{ tabBarLabel: 'Mingguan' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  tabBar: {
    height: 62,
    paddingTop: 6,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tabBarLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    marginTop: 2,
  },
});
