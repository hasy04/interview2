import { useState, useRef } from "react";
import Header from "@/components/Header";
import StartScreen from "@/components/StartScreen";
import ChatInterface, { Message } from "@/components/ChatInterface";
import InputArea from "@/components/InputArea";
import InterviewSummary from "@/components/InterviewSummary";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function Interview() {
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState("");
  const [sessionId] = useState(() => `session-${Date.now()}`);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const handleStartInterview = async () => {
    setInterviewStarted(true);
    setIsTyping(true);
    
    try {
      const res = await apiRequest("POST", "/api/interview", {
        sessionId,
        isFirstMessage: true,
      });
      
      const data: { message: string; questionCount: number; isComplete: boolean } = await res.json();

      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: data.message,
        isAI: true,
      };
      
      setMessages([welcomeMessage]);
      setIsTyping(false);
    } catch (error: any) {
      console.error("Error starting interview:", error);
      toast({
        title: "Error",
        description: "Failed to start the interview. Please try again.",
        variant: "destructive",
      });
      setIsTyping(false);
    }
  };

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isAI: false,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const res = await apiRequest("POST", "/api/interview", {
        sessionId,
        userMessage: text,
      });
      
      const data: { message: string; questionCount: number; isComplete: boolean } = await res.json();

      const aiMessage: Message = {
        id: Date.now().toString(),
        text: data.message,
        isAI: true,
      };
      
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);

      if (data.isComplete) {
        setTimeout(() => {
          setSummary(data.message);
          setShowSummary(true);
        }, 1000);
      }
    } catch (error: any) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      setIsTyping(false);
    }
  };

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm',
      });
      
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        
        stream.getTracks().forEach(track => track.stop());
        
        try {
          const formData = new FormData();
          formData.append('audio', audioBlob, 'recording.webm');

          const response = await fetch('/api/transcribe', {
            method: 'POST',
            body: formData,
          });

          if (!response.ok) {
            throw new Error('Transcription failed');
          }

          const data = await response.json();
          await handleSendMessage(data.text);
        } catch (error) {
          console.error("Error transcribing audio:", error);
          toast({
            title: "Error",
            description: "Failed to transcribe audio. Please try typing instead.",
            variant: "destructive",
          });
        }
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Error starting recording:", error);
      toast({
        title: "Error",
        description: "Failed to access microphone. Please check your permissions.",
        variant: "destructive",
      });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleReplayMessage = async (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (!message || !message.isAI) return;

    try {
      if (audioPlayerRef.current) {
        audioPlayerRef.current.pause();
      }

      const res = await apiRequest("POST", "/api/voice", {
        text: message.text,
      });
      
      const data: { audioUrl: string } = await res.json();

      const audio = new Audio(data.audioUrl);
      audioPlayerRef.current = audio;
      
      audio.play().catch((error) => {
        console.error("Error playing audio:", error);
        toast({
          title: "Error",
          description: "Failed to play audio. Please try again.",
          variant: "destructive",
        });
      });
    } catch (error) {
      console.error("Error generating voice:", error);
      toast({
        title: "Error",
        description: "Failed to generate voice. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleRestart = () => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.pause();
      audioPlayerRef.current = null;
    }
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    
    setInterviewStarted(false);
    setMessages([]);
    setIsTyping(false);
    setIsRecording(false);
    setShowSummary(false);
    setSummary("");
  };

  return (
    <div className="flex flex-col h-screen">
      <Header
        showRestart={interviewStarted}
        onRestart={handleRestart}
      />
      
      {!interviewStarted ? (
        <StartScreen onStart={handleStartInterview} />
      ) : (
        <>
          <ChatInterface
            messages={messages}
            isTyping={isTyping}
            onReplayMessage={handleReplayMessage}
          />
          <InputArea
            onSendMessage={handleSendMessage}
            onStartRecording={handleStartRecording}
            onStopRecording={handleStopRecording}
            isRecording={isRecording}
            disabled={isTyping}
          />
        </>
      )}

      {showSummary && (
        <InterviewSummary
          summary={summary}
          onClose={() => setShowSummary(false)}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
