import { Slot } from 'expo-router';
import React from 'react';

import { ThemedText } from '@/components/ThemedText';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabLayout() {

  return (
    <SafeAreaView style={styles.container}>
      <ThemedText style={styles.titleContainer} type="title">Alarme</ThemedText>
      <Slot/>
    </SafeAreaView>
    // <Tabs
    //   screenOptions={{
    //     tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
    //     headerShown: false,
    //     tabBarButton: HapticTab,
    //     tabBarBackground: TabBarBackground,
    //     tabBarStyle: Platform.select({
    //       ios: {
    //         // Use a transparent background on iOS to show the blur effect
    //         position: 'absolute',
    //       },
    //       default: {},
    //     }),
    //   }}>
      /* <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      /> */
    // </Tabs>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    paddingTop: 16,
    paddingLeft: 32
  },
  container: {
    flex: 1,
  }
});