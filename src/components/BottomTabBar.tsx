import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface Tab {
  key: string;
  label: string;
  icon: string;
}

interface BottomTabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabPress: (key: string) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  tabs,
  activeTab,
  onTabPress
}) => {
  return (
    <View className="flex-row bg-white dark:bg-dark-card border-t border-slate-100 dark:border-slate-800 py-2.5 px-4 justify-around shadow-lg">
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            className="items-center justify-center py-1 px-3.5 rounded-2xl flex-1 max-w-[100px]"
            onPress={() => onTabPress(tab.key)}
            activeOpacity={0.7}
          >
            <Text className="text-xl mb-0.5">{tab.icon}</Text>
            <Text 
              className={`text-[10px] font-semibold tracking-wide
                ${isActive ? 'text-primary-600 dark:text-primary-400 font-bold' : 'text-slate-500'}`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
