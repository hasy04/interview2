import MessageBubble from "../MessageBubble";

export default function MessageBubbleExample() {
  return (
    <div className="space-y-4 p-6 max-w-3xl mx-auto">
      <MessageBubble
        message="Hello! I'm your AI interviewer today. Let's start with a simple question: Can you tell me about yourself and your professional background?"
        isAI={true}
        onReplay={() => console.log("Replay clicked")}
      />
      <MessageBubble
        message="Sure! I'm a software engineer with 5 years of experience in full-stack development, specializing in React and Node.js."
        isAI={false}
      />
    </div>
  );
}
