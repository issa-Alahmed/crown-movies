import { View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  return (
    <ScrollView className="flex-1 bg-crown-background pt-14 px-4">
      <Text className="text-crown-gold text-3xl font-bold mb-8">Settings</Text>

      {/* قسم المعلومات */}
      <Text className="text-crown-subtext text-sm font-bold mb-3 ml-2 uppercase">App Info</Text>
      <View className="bg-crown-surface rounded-xl mb-6 overflow-hidden">
        <View className="flex-row items-center justify-between p-4 border-b border-gray-700">
          <Text className="text-crown-text text-base">Version</Text>
          <Text className="text-crown-subtext">1.0.0</Text>
        </View>
        <View className="flex-row items-center justify-between p-4">
          <Text className="text-crown-text text-base">Developer</Text>
          <Text className="text-crown-subtext">Crown Castle</Text>
        </View>
      </View>

      {/* روابط هامة */}
      <Text className="text-crown-subtext text-sm font-bold mb-3 ml-2 uppercase">Support</Text>
      <View className="bg-crown-surface rounded-xl mb-6 overflow-hidden">
        <TouchableOpacity 
          className="flex-row items-center justify-between p-4 border-b border-gray-700"
          onPress={() => Linking.openURL('https://www.themoviedb.org/')}
        >
          <View className="flex-row items-center">
            <Ionicons name="film-outline" size={20} color="#D4AF37" className="mr-3" />
            <Text className="text-crown-text text-base">Powered by TMDB</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>
        
        <TouchableOpacity className="flex-row items-center justify-between p-4">
          <View className="flex-row items-center">
            <Ionicons name="shield-checkmark-outline" size={20} color="#D4AF37" className="mr-3" />
            <Text className="text-crown-text text-base">Privacy Policy</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <Text className="text-crown-subtext text-center text-xs mt-10">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </Text>
    </ScrollView>
  );
}