import { useState, useRef, useEffect } from "react";
import ChatMessage from "../components/ChatMessage.jsx";
import TypingIndicator from "../components/TypingIndicator.jsx";
import { uploadDocument, sendMessage } from "../lib/api.js";
import { saveToHistory } from "../lib/storage.js";

const SAMPLE_QUESTIONS = [
  "What are your hours?",
  "Do you have a loyalty program?",
  "Can you cater for a group of 15?",
];

export default function Demo() {
  const [docId, setDocId] = useState("sample");
  const [docName, setDocName] = useState("Cafe Luna (sample business)");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setIsUploading(true);
    try {
      const data = await uploadDocument(file);
      setDocId(data.doc_id);
      setDocName(data.name);
      setMessages([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsUploading(false);
    }
  }

  function switchToSample() {
    setDocId("sample");
    setDocName("Cafe Luna (sample business)");
    setMessages([]);
    setError("");
  }

  async function handleSend(question) {
    const text = (question || input).trim();
    if (!text || isTyping) return;

    setError("");
    setInput("");

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const history = newMessages.map((m) => ({ role: m.role, content: m.content }));
      const data = await sendMessage(docId, text, history);

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, grounded: data.grounded, sources: data.sources },
      ]);

      if (docId !== "sample") {
        saveToHistory({ docName, question: text, answer: data.answer, grounded: data.grounded });
      }
    } catch (err) {
      setError(err.message);
      setMessages((prev) => prev.slice(0, -1)); // roll back the user message on failure
    } finally {
      setIsTyping(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold mb-2">Try the Demo</h1>
        <p className="text-muted">
          Chatting with: <span className="text-text font-medium">{docName}</span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button
          onClick={switchToSample}
          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            docId === "sample"
              ? "bg-teal text-white border-teal"
              : "bg-panel text-text border-border hover:border-teal/40"
          }`}
        >
          Use sample business
        </button>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            docId !== "sample"
              ? "bg-teal text-white border-teal"
              : "bg-panel text-text border-border hover:border-teal/40"
          }`}
        >
          {isUploading ? "Uploading..." : "Upload your own document"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={handleUpload}
        />
      </div>

      {error && (
        <div className="border border-amber/40 bg-amber-tint text-amber rounded-lg px-4 py-3 mb-6 text-sm">
          {error}
        </div>
      )}

      <div className="border border-border rounded-2xl bg-bg overflow-hidden">
        <div className="h-[420px] overflow-y-auto p-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center text-muted px-8">
              <p className="mb-4 text-sm">
                Ask something about {docName.replace(" (sample business)", "")} to get started.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {SAMPLE_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="px-3 py-1.5 rounded-full border border-border bg-panel text-xs hover:border-teal/40 hover:text-teal transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <ChatMessage key={i} {...m} />
          ))}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-border p-4 flex gap-3 bg-panel">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask a question..."
            className="flex-1 bg-bg border border-border rounded-lg px-4 py-2.5 text-sm focus:border-teal/50"
          />
          <button
            onClick={() => handleSend()}
            disabled={isTyping || !input.trim()}
            className="px-5 py-2.5 rounded-lg bg-teal text-white text-sm font-medium hover:bg-teal-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>

      <p className="text-xs text-muted mt-4 text-center">
        First message may take 15-30s if the server was idle (free-tier cold start).
      </p>
    </div>
  );
}
