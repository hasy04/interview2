import { useState } from "react";
import InputArea from "../InputArea";

export default function InputAreaExample() {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="fixed inset-x-0 bottom-0">
      <InputArea
        onSendMessage={(msg) => console.log("Send message:", msg)}
        onStartRecording={() => {
          console.log("Start recording");
          setIsRecording(true);
        }}
        onStopRecording={() => {
          console.log("Stop recording");
          setIsRecording(false);
        }}
        isRecording={isRecording}
      />
    </div>
  );
}
