import { Pressable, StyleSheet } from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";
import { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useRef, useState } from "react";
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import {
  DateTimePickerProps,
  ThemedDateTimePicker,
} from "./ThemedDateTimeInput";
import { ThemedText } from "./ThemedText";

export type ThemedDateTimePickerButtonProps = Partial<DateTimePickerProps> & {
  defaultDate?: string;
  isForAdding?: boolean;
  onRightActionPressed?: () => void;
};

const getText = (date: Date | null, isForAdding: boolean) => {
  if (!date) {
    if (isForAdding) {
      return "➕";
    } else {
      return "-";
    }
  }
  return `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes()
  ).padStart(2, "0")}`;
};

function getDateFromTimeString(timeStr: string): Date {
  const [hours, minutes] = timeStr.split(":").map(Number);
  const date = new Date(); // today
  date.setHours(hours);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);
  return date;
}

type ComponentProps = {} & ThemedDateTimePickerButtonProps;

function RightAction(prog: SharedValue<number>, drag: SharedValue<number>) {
  const buttonSwipedRightBackground = useThemeColor(
    {},
    "buttonSwipedRightBackground"
  );
  const styleAnimation = useAnimatedStyle(() => {
    // console.log("showRightProgress:", prog.value);
    // console.log("appliedTranslation:", drag.value);

    return {
      transform: [{ translateX: drag.value + 50 }],
    };
  });

  return (
    <Reanimated.View
      style={{ ...styleAnimation, ...styles.rightActionContainer }}
    >
      <ThemedText
        style={{
          ...styles.rightAction,
          backgroundColor: buttonSwipedRightBackground,
        }}
      >
        🗑️
      </ThemedText>
    </Reanimated.View>
  );
}

const Component = ({ isForAdding, defaultDate, ...props }: ComponentProps) => {
  const buttonBackground = useThemeColor({}, "buttonBackground");
  const buttonBackgroundPressed = useThemeColor({}, "buttonBackgroundPressed");

  const initialDate = defaultDate ? getDateFromTimeString(defaultDate) : null;
  const [date, setDate] = useState(initialDate || null);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const onChange = (event: DateTimePickerEvent, date: Date | undefined) => {
    console.log({ event, date });
    setDatePickerVisibility(false);
    if (!isForAdding) {
      setDate(date!);
    }
    props.onChange?.(event, date);
  };

  return (
    <Pressable
      onPress={() => setDatePickerVisibility(true)}
      style={({ pressed }) => [
        {
          ...styles.timePickerContainer,
          backgroundColor: pressed ? buttonBackgroundPressed : buttonBackground,
        },
      ]}
    >
      <ThemedText style={styles.timePickerText} type="subtitle">
        {getText(date, !!isForAdding)}
      </ThemedText>
      {isDatePickerVisible && (
        <ThemedDateTimePicker
          is24Hour
          {...props}
          mode={(props?.mode || "time") as any}
          value={date || new Date()}
          onChange={onChange}
        />
      )}
    </Pressable>
  );
};

export function ThemedDateTimePickerButton({
  defaultDate,
  isForAdding,
  ...props
}: ThemedDateTimePickerButtonProps) {
  const swipeableRef = useRef(null);
  return isForAdding ? (
    <Component {...props} isForAdding={isForAdding} defaultDate={defaultDate} />
  ) : (
    <ReanimatedSwipeable
      ref={swipeableRef}
      friction={2}
      enableTrackpadTwoFingerGesture
      rightThreshold={60}
      onSwipeableOpen={(direction) => {
        if (direction === "left") {
          props.onRightActionPressed?.();
          swipeableRef.current?.close();
        }
      }}
      renderRightActions={RightAction}
    >
      <Component
        {...props}
        isForAdding={isForAdding}
        defaultDate={defaultDate}
      />
    </ReanimatedSwipeable>
  );
}
const styles = StyleSheet.create({
  timePickerContainer: {
    borderRadius: 8,
    flexDirection: "column",
    padding: 12,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  timePickerText: {
    flex: 1,
  },
  rightActionContainer: {
    width: 150,
    height: 50,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "pink",
  },
  rightAction: {
    width: 50,
    height: 50,
    fontSize: 24,
    borderRadius: 8,
    // alignItems: "center",
    // justifyContent: "center",
  },
  separator: {
    width: "100%",
    borderTopWidth: 1,
  },
  swipeable: {
    height: 50,
    backgroundColor: "papayawhip",
    alignItems: "center",
  },
});
