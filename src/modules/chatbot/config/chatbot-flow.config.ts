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
    message:
      "👋 Welcome to MTGMeal! I'm BotMeal, your personal meal planning assistant. I'm here to help you explore our meal plans, track orders, and answer any questions you have.",
    options: ["Get Started"],
    path: "main_menu",
    chatDisabled: true,
  },

  main_menu: {
    message: "How can I assist you today?",
    options: ["View Meal Plans", "Track My Order", "Contact Support", "FAQs"],
    path: (params) => {
      if (params.userInput === "FAQs") {
        return "handle_FAQs";
      } else if (params.userInput === "Track My Order") return "post_selection";
    },
    chatDisabled: true,
  },

  post_selection: {
    message: "Would you like help with anything else?",
    options: [
      "View Meal Plans",
      "Track My Order",
      "Contact Support",
      "FAQs",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "FAQs") {
        return "handle_FAQs";
      }
      if (params.userInput === "Back to Menu") {
        return "main_menu";
      }
      return "handle_selection";
    },
    chatDisabled: true,
  },

  handle_FAQs: {
    message: "Here are some common questions. Choose one to get started:",
    options: [
      "How do meal plans work?",
      "Can I pause or cancel?",
      "Do you offer vegetarian meals?",
      "Talk to a human",
      "Back to Menu",
    ],
    path: "faq_answer",
    chatDisabled: true,
  },

  faq_answer: {
    message: (params) => {
      if (params.userInput === "How do meal plans work?") {
        return "Our meal plans are simple:\n\n1. Choose your plan (Weekly or Monthly)\n2. Select your preferences\n3. We deliver fresh meals to your door\n4. Enjoy delicious, healthy food!\n\nYou can customize your meals anytime.";
      }
      if (params.userInput === "Can I pause or cancel?") {
        return "Yes! You have full flexibility:\n\n• Pause anytime from your Profile\n• Cancel with no penalties\n• Resume whenever you're ready\n\nWe understand life gets busy!";
      }
      if (params.userInput === "Do you offer vegetarian meals?") {
        return "Absolutely! We offer:\n\n• Vegetarian options\n• Vegan meals\n• Gluten-free choices\n• Custom dietary preferences\n\nYou can filter by dietary needs when browsing meal plans.";
      }
      if (params.userInput === "Talk to a human") {
        return "I'll connect you with our support team. Please visit our Contact page or email support@mtgmeal.com. A team member will assist you shortly!";
      }
      return "Let me know if you have other questions!";
    },
    options: [
      "Ask another question",
      "View Meal Plans",
      "Contact Support",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "Ask another question") {
        return "handle_FAQs";
      }
      if (
        params.userInput === "View Meal Plans" ||
        params.userInput === "Contact Support"
      ) {
        return "handle_selection";
      }
      if (params.userInput === "Back to Menu") {
        return "main_menu";
      }
      return "handle_FAQs";
    },
    chatDisabled: true,
  },
};
