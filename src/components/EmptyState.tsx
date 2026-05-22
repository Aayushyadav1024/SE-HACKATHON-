import React from 'react';
import { View, Text } from 'react-native';
import { AppButton } from './AppButton';

interface EmptyStateProps {
  title: string;
  description: string;
  illustration?: string;
  actionTitle?: string;
  onActionPress?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  illustration = '📝',
  actionTitle,
  onActionPress
}) => {
  return (
    <View className="flex-1 items-center justify-center p-6 text-center">
      <View className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center mb-4">
        <Text className="text-3xl">{illustration}</Text>
      </View>
      
      <Text className="text-slate-800 dark:text-slate-200 text-lg font-bold mb-1.5 text-center">
        {title}
      </Text>
      <Text className="text-slate-500 dark:text-slate-400 text-sm mb-6 text-center leading-relaxed max-w-[280px]">
        {description}
      </Text>

      {actionTitle && onActionPress ? (
        <AppButton
          title={actionTitle}
          onPress={onActionPress}
          variant="outline"
          size="sm"
        />
      ) : null}
    </View>
  );
};
