interface GemstoneTextProps {
  text: string;
  className?: string;
}

export default function GemstoneText({ text, className }: GemstoneTextProps) {
  const paragraphs = text
    .split(/\n\s*\n|\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className={["gemstone-rich-text", className].filter(Boolean).join(" ")}>
      {paragraphs.map((paragraph, index) => (
        <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
      ))}
    </div>
  );
}
