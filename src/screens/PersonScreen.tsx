import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, FlatList, Dimensions } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { tmdbClient, IMAGE_BASE_URL } from '../api/tmdbClient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.3; // عرض بطاقة الفيلم في الأعمال السابقة

export default function PersonScreen({ route }: any) {
  const { personId } = route.params;
  const navigation = useNavigation<any>();

  // جلب تفاصيل الممثل (السيرة الذاتية)
  const { data: person, isLoading: loadingPerson } = useQuery({
    queryKey: ['personDetails', personId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/person/${personId}`);
      return res.data;
    },
  });

  // جلب أعمال الممثل (Filmography)
  const { data: credits, isLoading: loadingCredits } = useQuery({
    queryKey: ['personCredits', personId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/person/${personId}/movie_credits`);
      // ترتيب الأعمال حسب الشعبية والأحدث
      return res.data.cast.sort((a: any, b: any) => b.popularity - a.popularity).slice(0, 20);
    },
  });

  if (loadingPerson) {
    return (
      <View className="flex-1 bg-crown-background items-center justify-center">
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-crown-background" showsVerticalScrollIndicator={false}>
      
      {/* صورة الممثل وخلفية */}
      <View className="relative h-72">
        <Image
          source={{ uri: person.profile_path ? `${IMAGE_BASE_URL}${person.profile_path}` : 'https://via.placeholder.com/500x750?text=No+Image' }}
          className="w-full h-full"
          resizeMode="cover"
        />
        <View className="absolute inset-0 bg-black/50" />
        
        <TouchableOpacity 
          className="absolute top-12 left-4 bg-black/60 p-2 rounded-full"
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* معلومات الممثل */}
      <View className="px-4 mt-4">
        <Text className="text-crown-text text-3xl font-bold mb-1">{person.name}</Text>
        <Text className="text-crown-subtext text-sm mb-4">
          {person.known_for_department} • {person.place_of_birth || 'Unknown'}
        </Text>

        {/* السيرة الذاتية */}
        <Text className="text-crown-text text-lg font-bold mb-2">Biography</Text>
        <Text className="text-crown-subtext leading-6 mb-6">
          {person.biography || 'No biography available for this person.'}
        </Text>

        {/* الأعمال السابقة */}
        <Text className="text-crown-text text-lg font-bold mb-3">Known For</Text>
        {loadingCredits ? (
          <ActivityIndicator color="#D4AF37" className="mt-4" />
        ) : (
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={credits}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity 
                className="mr-4"
                style={{ width: CARD_WIDTH }}
                onPress={() => navigation.push('MovieDetails', { movieId: item.id })}
              >
                <Image
                  source={{ uri: item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image' }}
                  style={{ width: CARD_WIDTH, height: CARD_WIDTH * 1.5 }}
                  className="rounded-xl bg-crown-surface"
                />
                <Text className="text-crown-text text-xs mt-2 font-bold" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="text-crown-subtext text-[10px]" numberOfLines={1}>
                  {item.character || 'Actor'}
                </Text>
              </TouchableOpacity>
            )}
            className="mb-10"
          />
        )}
      </View>
    </ScrollView>
  );
}