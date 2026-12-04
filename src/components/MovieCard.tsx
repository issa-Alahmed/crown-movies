import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { IMAGE_BASE_URL } from '../api/tmdbClient';
import { useNavigation } from '@react-navigation/native';

interface MovieCardProps {
  movie: any;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const navigation = useNavigation<any>();
  const imagePath = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <TouchableOpacity 
      className="mr-4 w-36" 
      activeOpacity={0.7}
      onPress={() => navigation.navigate('MovieDetails', { movieId: movie.id })}
    >
      <View className="relative">
        <Image
          source={{ uri: imagePath }}
          className="w-36 h-52 rounded-xl bg-crown-surface"
          resizeMode="cover"
        />
        <View className="absolute top-2 right-2 bg-black/70 flex-row items-center px-2 py-1 rounded-lg">
          <Ionicons name="star" size={12} color="#D4AF37" />
          <Text className="text-crown-gold text-xs font-bold ml-1">
            {movie.vote_average?.toFixed(1) || 'N/A'}
          </Text>
        </View>
      </View>
      
      <Text className="text-crown-text font-bold text-sm mt-2" numberOfLines={1}>
        {movie.title}
      </Text>
    </TouchableOpacity>
  );
}