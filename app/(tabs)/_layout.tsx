import { Tabs } from 'expo-router';
import { ChefHat, Heart } from 'lucide-react-native';
import { Platform, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 15,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -6,
          },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          height: Platform.OS === 'ios' ? Math.max(90, width * 0.22) : Math.max(80, width * 0.2),
          paddingBottom: Platform.OS === 'ios' ? 25 : 15,
          paddingTop: Math.max(15, width * 0.04),
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
          position: 'absolute',
        },
        tabBarActiveTintColor: '#FF8C00',
        tabBarInactiveTintColor: '#B0B0B0',
        tabBarLabelStyle: {
          fontSize: Math.min(14, width * 0.035),
          fontFamily: 'Almarai-Bold',
          marginTop: Math.max(5, width * 0.01),
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'الوصفات',
          tabBarIcon: ({ size, color }) => (
            <ChefHat size={Math.min(size + 2, width * 0.06)} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'المفضلة',
          tabBarIcon: ({ size, color }) => (
            <Heart size={Math.min(size + 2, width * 0.06)} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}