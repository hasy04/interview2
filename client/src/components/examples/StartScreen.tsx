import StartScreen from "../StartScreen";

export default function StartScreenExample() {
  return (
    <div className="h-screen flex flex-col">
      <StartScreen onStart={() => console.log("Start interview clicked")} />
    </div>
  );
}
