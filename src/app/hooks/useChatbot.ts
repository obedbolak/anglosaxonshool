// hooks/useChatbot.ts
import { useState, useCallback } from "react";
import { ChatSession, ChatMessage, QuickReply } from "../types/chatbot";
import {
  WELCOME_MESSAGES,
  USER_TYPE_OPTIONS,
  MAIN_MENU_OPTIONS,
  CHATBOT_RESPONSES,
  COMMON_QUESTIONS,
} from "../constants/chatbotData";

export function useChatbot() {
  const generateId = () => Math.random().toString(36).substr(2, 9);

  const createMessage = (
    type: "user" | "bot",
    content: string,
    quickReplies?: QuickReply[]
  ): ChatMessage => ({
    id: generateId(),
    type,
    content,
    timestamp: new Date(),
    quickReplies,
  });

  const initializeSession = useCallback((): ChatSession => {
    const session: ChatSession = {
      id: generateId(),
      userType: "visitor",
      language: "en",
      messages: [],
      context: {
        collectedInfo: {},
      },
      isActive: true,
      startTime: new Date(),
    };

    // Add welcome messages
    const welcomeMessage = createMessage("bot", WELCOME_MESSAGES.en.greeting);

    const userTypeMessage = createMessage(
      "bot",
      WELCOME_MESSAGES.en.askUserType,
      USER_TYPE_OPTIONS
    );

    session.messages = [welcomeMessage, userTypeMessage];
    return session;
  }, []);

  const processUserMessage = (
    session: ChatSession,
    message: string
  ): string => {
    const lowerMessage = message.toLowerCase();

    // Check for common keywords
    for (const question of COMMON_QUESTIONS) {
      for (const keyword of question.keywords) {
        if (lowerMessage.includes(keyword)) {
          return question.response;
        }
      }
    }

    // Default response
    return "default";
  };

  const handleAction = (
    session: ChatSession,
    action: string,
    data?: any
  ): ChatMessage[] => {
    const responses: ChatMessage[] = [];

    switch (action) {
      case "set_user_type":
        session.userType = data.type;
        session.context.collectedInfo.userType = data.type;

        responses.push(
          createMessage(
            "bot",
            `Great! I'll help you as a ${data.type.replace(
              "-",
              " "
            )}. Here's what I can help you with:`,
            MAIN_MENU_OPTIONS[data.type] || MAIN_MENU_OPTIONS.visitor
          )
        );
        break;

      case "show_main_menu":
        responses.push(
          createMessage(
            "bot",
            "Here are the main topics I can help you with:",
            MAIN_MENU_OPTIONS[session.userType] || MAIN_MENU_OPTIONS.visitor
          )
        );
        break;

      case "show_admissions_info":
        const admissionsInfo = CHATBOT_RESPONSES.en.admissions;
        responses.push(
          createMessage(
            "bot",
            `${admissionsInfo.title}\n\n${admissionsInfo.content}`,
            admissionsInfo.quickReplies
          )
        );
        break;

      case "show_fees_info":
        const feesInfo = CHATBOT_RESPONSES.en.fees;
        responses.push(
          createMessage(
            "bot",
            `${feesInfo.title}\n\n${feesInfo.content}`,
            feesInfo.quickReplies
          )
        );
        break;

      case "show_academics_info":
        const academicsInfo = CHATBOT_RESPONSES.en.academics;
        responses.push(
          createMessage(
            "bot",
            `${academicsInfo.title}\n\n${academicsInfo.content}`,
            academicsInfo.quickReplies
          )
        );
        break;

      case "show_boarding_info":
        const boardingInfo = CHATBOT_RESPONSES.en.boarding;
        responses.push(
          createMessage(
            "bot",
            `${boardingInfo.title}\n\n${boardingInfo.content}`,
            boardingInfo.quickReplies
          )
        );
        break;

      case "show_contact_info":
        const contactInfo = CHATBOT_RESPONSES.en.contact;
        responses.push(
          createMessage(
            "bot",
            `${contactInfo.title}\n\n${contactInfo.content}`,
            contactInfo.quickReplies
          )
        );
        break;

      case "external_link":
        responses.push(
          createMessage(
            "bot",
            `I'll redirect you to ${data.url}. You can also continue chatting with me for more information!`,
            [{ id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" }]
          )
        );
        // In a real app, you would handle the redirect here
        window.open(data.url, "_blank");
        break;

      default:
        responses.push(
          createMessage(
            "bot",
            "I'm not sure how to help with that. Let me show you what I can assist you with:",
            MAIN_MENU_OPTIONS[session.userType] || MAIN_MENU_OPTIONS.visitor
          )
        );
    }

    return responses;
  };

  const sendMessage = useCallback(
    (
      session: ChatSession,
      content: string,
      quickReply?: QuickReply
    ): ChatSession => {
      const newSession = { ...session };

      // Add user message
      const userMessage = createMessage("user", content);
      newSession.messages = [...newSession.messages, userMessage];

      // Add typing indicator
      const typingMessage = createMessage("bot", "", []);
      typingMessage.isTyping = true;
      newSession.messages = [...newSession.messages, typingMessage];

      // Process response
      setTimeout(() => {
        // Remove typing indicator
        newSession.messages = newSession.messages.filter((m) => !m.isTyping);

        let botResponses: ChatMessage[] = [];

        if (quickReply) {
          // Handle quick reply action
          botResponses = handleAction(
            newSession,
            quickReply.action,
            quickReply.data
          );
        } else {
          // Process natural language
          const responseType = processUserMessage(newSession, content);
          botResponses = handleAction(newSession, `show_${responseType}_info`);
        }

        newSession.messages = [...newSession.messages, ...botResponses];
      }, 1000);

      return newSession;
    },
    []
  );

  return {
    initializeSession,
    sendMessage,
  };
}
