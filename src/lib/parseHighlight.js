export function parseHighlight(text = "") {
  const lines = text.split("|");

  return lines.flatMap((line, lineIndex) => {
    const parts = line.split(/\[(.*?)\]/);

    const parsedLine = parts.map((part, partIndex) =>
      partIndex % 2 === 1 ? (
        <span key={`highlight-${lineIndex}-${partIndex}`}>{part}</span>
      ) : (
        part
      )
    );

    return lineIndex < lines.length - 1
      ? [...parsedLine, <br key={`br-${lineIndex}`} />]
      : parsedLine;
  });
}