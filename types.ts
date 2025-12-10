export interface TimelineItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  icon: 'briefcase' | 'award' | 'users' | 'zap';
}

export interface Achievement {
  id: number;
  title: string;
  count: string;
  description: string;
  icon: 'trophy' | 'code' | 'star';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}