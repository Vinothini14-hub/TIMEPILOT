export interface Task {
  id: string;
  title: string;
  time: string;
  checked: boolean;
  durationMinutes: number;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string; // HH:MM
  type: 'deep-work' | 'meeting' | 'break';
  details?: string;
  durationMinutes: number;
  locked?: boolean;
  pomodoros?: number;
  attendeesCount?: number;
}

export interface PilotProfile {
  name: string;
  email: string;
  avatarUrl: string;
  isOnboarded: boolean;
}

export interface CopilotDraft {
  subject: string;
  recipient: string;
  content: string;
}

export interface TimeSaver {
  id: string;
  title: string;
  suggested: string;
  savedText: string;
  savedPercent: number; // For progress bar
  iconName: 'notifications_paused' | 'timer' | 'event_note' | 'shield' | 'smart_toy';
}
