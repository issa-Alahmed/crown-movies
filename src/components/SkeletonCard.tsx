import { useEffect } from 'react';
import { View, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, interpolate } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SkeletonCard() {
  const translateX = useSharedValue(-width);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(width, { duration: 1500 }),
      -1,
      false
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View className="mr-4 w-36">
      {/* هيكل الصورة */}
      <View className="w-36 h-52 rounded-xl bg-crown-surface overflow-hidden mb-2">
        <Animated.View style={[{ flex: 1 }, shimmerStyle]}>
          <LinearGradient
            colors={['transparent', 'rgba(255,255,255,0.05)', 'transparent']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="flex-1 w-full"
          />
        </Animated.View>
      </View>
      
      {/* هيكل اسم الفيلم */}
      <View className="h-4 bg-crown-surface rounded-md w-3/4 mb-2" />
      
      {/* هيكل التقييم */}
      <View className="h-3 bg-crown-surface rounded-md w-1/3" />
    </View>
  );
}