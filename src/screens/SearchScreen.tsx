import { useState, useEffect, useCallback } from 'react';
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { tmdbClient, IMAGE_BASE_URL } from '../api/tmdbClient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import debounce from 'lodash.debounce';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // لعرض بطاقتين في الصف

export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // إعداد Debounce لتأخير البحث نصف ثانية بعد توقف الكتابة
  const debouncedSearch = useCallback(
    debounce((query: string) => setDebouncedQuery(query), 500),
    []
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
    return () => debouncedSearch.cancel();
  }, [searchQuery, debouncedSearch]);

  // جلب نتائج البحث
  const { data: searchResults, isLoading } = useQuery({
    queryKey: ['searchMovies', debouncedQuery],
    queryFn: async () => {
      if (debouncedQuery.length < 3) return [];
      const res = await tmdbClient.get(`/search/movie?query=${debouncedQuery}&include_adult=false`);
      return res.data.results;
    },
    enabled: debouncedQuery.length >= 3, // لا تبحث إلا إذا كان النص 3 أحرف على الأقل
  });

  return (
    <View className="flex-1 bg-crown-background pt-14 px-4">
      {/* شريط البحث */}
      <View className="flex-row items-center bg-crown-surface rounded-xl px-4 py-3 mb-6">
        <Ionicons name="search" size={20} color="#9CA3AF" />
        <TextInput
          className="flex-1 text-crown-text text-base ml-2"
          placeholder="Search movies..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      {/* حالة التحميل */}
      {isLoading && (
        <ActivityIndicator size="large" color="#D4AF37" className="mt-10" />
      )}

      {/* حالة عدم وجود نتائج */}
      {!isLoading && debouncedQuery.length >= 3 && searchResults?.length === 0 && (
        <View className="items-center mt-10">
          <Text className="text-crown-subtext text-lg">No movies found.</Text>
        </View>
      )}

      {/* شبكة نتائج البحث */}
      <FlatList
        data={searchResults}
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
              <Text className="text-crown-subtext text-xs ml-1">
                {item.vote_average?.toFixed(1) || 'N/A'}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => (
          debouncedQuery.length < 3 ? (
            <View className="items-center mt-10">
              <Ionicons name="film-outline" size={60} color="#1F2937" />
              <Text className="text-crown-subtext text-lg mt-4">Search for your favorite movies</Text>
            </View>
          ) : null
        )}
      />
    </View>
  );
}