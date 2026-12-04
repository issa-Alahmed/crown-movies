import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { tmdbClient, IMAGE_BASE_URL } from '../api/tmdbClient';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const MOODS = [
  { id: 'action', label: 'Action', icon: 'flame', genreId: 28, color: '#ef4444' },
  { id: 'comedy', label: 'Comedy', icon: 'happy', genreId: 35, color: '#eab308' },
  { id: 'romance', label: 'Romance', icon: 'heart', genreId: 10749, color: '#ec4899' },
  { id: 'mind', label: 'Mind-Bending', icon: 'planet', genreId: 878, color: '#8b5cf6' },
];

export default function MoodScreen() {
  const navigation = useNavigation<any>();
  const [selectedMood, setSelectedMood] = useState<any>(null);

  // جلب الأفلام بناءً على المزاج المختار
  const { data: movies, isLoading } = useQuery({
    queryKey: ['moodMovies', selectedMood?.id],
    queryFn: async () => {
      if (!selectedMood) return [];
      // نطلب الأفلام الأعلى تقييماً في هذا التصنيف
      const res = await tmdbClient.get(`/discover/movie?with_genres=${selectedMood.genreId}&sort_by=vote_average.desc&vote_count.gte=500`);
      return res.data.results;
    },
    enabled: !!selectedMood,
  });

  return (
    <View className="flex-1 bg-crown-background pt-14 px-4">
      {/* Header */}
      <View className="flex-row items-center mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()} className="mr-4">
          <Ionicons name="arrow-back" size={28} color="#D4AF37" />
        </TouchableOpacity>
        <Text className="text-crown-gold text-3xl font-bold">Crown's Picks</Text>
      </View>

      {!selectedMood ? (
        <View className="flex-1 justify-center items-center -mt-20">
          <Text className="text-crown-text text-2xl font-bold mb-8 text-center">
            How are you feeling today?
          </Text>
          <View className="flex-row flex-wrap justify-between w-full">
            {MOODS.map((mood) => (
              <TouchableOpacity
                key={mood.id}
                className="w-[48%] bg-crown-surface p-6 rounded-2xl mb-4 items-center justify-center border border-gray-700"
                onPress={() => setSelectedMood(mood)}
              >
                <Ionicons name={mood.icon as any} size={40} color={mood.color} />
                <Text className="text-crown-text font-bold mt-3">{mood.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-crown-text text-lg font-bold">
              Because you feel <Text style={{ color: selectedMood.color }}>{selectedMood.label}</Text>
            </Text>
            <TouchableOpacity onPress={() => setSelectedMood(null)}>
              <Text className="text-crown-gold text-sm">Change Mood</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <ActivityIndicator size="large" color="#D4AF37" className="mt-10" />
          ) : (
            <FlatList
              data={movies}
              keyExtractor={(item) => item.id.toString()}
              numColumns={2}
              showsVerticalScrollIndicator={false}
              columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 16 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={{ width: CARD_WIDTH }}
                  onPress={() => navigation.navigate('MovieDetails', { movieId: item.id })}
                >
                  <Image
                    source={{ uri: item.poster_path ? `${IMAGE_BASE_URL}${item.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image' }}
                    style={{ width: CARD_WIDTH, height: CARD_WIDTH * 1.5 }}
                    className="rounded-xl bg-crown-surface"
                  />
                  <Text className="text-crown-text font-bold text-sm mt-2" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons name="star" size={12} color="#D4AF37" />
                    <Text className="text-crown-subtext text-xs ml-1">{item.vote_average?.toFixed(1)}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
      )}
    </View>
  );
}