// types/chatbot.ts
export interface ChatMessage {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  quickReplies?: QuickReply[];
  isTyping?: boolean;
}

export interface QuickReply {
  id: string;
  text: string;
  action: string;
  data?: any;
}

export interface ChatSession {
  id: string;
  userId?: string;
  userType: "prospective-student" | "current-student" | "parent" | "visitor";
  language: "en" | "fr";
  messages: ChatMessage[];
  context: ChatContext;
  isActive: boolean;
  startTime: Date;
}

export interface ChatContext {
  userName?: string;
  userEmail?: string;
  inquiryType?: string;
  currentTopic?: string;
  collectedInfo: Record<string, any>;
}

export type ChatbotState = "closed" | "minimized" | "open";
