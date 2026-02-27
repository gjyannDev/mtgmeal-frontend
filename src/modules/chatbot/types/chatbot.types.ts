import type { Flow, Settings, Styles } from "react-chatbotify";

/**
 * Chatbot configuration type combining flow, settings, and styles.
 */
export interface ChatbotConfig {
  flow: Flow;
  settings: Settings;
  styles: Styles;
}

/**
 * Chatbot conversation message for API requests.
 */
export interface ChatbotMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Request payload for the chatbot /ask endpoint.
 */
export interface ChatbotAskRequest {
  question: string;
  conversationHistory: ChatbotMessage[];
}

/**
 * Response from the chatbot /ask endpoint.
 */
export interface ChatbotAskResponse {
  answer: string;
}
