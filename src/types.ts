export type Priority = 'High' | 'Medium' | 'Low';

export type Category = 'Work' | 'Personal' | 'Shopping' | 'Health' | 'Other';

export interface Task {
  id: string;
  name: string;
  priority: Priority;
  category: Category;
  completed: boolean;
  createdAt: number;
  dueDate?: string;
  dueTime?: string;
  alarmDismissed?: boolean;
  notes?: string;
  subtasks?: { id: string; name: string; completed: boolean }[];
  estimatedMinutes?: number;
}

export type FilterType = 'All' | Priority | 'Completed' | Category;
