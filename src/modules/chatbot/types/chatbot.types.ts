import type { Flow, Settings, Styles } from "react-chatbotify";

/**
 * Chatbot configuration type combining flow, settings, and styles.
 */
export interface ChatbotConfig {
  flow: Flow;
  settings: Settings;
  styles: Styles;
}
