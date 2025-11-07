import InterviewSummary from "../InterviewSummary";

export default function InterviewSummaryExample() {
  const mockSummary = `Great job on the interview! Here's your performance summary:

Strengths:
- Clear and concise communication
- Good technical knowledge demonstration
- Confident delivery

Areas for Improvement:
- Could provide more specific examples
- Consider using the STAR method for behavioral questions
- Take a moment to think before answering

Overall, you showed strong potential. Keep practicing and you'll do great in real interviews!`;

  return (
    <InterviewSummary
      summary={mockSummary}
      onClose={() => console.log("Close clicked")}
      onRestart={() => console.log("Restart clicked")}
    />
  );
}
