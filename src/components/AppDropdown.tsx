import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, SafeAreaView } from 'react-native';

interface Option {
  label: string;
  value: string;
}

interface AppDropdownProps {
  label: string;
  options: Option[];
  selectedValue: string;
  onValueChange: (value: string) => void;
  error?: string;
  placeholder?: string;
}

export const AppDropdown: React.FC<AppDropdownProps> = ({
  label,
  options,
  selectedValue,
  onValueChange,
  error,
  placeholder = 'Select an option'
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const selectedOption = options.find(opt => opt.value === selectedValue);

  return (
    <View className="mb-4 w-full">
      <Text className="text-slate-700 dark:text-slate-300 font-medium mb-1.5 text-sm">
        {label}
      </Text>

      <TouchableOpacity
        className={`w-full min-h-[48px] px-4 rounded-xl border bg-white dark:bg-dark-card flex-row items-center justify-between
          ${error ? 'border-rose-500' : 'border-slate-300 dark:border-slate-700'}`}
        onPress={() => setModalVisible(true)}
      >
        <Text className={`text-base ${selectedOption ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </Text>
        <Text className="text-primary-500 text-lg font-bold">▼</Text>
      </TouchableOpacity>

      {error ? (
        <Text className="text-rose-500 text-xs mt-1 font-medium pl-1">
          {error}
        </Text>
      ) : null}

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-end bg-black/40">
          <View className="bg-white dark:bg-dark-bg rounded-t-3xl max-h-[70%]">
            <SafeAreaView>
              <View className="p-4 border-b border-slate-100 dark:border-slate-800 flex-row justify-between items-center">
                <Text className="text-lg font-bold text-slate-800 dark:text-slate-100">
                  {label}
                </Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text className="text-primary-500 font-bold text-base">Done</Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={options}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className={`p-4 border-b border-slate-50 dark:border-slate-800 flex-row justify-between items-center
                      ${item.value === selectedValue ? 'bg-primary-50 dark:bg-slate-800' : ''}`}
                    onPress={() => {
                      onValueChange(item.value);
                      setModalVisible(false);
                    }}
                  >
                    <Text className={`text-base font-medium ${item.value === selectedValue ? 'text-primary-600 dark:text-primary-500' : 'text-slate-700 dark:text-slate-300'}`}>
                      {item.label}
                    </Text>
                    {item.value === selectedValue ? (
                      <Text className="text-primary-500 font-bold">✓</Text>
                    ) : null}
                  </TouchableOpacity>
                )}
              />
            </SafeAreaView>
          </View>
        </View>
      </Modal>
    </View>
  );
};
