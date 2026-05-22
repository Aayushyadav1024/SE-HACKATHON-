import React, { forwardRef, useState } from 'react';
import { View, Text, TextInput, TextInputProps, TouchableOpacity } from 'react-native';

interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  secureTextEntry?: boolean;
}

export const AppInput = forwardRef<TextInput, AppInputProps>(({
  label,
  error,
  secureTextEntry = false,
  style,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View className="mb-4 w-full">
      <Text className="text-slate-700 dark:text-slate-300 font-medium mb-1.5 text-sm">
        {label}
      </Text>
      
      <View className="relative w-full">
        <TextInput
          ref={ref}
          className={`w-full min-h-[48px] px-4 rounded-xl border bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 text-base
            ${isFocused ? 'border-primary-500 ring-2 ring-primary-100' : 'border-slate-300 dark:border-slate-700'}
            ${error ? 'border-rose-500' : ''}`}
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor="#94a3b8"
          {...props}
        />
        
        {secureTextEntry ? (
          <TouchableOpacity
            className="absolute right-4 top-3"
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text className="text-primary-500 text-sm font-semibold">
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {error ? (
        <Text className="text-rose-500 text-xs mt-1 font-medium pl-1">
          {error}
        </Text>
      ) : null}
    </View>
  );
});

AppInput.displayName = 'AppInput';
