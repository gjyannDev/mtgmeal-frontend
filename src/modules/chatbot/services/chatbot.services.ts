import { apiClient } from "@/app/api/api.client";
import type {
  ChatbotAskRequest,
  ChatbotAskResponse,
  ChatbotMessage,
} from "../types/chatbot.types";

class ChatbotService {
  private readonly basePath = "/api/meal-plan/chatbot";

  /**
   * In-memory conversation history for the current chatbot session.
   * Reset when the user exits the "Ask a Question" flow.
   */
  private conversationHistory: ChatbotMessage[] = [];

  askQuestion = async (question: string): Promise<string> => {
    const payload: ChatbotAskRequest = {
      question,
      conversationHistory: this.conversationHistory,
    };

    const response = await apiClient.post<ChatbotAskResponse>(
      `${this.basePath}/ask`,
      payload,
    );

    // Append the exchange to conversation history for multi-turn context
    this.conversationHistory.push(
      { role: "user", content: question },
      { role: "assistant", content: response.answer },
    );

    return response.answer;
  };

  clearHistory = () => {
    this.conversationHistory = [];
  };
}

export const chatbotService = new ChatbotService();
