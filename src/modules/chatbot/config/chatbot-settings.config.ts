import { MessageCircle } from "lucide-react";
import type { Settings } from "react-chatbotify";

export const chatbotSettings: Settings = {
  general: {
    primaryColor: "#ed4231",
    secondaryColor: "#19242a",
    fontFamily: "inherit",
    embedded: false,
  },

  chatButton: {
    icon: MessageCircle,
  },

  chatWindow: {
    defaultOpen: false,
  },

  device: {
    desktopEnabled: true,
    mobileEnabled: true,
    applyMobileOptimizations: true,
  },

  header: {
    title: "BotMeal",
    avatar: "/src/assets/images/chef-bot.png",
  },

  chatHistory: {
    storageKey: "mtgmeal_chatbot_history",
    disabled: false,
  },

  notification: {
    disabled: true,
  },

  emoji: {
    disabled: false,
  },

  fileAttachment: {
    disabled: true,
  },

  audio: {
    disabled: true,
  },

  voice: {
    disabled: true,
  },

  footer: {
    text: "Powered by MTG Meal",
  },

  chatInput: {
    enabledPlaceholderText: "Type a message...",
    disabledPlaceholderText: "Chat is disabled",
  },
};
