import * as Notifications from "expo-notifications";

const REMINDER_TITLE = "Time to read 📚";
const REMINDER_BODY = "Keep up with your reading goal!";

export const requestNotificationPermission = async (): Promise<boolean> => {
  const currentPermission = await Notifications.getPermissionsAsync();
  if (currentPermission.granted) {
    return true;
  }
  const requestedPermission = await Notifications.requestPermissionsAsync();
  return requestedPermission.granted;
};

export const cancelReminder = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync();
};

export const scheduleDailyReminder = async (time: string) => {
  await cancelReminder();
  const timeParts = time.split(":").map(Number);
  const hour = timeParts[0];
  const minute = timeParts[1];
  await Notifications.scheduleNotificationAsync({
    content: { title: REMINDER_TITLE, body: REMINDER_BODY },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
};
