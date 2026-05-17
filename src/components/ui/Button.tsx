import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

type Variant = 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  haptic?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  haptic = true,
}: ButtonProps) {
  const { colors: c } = useTheme();

  const handlePress = () => {
    if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const containerStyle = getContainerStyle(variant, size, c, disabled || loading);
  const labelStyle = getLabelStyle(variant, size, c);

  return (
    <TouchableOpacity
      style={[containerStyle, style]}
      onPress={handlePress}
      activeOpacity={0.75}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? c.primaryForeground : c.text}
        />
      ) : (
        <Text style={[labelStyle, textStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

function getContainerStyle(
  variant: Variant,
  size: Size,
  c: ReturnType<typeof useTheme>['colors'],
  disabled: boolean,
): ViewStyle {
  const base: ViewStyle = {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.5 : 1,
    ...sizeMap[size],
  };

  switch (variant) {
    case 'primary':
      return { ...base, backgroundColor: c.primary };
    case 'secondary':
      return { ...base, backgroundColor: c.surfaceElevated };
    case 'destructive':
      return { ...base, backgroundColor: c.destructive };
    case 'ghost':
      return { ...base, backgroundColor: 'transparent' };
    case 'outline':
      return {
        ...base,
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: c.border,
      };
    default:
      return { ...base, backgroundColor: c.primary };
  }
}

function getLabelStyle(
  variant: Variant,
  size: Size,
  c: ReturnType<typeof useTheme>['colors'],
): TextStyle {
  const base: TextStyle = {
    fontWeight: '600',
    ...textSizeMap[size],
  };

  switch (variant) {
    case 'primary':
      return { ...base, color: c.primaryForeground };
    case 'secondary':
      return { ...base, color: c.text };
    case 'destructive':
      return { ...base, color: c.destructiveForeground };
    case 'ghost':
    case 'outline':
      return { ...base, color: c.text };
    default:
      return { ...base, color: c.primaryForeground };
  }
}

const sizeMap: Record<Size, ViewStyle> = {
  sm: { height: 36, paddingHorizontal: 14 },
  md: { height: 44, paddingHorizontal: 20 },
  lg: { height: 52, paddingHorizontal: 24 },
};

const textSizeMap: Record<Size, TextStyle> = {
  sm: { fontSize: 13 },
  md: { fontSize: 15 },
  lg: { fontSize: 17 },
};
