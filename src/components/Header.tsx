import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuthStore } from '../store/authStore';

interface HeaderProps {
  title: string;
  onBackPress?: () => void;
  showLogout?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  onBackPress,
  showLogout = false
}) => {
  const logout = useAuthStore(state => state.logout);

  return (
    <View className="w-full bg-white dark:bg-dark-card px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex-row items-center justify-between min-h-[56px]">
      <View className="flex-row items-center flex-1">
        {onBackPress ? (
          <TouchableOpacity 
            className="w-10 h-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 mr-2.5"
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Text className="text-slate-700 dark:text-slate-300 font-bold text-lg">←</Text>
          </TouchableOpacity>
        ) : null}
        
        <Text 
          className="text-slate-900 dark:text-slate-100 font-extrabold text-lg flex-1"
          numberOfLines={1}
        >
          {title}
        </Text>
      </View>

      {showLogout ? (
        <TouchableOpacity 
          className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/20"
          onPress={() => logout()}
          activeOpacity={0.7}
        >
          <Text className="text-rose-600 dark:text-rose-400 font-bold text-xs">
            Log Out
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};
