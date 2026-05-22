import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingSpinnerProps {
  message?: string;
  overlay?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Loading...',
  overlay = false
}) => {
  const containerStyle = overlay 
    ? "absolute inset-0 bg-white/80 dark:bg-black/60 z-50 flex-1 justify-center items-center"
    : "flex-1 justify-center items-center p-6";

  return (
    <View className={containerStyle}>
      <View className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 items-center justify-center">
        <ActivityIndicator size="large" color="#14b8a6" />
        {message ? (
          <Text className="text-slate-600 dark:text-slate-400 text-sm font-medium mt-3.5 text-center">
            {message}
          </Text>
        ) : null}
      </View>
    </View>
  );
};
