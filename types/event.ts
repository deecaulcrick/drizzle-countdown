export interface Event {
  id: string;
  title: string;
  date: string;
  note?: string;
  createdAt?: string;
  notificationId?: string;
  category?: string;
  illustration?: number;
  isLunar?: boolean;
  isRepeat?: boolean;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}
