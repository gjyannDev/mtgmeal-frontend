import type { Styles } from "react-chatbotify";

export const chatbotStyles: Styles = {
  chatWindowStyle: {
    height: "min(500px, 80dvh)",
    width: "min(380px, 92vw)",
    borderRadius: "12px",
    maxHeight: "80dvh",
  },

  chatButtonStyle: {
    width: "56px",
    height: "56px",
    backgroundColor: "#ed4231",
    backgroundImage: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(237, 66, 49, 0.3)",
    animation: "float 5s ease-in-out infinite",
  },

  chatIconStyle: {
    width: "22px",
    height: "22px",
    color: "#fff5f3",
  },

  notificationBadgeStyle: {
    display: "none",
  },

  headerStyle: {
    background: "#ed4231",
    color: "#fff5f3",
    padding: "12px 16px",
    fontSize: "15px",
  },

  botBubbleStyle: {
    backgroundColor: "#ed4231",
    color: "#fff5f3",
    padding: "10px 14px",
    borderRadius: "18px 18px 18px 4px",
    maxWidth: "85%",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    fontSize: "13px",
    lineHeight: "1.5",
    wordBreak: "break-word",
  },

  userBubbleStyle: {
    backgroundColor: "#f3f4f6",
    color: "#1f2937",
    padding: "10px 14px",
    borderRadius: "18px 18px 4px 18px",
    maxWidth: "85%",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    fontSize: "13px",
    lineHeight: "1.5",
    wordBreak: "break-word",
  },

  botOptionStyle: {
    fontSize: "13px",
    padding: "8px 14px",
    borderRadius: "8px",
  },

  botOptionHoveredStyle: {
    backgroundColor: "#ed4231",
    color: "#fff5f3",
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
    width: "36px",
    height: "36px",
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
