export default function SourceChip({ text, index }) {
  return (
    <div className="mt-2 rounded-lg border border-amber/30 bg-amber-tint px-3 py-2">
      <div className="flex items-center gap-2 mb-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-amber font-semibold">
          Source {index}
        </span>
      </div>
      <p className="text-xs text-text/70 leading-relaxed line-clamp-2">{text}</p>
    </div>
  );
}
