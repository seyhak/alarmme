// import notifee, { AndroidCategory, AndroidImportance, TimestampTrigger, TriggerType } from '@notifee/react-native';

// export async function scheduleAlarm(timestamp: number) {
//   // timestamp = Date.now() + 10_000  (for test in 10s)

//   const trigger: TimestampTrigger = {
//     type: TriggerType.TIMESTAMP,
//     timestamp,
//     alarmManager: true, // ensures it works like alarm
//   };

//   await notifee.createTriggerNotification(
//     {
//       title: '⏰ Wake Up!',
//       body: 'Solve the math quiz to dismiss',
//       android: {
//         channelId: 'alarm',
//         importance: AndroidImportance.HIGH,
//         sound: 'default',
//         category: AndroidCategory.ALARM,
//         fullScreenAction: {
//           id: 'default',
//         },
//         // Loop sound until handled
//         loopSound: true,
//         pressAction: { id: 'default' },
//       },
//     },
//     trigger,
//   );
// }
