export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  note?: string;
  time?: string;
  category: string;
  priority: Priority;
  date: string; // Matches selectedDate logic
  done: boolean;
}

export interface Category {
  id: string;
  label: string;
  color: string;
}