import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface VaultContextType {
  vault: any[];
  addToVault: (movie: any) => void;
  removeFromVault: (movieId: number) => void;
  isInVault: (movieId: number) => boolean;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

export const VaultProvider = ({ children }: { children: React.ReactNode }) => {
  const [vault, setVault] = useState<any[]>([]);

  // تحميل الأفلام المحفوظة عند بدء التطبيق
  useEffect(() => {
    const loadVault = async () => {
      try {
        const storedVault = await AsyncStorage.getItem('@crown_vault');
        if (storedVault) setVault(JSON.parse(storedVault));
      } catch (e) {
        console.error('Failed to load vault', e);
      }
    };
    loadVault();
  }, []);

  // دالة الإضافة
  const addToVault = async (movie: any) => {
    try {
      const newVault = [...vault, movie];
      setVault(newVault);
      await AsyncStorage.setItem('@crown_vault', JSON.stringify(newVault));
    } catch (e) { console.error(e); }
  };

  // دالة الحذف
  const removeFromVault = async (movieId: number) => {
    try {
      const newVault = vault.filter((m) => m.id !== movieId);
      setVault(newVault);
      await AsyncStorage.setItem('@crown_vault', JSON.stringify(newVault));
    } catch (e) { console.error(e); }
  };

  const isInVault = (movieId: number) => vault.some((m) => m.id === movieId);

  return (
    <VaultContext.Provider value={{ vault, addToVault, removeFromVault, isInVault }}>
      {children}
    </VaultContext.Provider>
  );
};

export const useVault = () => {
  const context = useContext(VaultContext);
  if (!context) throw new Error('useVault must be used within VaultProvider');
  return context;
};