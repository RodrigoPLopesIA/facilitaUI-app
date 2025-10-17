import { Platform } from 'react-native';

export async function requestNotificationPermissions(): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }

  return false;
}

export async function scheduleTaskNotification(
  taskId: string,
  title: string,
  dueDate: Date
): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }

  return;
}

export async function cancelTaskNotification(taskId: string): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }

  return;
}

export async function cancelAllNotifications(): Promise<void> {
  if (Platform.OS === 'web') {
    return;
  }

  return;
}
