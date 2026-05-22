import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle
}) => {
  const getButtonStyles = () => {
    let base = 'rounded-xl flex-row items-center justify-center border ';
    
    // Minimum 48px touch target for accessibility
    if (size === 'sm') base += 'py-2 px-4 min-h-[40px]';
    else if (size === 'md') base += 'py-3.5 px-6 min-h-[48px]';
    else base += 'py-4 px-8 min-h-[56px]';

    if (disabled || loading) {
      return base + ' bg-slate-200 border-slate-200 dark:bg-slate-800 dark:border-slate-800';
    }

    switch (variant) {
      case 'secondary':
        return base + ' bg-secondary-100 border-secondary-100 active:bg-secondary-200';
      case 'outline':
        return base + ' bg-transparent border-primary-500 active:bg-primary-50 dark:active:bg-slate-800';
      case 'danger':
        return base + ' bg-rose-500 border-rose-500 active:bg-rose-600';
      case 'primary':
      default:
        return base + ' bg-primary-500 border-primary-500 active:bg-primary-600';
    }
  };

  const getTextStyle = () => {
    let base = 'font-semibold text-center ';
    if (size === 'sm') base += 'text-sm';
    else if (size === 'md') base += 'text-base';
    else base += 'text-lg';

    if (disabled || loading) {
      return base + ' text-slate-400 dark:text-slate-600';
    }

    switch (variant) {
      case 'outline':
        return base + ' text-primary-600 dark:text-primary-500';
      case 'secondary':
        return base + ' text-secondary-600';
      case 'primary':
      case 'danger':
      default:
        return base + ' text-white';
    }
  };

  return (
    <TouchableOpacity
      className={getButtonStyles()}
      onPress={onPress}
      disabled={disabled || loading}
      style={style}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? '#14b8a6' : '#ffffff'} className="mr-2" />
      ) : null}
      <Text className={getTextStyle()} style={textStyle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
