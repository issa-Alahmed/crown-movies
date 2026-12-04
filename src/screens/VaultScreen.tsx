import { View, Text, FlatList, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useVault } from '../context/VaultContext';
import { IMAGE_BASE_URL } from '../api/tmdbClient';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

export default function VaultScreen() {
  const navigation = useNavigation<any>();
  // استدعاء دالة الحذف من الـ Context
  const { vault, removeFromVault } = useVault(); 

  return (
    <View className="flex-1 bg-crown-background pt-14 px-4">
      <Text className="text-crown-gold text-3xl font-bold mb-6">Crown Vault</Text>

      {vault.length === 0 ? (
        <View className="flex-1 items-center justify-center -mt-20">
          <Ionicons name="bookmark-outline" size={80} color="#1F2937" />
          <Text className="text-crown-subtext text-lg mt-4">Your vault is empty</Text>
          <Text className="text-crown-subtext text-sm mt-2 text-center px-8">
            Save movies you want to watch later by clicking the bookmark icon on movie details.
          </Text>
        </View>
      ) : (
        <FlatList
          data={vault}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{ width: CARD_WIDTH }}
              onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
            >
              <View className="relative">
                <Image
                  source={{ uri: `${IMAGE_BASE_URL}${item.poster_path}` }}
                  style={{ width: CARD_WIDTH, height: CARD_WIDTH * 1.5 }}
                  className="rounded-xl bg-crown-surface"
                />
                
                {/* زر الحذف الجديد */}
                <TouchableOpacity 
                  className="absolute top-2 right-2 bg-black/70 p-1.5 rounded-full"
                  onPress={() => removeFromVault(item.id)}
                >
                  <Ionicons name="trash-outline" size={18} color="#ef4444" />
                </TouchableOpacity>
              </View>

              <Text className="text-crown-text font-bold text-sm mt-2" numberOfLines={1}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}