import { View, Text, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useNavigation } from '@react-navigation/native';
import { tmdbClient } from '../api/tmdbClient';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { Ionicons } from '@expo/vector-icons';

// دالة مساعدة لجلب البيانات
const fetchMovies = async (endpoint: string) => {
  const response = await tmdbClient.get(endpoint);
  return response.data.results;
};

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  // 1. جلب الأفلام الرائجة
  const { data: trendingMovies, isLoading: loadingTrending } = useQuery({
    queryKey: ['trendingMovies'],
    queryFn: () => fetchMovies('/trending/movie/day'),
  });

  // 2. جلب الأفلام الأعلى تقييماً
  const { data: topRatedMovies, isLoading: loadingTopRated } = useQuery({
    queryKey: ['topRatedMovies'],
    queryFn: () => fetchMovies('/movie/top_rated'),
  });

  // 3. جلب التصنيفات (Genres)
  // أكشن (28), كوميدي (35), رعب (27), رومانسي (10749), خيال علمي (878)
  const { data: actionMovies, isLoading: loadingAction } = useQuery({
    queryKey: ['actionMovies'],
    queryFn: () => fetchMovies('/discover/movie?with_genres=28'),
  });

  const { data: comedyMovies, isLoading: loadingComedy } = useQuery({
    queryKey: ['comedyMovies'],
    queryFn: () => fetchMovies('/discover/movie?with_genres=35'),
  });

  const { data: horrorMovies, isLoading: loadingHorror } = useQuery({
    queryKey: ['horrorMovies'],
    queryFn: () => fetchMovies('/discover/movie?with_genres=27'),
  });

  const { data: romanceMovies, isLoading: loadingRomance } = useQuery({
    queryKey: ['romanceMovies'],
    queryFn: () => fetchMovies('/discover/movie?with_genres=10749'),
  });

  const { data: scifiMovies, isLoading: loadingScifi } = useQuery({
    queryKey: ['scifiMovies'],
    queryFn: () => fetchMovies('/discover/movie?with_genres=878'),
  });

  return (
    <View className="flex-1 bg-crown-background">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 pt-14 pb-4">
        <Text className="text-crown-gold text-3xl font-bold">Crown Movies</Text>
        <TouchableOpacity className="bg-crown-surface p-2 rounded-full">
          <Ionicons name="person-outline" size={24} color="#E5E7EB" />
        </TouchableOpacity>
      </View>

      {/* أزرار الميزات المبتكرة */}
      <View className="px-4 mb-6 flex-row justify-between">
        <TouchableOpacity 
          className="bg-crown-surface flex-1 items-center justify-center p-4 rounded-2xl border border-crown-gold/30 mr-2"
          onPress={() => navigation.navigate('MoodScreen')}
        >
          <Ionicons name="sparkles" size={24} color="#D4AF37" className="mb-2" />
          <Text className="text-crown-text font-bold text-xs">Crown's Picks</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-crown-surface flex-1 items-center justify-center p-4 rounded-2xl border border-crown-gold/30 ml-2"
          onPress={() => navigation.navigate('SwipeScreen')}
        >
          <Ionicons name="swap-horizontal" size={24} color="#D4AF37" className="mb-2" />
          <Text className="text-crown-text font-bold text-xs">Swipe to Match</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 pb-10">
        
        {/* قسم الأفلام الرائجة */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Trending Now</Text>
          {loadingTrending ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={trendingMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الأفلام الأعلى تقييماً */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Top Rated</Text>
          {loadingTopRated ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={topRatedMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الأكشن */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Action</Text>
          {loadingAction ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={actionMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الكوميدي */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Comedy</Text>
          {loadingComedy ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={comedyMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الرعب */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Horror</Text>
          {loadingHorror ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={horrorMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الرومانسي */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Romance</Text>
          {loadingRomance ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={romanceMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

        {/* قسم الخيال العلمي */}
        <View className="mb-8">
          <Text className="text-crown-text text-lg font-bold px-4 mb-3">Sci-Fi</Text>
          {loadingScifi ? (
            <View className="flex-row px-4">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </View>
          ) : (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={scifiMovies}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <MovieCard movie={item} />}
              contentContainerStyle={{ paddingHorizontal: 16 }}
            />
          )}
        </View>

      </ScrollView>
    </View>
  );
}