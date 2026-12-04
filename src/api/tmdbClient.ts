import axios from 'axios';

// جلب المفتاح من متغيرات البيئة
const TMDB_TOKEN = process.env.EXPO_PUBLIC_TMDB_TOKEN;

export const tmdbClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${TMDB_TOKEN}`,
  },
});

// رابط ثابت لجلب صور الأفلام
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';