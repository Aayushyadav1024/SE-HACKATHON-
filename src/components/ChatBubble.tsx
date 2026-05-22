import React from 'react';
import { View, Text } from 'react-native';
import { Message } from '../types';
import { AppButton } from './AppButton';

interface ChatBubbleProps {
  message: Message;
  onBookSuggestionPress?: () => void;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  onBookSuggestionPress
}) => {
  const isAi = message.sender === 'ai';

  return (
    <View className={`w-full flex-row my-2 px-3 ${isAi ? 'justify-start' : 'justify-end'}`}>
      {isAi ? (
        <View className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-950 items-center justify-center mr-2 border border-primary-200 dark:border-primary-800">
          <Text className="text-primary-600 dark:text-primary-400 font-bold text-xs">🤖</Text>
        </View>
      ) : null}

      <View className="max-w-[78%]">
        <View 
          className={`p-3.5 rounded-2xl ${isAi 
            ? 'bg-slate-100 dark:bg-slate-800 rounded-tl-none' 
            : 'bg-primary-500 rounded-tr-none'}`}
        >
          <Text className={`text-base leading-relaxed ${isAi ? 'text-slate-800 dark:text-slate-100' : 'text-white'}`}>
            {message.content}
          </Text>
          <Text className={`text-[10px] mt-1.5 text-right ${isAi ? 'text-slate-400' : 'text-primary-100'}`}>
            {message.timestamp}
          </Text>
        </View>

        {isAi && message.suggest_booking && onBookSuggestionPress ? (
          <View className="bg-secondary-50 dark:bg-sky-950/20 border border-secondary-200 dark:border-sky-900/30 p-4 mt-3 rounded-2xl shadow-sm">
            <Text className="text-secondary-800 dark:text-secondary-300 text-sm font-semibold mb-3">
              🏥 Suggestion: Fast-track Specialist Booking
            </Text>
            <AppButton
              title="Book Appointment Now"
              onPress={onBookSuggestionPress}
              variant="secondary"
              size="sm"
            />
          </View>
        ) : null}
      </View>
    </View>
  );
};
