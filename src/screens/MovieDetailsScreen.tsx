import React, { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from '@tanstack/react-query';
import { tmdbClient, IMAGE_BASE_URL } from '../api/tmdbClient';
import { useVault } from '../context/VaultContext';
import VideoPlayerModal from '../components/VideoPlayerModal';

export default function MovieDetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { movieId } = route.params as { movieId: number };
  const { isSaved, addToVault, removeFromVault } = useVault();

  const [trailerVisible, setTrailerVisible] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  const { data: movie, isLoading: loadingMovie } = useQuery({
    queryKey: ['movie', movieId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/movie/${movieId}`);
      return res.data;
    },
    enabled: Boolean(movieId),
  });

  const { data: credits = [] } = useQuery({
    queryKey: ['movieCredits', movieId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/movie/${movieId}/credits`);
      return res.data.cast?.slice(0, 10) ?? [];
    },
    enabled: Boolean(movieId),
  });

  // جلب الأفلام المشابهة
  const { data: similar = [] } = useQuery({
    queryKey: ['movieSimilar', movieId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/movie/${movieId}/similar`);
      return res.data.results;
    },
    enabled: Boolean(movieId),
  });

  // جلب التريلر
  useQuery({
    queryKey: ['movieVideos', movieId],
    queryFn: async () => {
      const res = await tmdbClient.get(`/movie/${movieId}/videos`);
      const trailer = res.data.results.find(
        (vid: any) => vid.type === 'Trailer' && vid.site === 'YouTube'
      );
      if (trailer) setTrailerKey(trailer.key);
      return res.data.results;
    },
    enabled: Boolean(movieId),
  });

  if (loadingMovie || !movie) {
    return (
      <View className="flex-1 bg-crown-background items-center justify-center">
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  return (
    <>
      <ScrollView className="flex-1 bg-crown-background" showsVerticalScrollIndicator={false}>
        {/* صورة الغلاف (Backdrop) */}
        <View className="relative">
          <Image
            source={{ uri: `${IMAGE_BASE_URL}${movie.backdrop_path || movie.poster_path}` }}
            className="w-full h-72"
            resizeMode="cover"
          />
          {/* تدرج لوني لأسفل الصورة */}
          <View className="absolute inset-0 bg-black/40" />

          {/* زر الرجوع */}
          <TouchableOpacity
            className="absolute top-12 left-4 bg-black/60 p-2 rounded-full"
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>

          {/* زر إضافة الفيلم إلى الخزنة أو إزالته منها */}
          <TouchableOpacity
            className="absolute top-12 right-4 bg-black/60 p-2 rounded-full"
            onPress={() => {
              if (isSaved) {
                removeFromVault(movieId);
              } else {
                addToVault(movie);
              }
            }}
          >
            <Ionicons
              name={isSaved ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={isSaved ? '#D4AF37' : '#FFF'}
            />
          </TouchableOpacity>
        </View>

        {/* معلومات الفيلم */}
        <View className="px-4 mt-4">
          <Text className="text-crown-text text-3xl font-bold mb-2">{movie.title}</Text>

          <View className="flex-row items-center mb-4">
            <Ionicons name="star" size={16} color="#D4AF37" />
            <Text className="text-crown-gold font-bold ml-1 mr-4">
              {Number(movie.vote_average ?? 0).toFixed(1)}
            </Text>
            <Text className="text-crown-subtext">{movie.release_date?.split('-')[0]}</Text>
            <Text className="text-crown-subtext mx-2">•</Text>
            <Text className="text-crown-subtext">{movie.runtime} min</Text>
          </View>

          {/* زر التريلر */}
          {trailerKey && (
            <TouchableOpacity
              className="flex-row items-center justify-center bg-crown-gold py-3 rounded-xl mb-6"
              onPress={() => setTrailerVisible(true)}
            >
              <Ionicons name="play" size={20} color="#0A0E1A" />
              <Text className="text-crown-background font-bold text-lg ml-2">
                Watch Trailer
              </Text>
            </TouchableOpacity>
          )}

          {/* القصة */}
          <Text className="text-crown-text text-lg font-bold mb-2">Overview</Text>
          <Text className="text-crown-subtext leading-6 mb-6">
            {movie.overview || 'No overview available.'}
          </Text>

          {/* الممثلين */}
          <Text className="text-crown-text text-lg font-bold mb-3">Top Cast</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={credits}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="mr-4 items-center w-20"
                onPress={() => navigation.navigate('PersonDetails', { personId: item.id })}
              >
                <Image
                  source={{
                    uri: item.profile_path
                      ? `${IMAGE_BASE_URL}${item.profile_path}`
                      : 'https://via.placeholder.com/150',
                  }}
                  className="w-16 h-16 rounded-full bg-crown-surface mb-2"
                />
                <Text className="text-crown-text text-xs text-center" numberOfLines={2}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
            className="mb-6"
          />

          {/* أفلام مشابهة */}
          <Text className="text-crown-text text-lg font-bold mb-3">Similar Movies</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={similar}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                className="mr-4 w-28"
                onPress={() => navigation.push('MovieDetails', { movieId: item.id })}
              >
                <Image
                  source={{ uri: `${IMAGE_BASE_URL}${item.poster_path}` }}
                  className="w-28 h-40 rounded-xl bg-crown-surface"
                />
                <Text className="text-crown-text text-xs mt-2" numberOfLines={1}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            )}
            className="mb-10"
          />
        </View>
      </ScrollView>

      {/* مشغل الفيديو (خارج ScrollView) */}
      <VideoPlayerModal
        visible={trailerVisible}
        videoKey={trailerKey}
        onClose={() => setTrailerVisible(false)}
      />
    </>
  );
}