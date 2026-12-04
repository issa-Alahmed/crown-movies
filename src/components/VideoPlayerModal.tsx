import { Modal, View, TouchableOpacity } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

interface VideoPlayerModalProps {
  visible: boolean;
  videoKey: string | null;
  onClose: () => void;
}

// معرف التطبيق (Application ID) الذي استخدمناه في EAS Build
const APP_ID = 'com.crowncastle.crownmovies';

export default function VideoPlayerModal({ visible, videoKey, onClose }: VideoPlayerModalProps) {
  if (!videoKey) return null;

  // رابط الفيديو مع تمرير الـ origin كمعامل
  const videoUrl = `https://www.youtube-nocookie.com/embed/${videoKey}?autoplay=1&origin=https://${APP_ID}`;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 bg-black/90 justify-center">
        <TouchableOpacity className="absolute top-12 right-4 z-10 bg-black/50 p-2 rounded-full" onPress={onClose}>
          <Ionicons name="close" size={30} color="#FFF" />
        </TouchableOpacity>
        
        <View className="w-full aspect-video bg-black">
          <WebView
            source={{
              uri: videoUrl,
              headers: {
                Referer: `https://${APP_ID}`,
              },
            }}
            allowsFullscreenVideo
            javaScriptEnabled
            domStorageEnabled
            startInLoadingState
            // تفعيل الوضع الشفاف للخلفية
            style={{ backgroundColor: 'black' }}
          />
        </View>
      </View>
    </Modal>
  );
}