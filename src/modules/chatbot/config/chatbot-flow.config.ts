import type { Flow } from "react-chatbotify";

/**
 * Main conversation flow for the customer chatbot.
 *
 * Customize blocks to match your business needs.
 * Each block represents a step in the conversation.
 *
 * @see https://react-chatbotify.com/docs/v2/concepts/conversations
 */
export const chatbotFlow: Flow = {
  start: {
    message: "Hi there! 👋 Welcome to MTG Meal. How can I help you today?",
    options: ["View Meal Plans", "Track My Order", "Contact Support", "FAQs"],
    path: "handle_selection",
  },

  handle_selection: {
    message: (params) => {
      switch (params.userInput) {
        case "View Meal Plans":
          return "Great choice! You can browse our weekly meal plans on the Meal Plans page. Would you like me to help with anything else?";
        case "Track My Order":
          return "To track your order, please go to your Profile and check the Orders section. Need help with anything else?";
        case "Contact Support":
          return "You can reach our support team via the Contact page, or email us directly. Anything else I can help with?";
        case "FAQs":
          return "Here are some common questions:\n• How do I subscribe to a meal plan?\n• What are the delivery hours?\n• How do I update my address?\n\nWould you like more details on any of these?";
        default:
          return "Thanks for your message! Let me know how I can assist you.";
      }
    },
    options: ["View Meal Plans", "Track My Order", "Contact Support", "FAQs"],
    path: "handle_selection",
  },
};
