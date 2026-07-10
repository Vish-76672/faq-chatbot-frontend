import { Link } from "react-router-dom";

const steps = [
  {
    n: "01",
    title: "Upload",
    body: "Upload a menu, policy doc, product catalog, or FAQ list. Any PDF, DOCX, or TXT file works.",
  },
  {
    n: "02",
    title: "Ask",
    body: "Customers ask questions in plain language, just like they'd message your business directly.",
  },
  {
    n: "03",
    title: "Answer, grounded",
    body: "Every answer is pulled from your document — with a citation. If it's not in there, the bot says so instead of guessing.",
  },
];

export default function Landing() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <section className="pt-20 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal border border-teal/30 bg-teal-tint rounded-full px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            Zero hallucinated answers
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight mb-6">
            A chatbot that only
            <br />
            says what's in
            <br />
            <span className="text-teal">your documents.</span>
          </h1>
          <p className="text-muted text-lg mb-8 max-w-md">
            Upload your menu, policies, or FAQ doc. Get a chatbot that answers
            customer questions from it — and clearly says "I don't know" when
            it isn't in there.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/demo"
              className="px-6 py-3 rounded-lg bg-teal text-white font-semibold hover:bg-teal-dark transition-colors"
            >
              Try the live demo
            </Link>
            <a href="#how" className="text-muted hover:text-text text-sm">
              See how it works ↓
            </a>
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="rounded-2xl border border-border bg-panel p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
              <span className="w-2 h-2 rounded-full bg-teal" />
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                Cafe Luna — sample chat
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-end">
                <div className="bg-teal text-white rounded-2xl rounded-br-sm px-4 py-2 text-sm max-w-[75%]">
                  Do you deliver?
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[85%]">
                  <div className="bg-bg border border-border rounded-2xl rounded-bl-sm px-4 py-2 text-sm">
                    Yes, via Swiggy and Zomato within 4 km. Pour-over coffee isn't available for delivery though.
                  </div>
                  <div className="mt-1.5 rounded-lg border border-amber/30 bg-amber-tint px-3 py-1.5 text-xs text-amber font-mono uppercase tracking-widest">
                    Source 1 — Delivery policy
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="py-20 border-t border-border">
        <h2 className="font-display text-2xl font-semibold mb-2">How it works</h2>
        <p className="text-muted mb-12">Three steps. No training data, no manual FAQ writing.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.n} className="border border-border rounded-xl p-6 bg-panel">
              <span className="font-mono text-teal text-sm">{s.n}</span>
              <h3 className="font-display text-xl font-semibold mt-3 mb-2">{s.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-border grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl font-semibold mb-4">
            Most AI chatbots make things up
          </h2>
          <p className="text-muted leading-relaxed">
            Generic chatbots answer from general training data, which means
            they'll confidently quote a return policy or price that doesn't
            exist. That's a liability for a real business. This tool only
            answers from what you actually gave it, and tells the customer
            when it doesn't know — every answer traceable to a source.
          </p>
        </div>
        <div className="space-y-4">
          {[
            ["No fabricated answers", "Every response is checked against your document before it's shown."],
            ["Visible citations", "Customers (and you) can see exactly which part of the doc backs an answer."],
            ["Works with what you have", "No need to write a structured FAQ — upload the document you already have."],
          ].map(([title, body]) => (
            <div key={title} className="flex gap-4">
              <span className="w-1.5 h-1.5 rounded-full bg-teal mt-2 shrink-0" />
              <div>
                <h4 className="font-medium mb-1">{title}</h4>
                <p className="text-muted text-sm">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-border text-center">
        <h2 className="font-display text-2xl font-semibold mb-4">
          Try it with a real business right now
        </h2>
        <Link
          to="/demo"
          className="inline-block px-6 py-3 rounded-lg bg-teal text-white font-semibold hover:bg-teal-dark transition-colors"
        >
          Try the live demo
        </Link>
      </section>
    </div>
  );
}
