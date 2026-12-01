// Texts of the chat assistant. Edit them here; the widget updates itself.
// What the assistant knows is in app/api/chat/prompt.ts.
import { firstName } from "./site";

export const chatbot = {
  title: `${firstName}'s AI Assistant`,
  subtitle: "Ask me about AI automation",
  welcome: `Hi! I'm ${firstName}'s AI assistant. What would you like to automate or build?`,
  quickReplies: [
    "What services do you offer?",
    "Show me a project",
    "How do I start?",
  ],
  errorText:
    "Sorry, I could not answer just now. Please try again, or use the contact form or WhatsApp.",
};

export const chatLimits = {
  /** Longest message a visitor can send, in characters. */
  userChars: 500,
  /** Longest earlier bot reply sent back as context. */
  replyChars: 2000,
  /** How many recent messages the assistant is given. */
  history: 8,
};
