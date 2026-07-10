export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-panel border border-border rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-typing" style={{ animationDelay: "0s" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-typing" style={{ animationDelay: "0.2s" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-teal animate-typing" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}
