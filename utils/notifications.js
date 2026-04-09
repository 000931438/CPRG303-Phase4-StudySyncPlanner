import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configure how notifications behave when received
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// Request permissions (iOS + Android)
export async function requestPermissions() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Create Android notification channel
export async function setupNotificationChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Default',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
}

// Schedule a reminder for a task
export async function scheduleNotification(task) {
  // Ensure permissions
  const granted = await requestPermissions();
  if (!granted) {
    console.log("Notification permission not granted");
    return;
  }

  await setupNotificationChannel();

  // Convert task.due (YYYY-MM-DD) into a JS Date
  const dueDate = new Date(task.due + "T09:00:00"); // 9 AM reminder

  // If invalid date, skip
  if (isNaN(dueDate.getTime())) {
    console.log("Invalid date format for task:", task);
    return;
  }

  // If due date is in the past, skip
  if (dueDate < new Date()) {
    console.log("Due date already passed, skipping notification");
    return;
  }

  // Schedule notification
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Task Reminder",
      body: `${task.title} is due today.`,
    },
    trigger: dueDate,
  });

  console.log("Notification scheduled for:", dueDate);
}
