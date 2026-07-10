import SourceChip from "./SourceChip.jsx";

export default function ChatMessage({ role, content, grounded, sources }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`max-w-[80%] ${isUser ? "order-2" : ""}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? "bg-teal text-white rounded-br-sm"
              : "bg-panel border border-border text-text rounded-bl-sm"
          }`}
        >
          {content}
        </div>

        {!isUser && grounded === false && (
          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-muted" />
            Not found in document
          </div>
        )}

        {!isUser && grounded === true && sources && sources.length > 0 && (
          <div className="mt-1.5">
            {sources.map((s, i) => (
              <SourceChip key={i} text={s} index={i + 1} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
