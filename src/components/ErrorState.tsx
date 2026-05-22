import React from 'react';
import { View, Text } from 'react-native';
import { AppButton } from './AppButton';

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message,
  onRetry
}) => {
  return (
    <View className="flex-1 items-center justify-center p-6 bg-white dark:bg-dark-bg">
      <View className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/20 items-center justify-center mb-4 border border-rose-100 dark:border-rose-900/30">
        <Text className="text-3xl text-rose-500">⚠️</Text>
      </View>

      <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-1.5 text-center">
        {title}
      </Text>
      <Text className="text-slate-500 dark:text-slate-400 text-sm mb-6 text-center leading-relaxed max-w-[280px]">
        {message}
      </Text>

      {onRetry ? (
        <AppButton
          title="Try Again"
          onPress={onRetry}
          variant="outline"
          size="sm"
        />
      ) : null}
    </View>
  );
};
