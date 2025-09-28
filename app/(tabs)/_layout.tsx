import { Tabs } from "expo-router";
import React from "react";
import { Platform } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Provider } from "react-redux";
import { store } from "@/store"; // chỗ bạn đặt file store.ts
import { FontAwesome } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Provider store={store}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
          tabBarBackground: TabBarBackground,
          tabBarStyle: Platform.select({
            ios: {
              // Use a transparent background on iOS to show the blur effect
              position: "absolute",
            },
            default: {},
          }),
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "",
            tabBarIcon: ({ color, focused }) => (
              <FontAwesome
                name="home"
                size={28}
                color={focused ? "black" : "gray"} // active/inactive
              />
            ),
          }}
        />

        <Tabs.Screen
          name="search"
          options={{
            title: "",
            tabBarIcon: ({ color, focused }) => (
              <FontAwesome
                name="search" // icon tìm kiếm
                size={28}
                color={focused ? "black" : "gray"} // active/inactive
              />
            ),
          }}
        />
        <Tabs.Screen
          name="message"
          options={{
            title: "",
            tabBarIcon: ({ color, focused }) => (
              <FontAwesome
                name="archive"
                size={28}
                color={focused ? "black" : "gray"} // active/inactive
              />
            ),
          }}
        />
        <Tabs.Screen
          name="addNote"
          options={{
            title: "",
            tabBarIcon: ({ color, focused }) => (
              <FontAwesome
                name="pencil"
                size={28}
                color={focused ? "black" : "gray"}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="note"
          options={{
            title: "note",
            href: null,
          }}
        />
      </Tabs>
    </Provider>
  );
}
