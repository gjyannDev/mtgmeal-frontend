import ChatBot from "react-chatbotify";
import { chatbotFlow, chatbotSettings, chatbotStyles } from "../config";

export default function CustomerChatbot() {
  return (
    <div>
      <ChatBot
        flow={chatbotFlow}
        settings={chatbotSettings}
        styles={chatbotStyles}
      />
    </div>
  );
}
