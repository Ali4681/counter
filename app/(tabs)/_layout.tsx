import { IconSymbol } from "@/components/ui/IconSymbol";
import { Tabs, useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity } from "react-native";

export default function TabLayout() {
  const router = useRouter();

  const handleLogout = () => {
    // clear auth state if needed
    router.replace("./(auth)"); // navigate to login/auth page
  };

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#26a69a",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      {/* Home screen with tab bar visible */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          // tabBarButton: () => null, 
          // tabBarStyle: { display: "none" }, 
          tabBarIcon: ({ color, size }) => (
            <IconSymbol name="house.fill" color={color} size={size} />
          ),
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={{ marginRight: 15, padding: 5 }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Logout</Text>
            </TouchableOpacity>
          ),
        }}
      />

      {/* Ali screen with tab bar hidden */}
      <Tabs.Screen
        name="ali"
        options={{
          title: "Ali",
          // tabBarButton: () => null, 
          // tabBarStyle: { display: "none" }, 
          headerRight: () => (
            <TouchableOpacity
              onPress={handleLogout}
              style={{ marginRight: 15, padding: 5 }}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Logout</Text>
            </TouchableOpacity>
          ),
        }}
      />
    </Tabs>
  );
}
