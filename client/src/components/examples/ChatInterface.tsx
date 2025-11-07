import ChatInterface, { Message } from "../ChatInterface";

export default function ChatInterfaceExample() {
  const mockMessages: Message[] = [
    {
      id: "1",
      text: "Hello! I'm your AI interviewer today. Let's start with a simple question: Can you tell me about yourself and your professional background?",
      isAI: true,
    },
    {
      id: "2",
      text: "Sure! I'm a software engineer with 5 years of experience in full-stack development, specializing in React and Node.js.",
      isAI: false,
    },
    {
      id: "3",
      text: "That's great! Can you describe a challenging project you've worked on recently and how you approached solving it?",
      isAI: true,
    },
  ];

  return (
    <div className="h-screen flex flex-col">
      <ChatInterface
        messages={mockMessages}
        isTyping={true}
        onReplayMessage={(id) => console.log("Replay message:", id)}
      />
    </div>
  );
}
