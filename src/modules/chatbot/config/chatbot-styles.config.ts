import type { Styles } from "react-chatbotify";

export const chatbotStyles: Styles = {
  chatWindowStyle: {
    height: "min(450px, calc(100dvh - 100px))",
    width: "min(350px, calc(100vw - 24px))",
    borderRadius: "12px",
  },

  chatButtonStyle: {
    width: "60px",
    height: "60px",
    backgroundColor: "#ed4231",
    backgroundImage: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(237, 66, 49, 0.3)",
    animation: "float 5s ease-in-out infinite",
  },

  chatIconStyle: {
    width: "24px",
    height: "24px",
    color: "#fff5f3",
  },

  notificationBadgeStyle: {
    display: "none",
  },

  headerStyle: {
    background: "#ed4231",
    color: "#fff5f3",
  },

  botBubbleStyle: {
    backgroundColor: "#ed4231",
    color: "#fff5f3",
    padding: "12px 16px",
    borderRadius: "18px 18px 18px 4px",
    maxWidth: "80%",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  userBubbleStyle: {
    backgroundColor: "#f3f4f6",
    color: "#1f2937",
    padding: "12px 16px",
    borderRadius: "18px 18px 4px 18px",
    maxWidth: "80%",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    fontSize: "14px",
    lineHeight: "1.5",
  },

  footerStyle: {
    background: "#fff5f3",
  },

  tooltipStyle: {
    display: "none",
  },

  sendButtonStyle: {
    backgroundColor: "#ed4231",
    color: "#fff5f3",
    borderRadius: "8px",
    width: "40px",
    height: "40px",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0",
    transition: "all 0.2s ease",
  },

  sendButtonHoveredStyle: {
    backgroundColor: "#d63b2b",
  },
};
