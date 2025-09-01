
import { useThemeColor } from '@/hooks/useThemeColor';
import DateTimePicker, { AndroidNativeProps, IOSNativeProps, WindowsNativeProps } from '@react-native-community/datetimepicker';

export type DateTimePickerProps = IOSNativeProps | AndroidNativeProps | WindowsNativeProps
export type ThemedDateTimePickerProps = DateTimePickerProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedDateTimePicker({
  lightColor,
  darkColor,
  ...props
}: ThemedDateTimePickerProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
      <DateTimePicker
        mode="date"
        display="default"
        textColor={color}
        {...props}
      />
  );
}

