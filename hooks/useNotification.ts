import notifee, { TimestampTrigger, TriggerType } from '@notifee/react-native';

async function scheduleAlarm(hour: number, minute: number) {
  const now = new Date();
  const triggerDate = new Date();

  triggerDate.setHours(hour);
  triggerDate.setMinutes(minute);
  triggerDate.setSeconds(0);

  // if time is in the past, set it for tomorrow
  if (triggerDate <= now) {
    triggerDate.setDate(triggerDate.getDate() + 1);
  }

  const trigger: TimestampTrigger = {
    type: TriggerType.TIMESTAMP,
    timestamp: triggerDate.getTime(),
  };

  await notifee.createTriggerNotification(
    {
      title: 'Alarm',
      body: '⏰ Time is up!',
      android: {
        channelId: 'alarm-channel', // you need to create a channel first
        sound: 'default', // can also use custom alarm sound
        smallIcon: 'ic_launcher', 
      },
    },
    trigger
  );
}
