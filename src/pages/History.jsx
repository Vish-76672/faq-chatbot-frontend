import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHistory, deleteFromHistory, clearHistory } from "../lib/storage.js";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  function handleDelete(id) {
    deleteFromHistory(id);
    setHistory(getHistory());
  }

  function handleClearAll() {
    clearHistory();
    setHistory([]);
  }

  if (history.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold mb-3">No questions saved yet</h1>
        <p className="text-muted mb-8">
          Questions you ask against an uploaded document (not the sample business) are saved here.
        </p>
        <Link
          to="/demo"
          className="inline-block px-6 py-3 rounded-lg bg-teal text-white font-semibold hover:bg-teal-dark transition-colors"
        >
          Try the demo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="font-display text-2xl font-semibold mb-1">Question History</h1>
          <p className="text-muted text-sm">Saved locally on this device — {history.length} question(s).</p>
        </div>
        <button onClick={handleClearAll} className="text-sm text-amber hover:underline">
          Clear all
        </button>
      </div>

      <div className="space-y-4">
        {history.map((entry) => (
          <div key={entry.id} className="border border-border rounded-xl bg-panel p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">{entry.docName}</span>
              <span className="font-mono text-xs text-muted">
                {new Date(entry.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="font-medium mb-2">{entry.question}</p>
            <p className="text-sm text-muted leading-relaxed">{entry.answer}</p>
            <div className="flex items-center justify-between mt-3">
              <span
                className={`text-xs font-mono uppercase tracking-widest ${
                  entry.grounded ? "text-teal" : "text-muted"
                }`}
              >
                {entry.grounded ? "Grounded" : "Not found in document"}
              </span>
              <button
                onClick={() => handleDelete(entry.id)}
                className="text-xs text-amber hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
