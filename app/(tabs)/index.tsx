import { StyleSheet } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedDateTimePickerButton } from "@/components/ThemedDateInputButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { AlarmDB } from "@/utils/db";
import { getFormattedTime } from "@/utils/utils";
import { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";

type Alarm = AlarmDB;

const MAX_ALARMS_COUNT = 8;

export default function HomeScreen() {
  const db = useSQLiteContext();
  const [version, setVersion] = useState<string | null>(null);
  const [alarms, setAlarms] = useState<AlarmDB[]>([]);

  const reloadAlarms = useCallback(
    async function setup() {
      const resultVersion = await db.getFirstAsync<{
        "sqlite_version()": string;
      }>("SELECT sqlite_version()");
      console.log({ resultVersion });
      setVersion(resultVersion && resultVersion["sqlite_version()"]);
      const resultAlarms = await db.getAllAsync<AlarmDB>(
        "SELECT * FROM alarms"
      );
      console.log({ resultAlarms });
      setAlarms(resultAlarms);
    },
    [setVersion, setAlarms, db]
  );

  useEffect(() => {
    reloadAlarms();
  }, [reloadAlarms]);

  const onChange = async (
    event: DateTimePickerEvent,
    date: Date | undefined,
    id: number
  ) => {
    console.log(date);
    if (event.type !== "set") {
      return
    }
    const parsedDate = getFormattedTime(date!)
    await db.runAsync('UPDATE alarms SET time = ? WHERE id = ?', parsedDate, id);
    await reloadAlarms();
  };
  const handleDelete = async (id: number) => {
    console.log("handleDelete", id);
    await db.runAsync('DELETE FROM alarms WHERE id = $id', { $id: id }); // Binding named parameters from object
    await reloadAlarms()
    const allRows = await db.getAllAsync('SELECT * FROM alarms');
    console.log(allRows);
    console.log("handleDelete done", id);
  };
  const onAddChange = async (event: DateTimePickerEvent, date: Date) => {
    if (event.type !== "set") {
      return
    }
    const parsedDate = getFormattedTime(date)
    await db.runAsync(
      "INSERT INTO alarms (name, time, repeats, type, is_active) VALUES (?, ?, ?, ?, ?)",
      "hello",
      parsedDate,
      "[]",
      "default",
      1
    );
    await reloadAlarms();
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="title">{version} s!</ThemedText>
          <HelloWave />
        </ThemedView>
        <ThemedView style={styles.alarmContainer}>
          {alarms.map((alarm) => (
            <ThemedDateTimePickerButton
              key={alarm.id}
              defaultDate={alarm.time}
              onRightActionPressed={() => handleDelete(alarm.id)}
              onChange={(event, date) => onChange(event, date, alarm.id)}
            />
          ))}
        </ThemedView>
        <ThemedView style={styles.addContainer}>
          {alarms.length < MAX_ALARMS_COUNT && (
            <ThemedDateTimePickerButton
              onChange={(event, date) => onAddChange(event, date!)}
              isForAdding
            />
          )}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  alarmContainer: {
    flex: 4,
    gap: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  addContainer: {
    flex: 1,
    marginTop: 16,
  },
});
