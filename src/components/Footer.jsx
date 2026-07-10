export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-2 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />
          GROUNDED IN YOUR DOCUMENTS — NOTHING INVENTED
        </div>
        <div>
          Built by{" "}
          <a
            href="https://github.com/Vish-76672"
            target="_blank"
            rel="noreferrer"
            className="text-text hover:text-teal transition-colors"
          >
            Vish
          </a>{" "}
          —{" "}
          <a
            href="https://www.fiverr.com/s/gDA2mlo?utm_source=Twitter_Mobile"
            target="_blank"
            rel="noreferrer"
            className="text-text hover:text-teal transition-colors"
          >
            need one built for your business?
          </a>
        </div>
      </div>
    </footer>
  );
}
