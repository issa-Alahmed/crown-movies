import { useState } from 'react';
import { View, Text, Image, Dimensions, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { tmdbClient, IMAGE_BASE_URL } from '../api/tmdbClient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useVault } from '../context/VaultContext';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming, runOnJS } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;
const CARD_WIDTH = width * 0.85;
const CARD_HEIGHT = height * 0.65;

export default function SwipeScreen() {
  const navigation = useNavigation<any>();
  const { addToVault, isInVault } = useVault();
  const [currentIndex, setCurrentIndex] = useState(0);

  // جلب الأفلام الشائعة
  const { data: movies, isLoading } = useQuery({
    queryKey: ['swipeMovies'],
    queryFn: async () => {
      const res = await tmdbClient.get('/movie/popular');
      return res.data.results;
    },
  });

  // قيم الحركة
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const handleSwipe = (direction: number) => {
    const currentMovie = movies[currentIndex];
    if (direction > 0) {
      // سحب لليمين: إضافة للخزنة
      if (!isInVault(currentMovie.id)) {
        addToVault(currentMovie);
      }
    }
    // الانتقال للفيلم التالي
    setCurrentIndex((prev) => prev + 1);
    translateX.value = 0;
    translateY.value = 0;
  };

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
        const direction = translateX.value > 0 ? 1 : -1;
        translateX.value = withTiming(direction * width * 1.5, { duration: 300 }, () => {
          runOnJS(handleSwipe)(direction);
        });
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = (translateX.value / width) * 15; // زاوية الميلان
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  if (isLoading || !movies) {
    return (
      <View className="flex-1 bg-crown-background items-center justify-center">
        <Text className="text-crown-gold">Loading...</Text>
      </View>
    );
  }

  // إذا انتهت البطاقات
  if (currentIndex >= movies.length) {
    return (
      <View className="flex-1 bg-crown-background items-center justify-center px-6">
        <Ionicons name="crown" size={80} color="#D4AF37" />
        <Text className="text-crown-text text-2xl font-bold mt-6 text-center">You've seen it all!</Text>
        <TouchableOpacity 
          className="mt-8 bg-crown-gold px-8 py-3 rounded-xl"
          onPress={() => setCurrentIndex(0)}
        >
          <Text className="text-crown-background font-bold text-lg">Start Over</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentMovie = movies[currentIndex];
  const nextMovie = movies[currentIndex + 1];

  return (
    <View className="flex-1 bg-crown-background pt-14 items-center">
      <View className="w-full px-4 flex-row items-center justify-between mb-6">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#D4AF37" />
        </TouchableOpacity>
        <Text className="text-crown-gold text-2xl font-bold">Crown Roulette</Text>
        <View style={{ width: 28 }} /> 
      </View>

      <View className="flex-1 w-full items-center justify-center">
        {/* البطاقة التالية (في الخلف) */}
        {nextMovie && (
          <View className="absolute bg-crown-surface rounded-3xl overflow-hidden" style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}>
            <Image source={{ uri: `${IMAGE_BASE_URL}${nextMovie.poster_path}` }} className="w-full h-full opacity-50" />
          </View>
        )}

        {/* البطاقة الحالية (القابلة للسحب) */}
        <GestureDetector gesture={panGesture}>
          <Animated.View 
            className="absolute bg-crown-surface rounded-3xl overflow-hidden shadow-xl"
            style={[{ width: CARD_WIDTH, height: CARD_HEIGHT }, cardStyle]}
          >
            <Image 
              source={{ uri: `${IMAGE_BASE_URL}${currentMovie.poster_path}` }} 
              className="w-full h-full" 
              resizeMode="cover"
            />
            {/* تدرج لوني في الأسفل */}
            <View className="absolute bottom-0 w-full p-6 bg-black/60 pt-20">
              <Text className="text-white text-2xl font-bold mb-1">{currentMovie.title}</Text>
              <View className="flex-row items-center">
                <Ionicons name="star" size={16} color="#D4AF37" />
                <Text className="text-crown-gold font-bold ml-1 mr-4">{currentMovie.vote_average.toFixed(1)}</Text>
                <Text className="text-gray-300">{currentMovie.release_date?.split('-')[0]}</Text>
              </View>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>

      {/* أزرار التحكم السفلية */}
      <View className="flex-row items-center justify-center w-full pb-10 space-x-8">
        <TouchableOpacity 
          className="bg-crown-surface p-5 rounded-full border border-gray-600"
          onPress={() => {
            translateX.value = withTiming(-width * 1.5, { duration: 300 }, () => {
              runOnJS(handleSwipe)(-1);
            });
          }}
        >
          <Ionicons name="close" size={32} color="#ef4444" />
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-crown-gold p-5 rounded-full"
          onPress={() => {
            translateX.value = withTiming(width * 1.5, { duration: 300 }, () => {
              runOnJS(handleSwipe)(1);
            });
          }}
        >
          <Ionicons name="bookmark" size={32} color="#0A0E1A" />
        </TouchableOpacity>
      </View>
    </View>
  );
}