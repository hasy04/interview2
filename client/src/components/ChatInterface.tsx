import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export interface Message {
  id: string;
  text: string;
  isAI: boolean;
}

interface ChatInterfaceProps {
  messages: Message[];
  isTyping: boolean;
  onReplayMessage: (messageId: string) => void;
}

export default function ChatInterface({
  messages,
  isTyping,
  onReplayMessage,
}: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message.text}
            isAI={message.isAI}
            onReplay={message.isAI ? () => onReplayMessage(message.id) : undefined}
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
