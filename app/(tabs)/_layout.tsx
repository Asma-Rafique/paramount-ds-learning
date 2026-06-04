import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#5171b1",
        tabBarInactiveTintColor: "#989e9d",
        tabBarStyle: { backgroundColor: "#ffffff" },
      }}
    >
      <Tabs.Screen
        name="design-system"
        options={{
          title: "Design System",
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
