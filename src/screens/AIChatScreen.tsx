import React, { useState, useRef, useEffect } from 'react';
import { View, Text, SafeAreaView, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useChatStore } from '../store/chatStore';
import { ChatBubble } from '../components/ChatBubble';
import { Header } from '../components/Header';
import { LoadingSpinner } from '../components/LoadingSpinner';

interface AIChatScreenProps {
  onBack: () => void;
  onNavigateToBooking: () => void;
}

export const AIChatScreen: React.FC<AIChatScreenProps> = ({
  onBack,
  onNavigateToBooking
}) => {
  const { t } = useTranslation();
  const messages = useChatStore(state => state.messages);
  const loading = useChatStore(state => state.loading);
  const error = useChatStore(state => state.error);
  const sendMessage = useChatStore(state => state.sendMessage);
  const retryLastMessage = useChatStore(state => state.retryLastMessage);
  const clearChat = useChatStore(state => state.clearChat);

  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  // Auto-scroll on new messages
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input;
    setInput('');
    try {
      await sendMessage(text);
    } catch (e) {
      console.error(e);
    }
  };

  const handleEndChat = () => {
    clearChat();
    onBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-light-bg dark:bg-dark-bg">
      <Header 
        title={t('ai_chat.title')} 
        onBackPress={onBack}
      />
      
      <KeyboardAvoidingView 
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Chat History */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble 
              message={item} 
              onBookSuggestionPress={onNavigateToBooking} 
            />
          )}
          contentContainerStyle={{ paddingVertical: 16, paddingHorizontal: 4 }}
          ListFooterComponent={
            loading ? (
              <View className="flex-row items-center my-3 px-6 gap-2.5">
                {/* AI Typing Indicator */}
                <View className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-950 items-center justify-center border border-primary-200">
                  <Text className="text-xs">🤖</Text>
                </View>
                <View className="bg-slate-100 dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-none">
                  <Text className="text-slate-500 dark:text-slate-400 text-sm font-semibold italic animate-pulse">
                    MedAssist is typing...
                  </Text>
                </View>
              </View>
            ) : error ? (
              <View className="p-4 mx-6 my-2 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 rounded-2xl items-center">
                <Text className="text-rose-600 text-xs font-semibold text-center mb-2">
                  {error}
                </Text>
                <TouchableOpacity onPress={retryLastMessage} className="bg-rose-500 py-1.5 px-4 rounded-xl">
                  <Text className="text-white text-xs font-bold">Retry</Text>
                </TouchableOpacity>
              </View>
            ) : null
          }
        />

        {/* Floating End Chat Button top-right */}
        <TouchableOpacity
          className="absolute right-4 top-4 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200 z-10"
          onPress={handleEndChat}
        >
          <Text className="text-rose-600 font-bold text-xs">
            {t('ai_chat.end_chat')}
          </Text>
        </TouchableOpacity>

        {/* Input Bar */}
        <View className="p-4 bg-white dark:bg-dark-card border-t border-slate-100 dark:border-slate-800 flex-row gap-2.5 items-center">
          <TextInput
            className="flex-1 bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-2xl text-slate-850 dark:text-slate-100 text-base max-h-[100px] min-h-[48px]"
            placeholder={t('ai_chat.placeholder')}
            value={input}
            onChangeText={setInput}
            multiline
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity
            className={`w-12 h-12 rounded-full items-center justify-center shadow-md min-h-[48px]
              ${input.trim() ? 'bg-primary-500 active:bg-primary-600' : 'bg-slate-200'}`}
            onPress={handleSend}
            disabled={!input.trim()}
          >
            <Text className="text-white text-lg font-bold">➔</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
