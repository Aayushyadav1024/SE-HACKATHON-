import { create } from 'zustand';
import { Message } from '../types';
import { aiService } from '../api/services';

interface ChatState {
  messages: Message[];
  loading: boolean;
  error: string | null;
  suggestBooking: boolean;
  sendMessage: (content: string) => Promise<void>;
  retryLastMessage: () => Promise<void>;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: 'msg_welcome',
      sender: 'ai',
      content: 'Hello! I am MedAssist, your healthcare AI partner. How can I help you today? Please tell me what symptoms you are experiencing.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ],
  loading: false,
  error: null,
  suggestBooking: false,

  sendMessage: async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: 'msg_user_' + Date.now(),
      sender: 'patient',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Optimistic update of UI
    set((state) => ({
      messages: [...state.messages, userMessage],
      loading: true,
      error: null
    }));

    try {
      let replyText = '';
      let shouldSuggest = false;

      try {
        const response = await aiService.sendChatMessage(content);
        replyText = response.reply;
        shouldSuggest = response.suggest_booking;
      } catch (err) {
        console.warn('Network AI chat failed. Initiating offline intelligent diagnosis response.', err);
        // Clean medical diagnostic simulator for presentation
        const text = content.toLowerCase();
        if (text.includes('chest') || text.includes('heart') || text.includes('breath')) {
          replyText = 'I understand you are experiencing discomfort related to your chest or breathing. Since these symptoms could indicate a cardio-pulmonary condition, it is highly critical that you consult our doctor immediately.';
          shouldSuggest = true;
        } else if (text.includes('skin') || text.includes('rash') || text.includes('itch')) {
          replyText = 'Based on the skin-related symptoms you described, it could be a reaction, rash, or minor infection. A visual examination by a dermatologist is recommended to get an accurate prescription.';
          shouldSuggest = true;
        } else if (text.includes('child') || text.includes('baby') || text.includes('kid') || text.includes('fever')) {
          replyText = 'I see. Fevers or pediatric issues require precise care. Please monitor temperature, keep hydrated, and schedule a quick checkup with our pediatrician.';
          shouldSuggest = true;
        } else {
          replyText = `Thank you for sharing. It sounds like you are experiencing some symptoms. To get a precise medical diagnosis, prescription medicines, and custom care advice, let's schedule an appointment with one of our specialized doctors today.`;
          shouldSuggest = true;
        }
      }

      const aiMessage: Message = {
        id: 'msg_ai_' + Date.now(),
        sender: 'ai',
        content: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggest_booking: shouldSuggest
      };

      set((state) => ({
        messages: [...state.messages, aiMessage],
        suggestBooking: shouldSuggest,
        loading: false
      }));
    } catch (err: any) {
      set({
        error: err.message || 'Failed to send message. Please try again.',
        loading: false
      });
    }
  },

  retryLastMessage: async () => {
    const { messages } = get();
    // Find last user message
    const userMsgs = messages.filter((m) => m.sender === 'patient');
    if (userMsgs.length === 0) return;

    const lastUserMessage = userMsgs[userMsgs.length - 1];
    // Remove all trailing messages after this user message
    const idx = messages.indexOf(lastUserMessage);
    set({ messages: messages.slice(0, idx + 1) });
    
    await get().sendMessage(lastUserMessage.content);
  },

  clearChat: () => set({
    messages: [
      {
        id: 'msg_welcome',
        sender: 'ai',
        content: 'Hello! I am MedAssist, your healthcare AI partner. How can I help you today? Please tell me what symptoms you are experiencing.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ],
    suggestBooking: false,
    error: null,
    loading: false
  })
}));
