"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

const source = [
  "class SoftwareEngineer:",
  '    name = "Sara Nour Eddine"',
  '    role = "Software Engineer"',
  "",
  "    focus = [",
  '        "Full-Stack Development",',
  '        "Backend Engineering",',
  '        "Applied AI"',
  "    ]",
  "",
  "    learning = True",
];
const completeCode = source.join("\n");
const tokenPattern = /("[^"]*")|(class|True)|(SoftwareEngineer)(?=:)|([\[\]])/g;

function highlight(line: string, visibleLength: number): ReactNode[] {
  const visible = line.slice(0, visibleLength);
  const parts: ReactNode[] = [];
  let last = 0;
  tokenPattern.lastIndex = 0;
  for (const match of line.matchAll(tokenPattern)) {
    const start = match.index ?? 0;
    if (start >= visible.length) break;
    const end = Math.min(start + match[0].length, visible.length);
    if (start > last) parts.push(line.slice(last, start));
    const className = match[1] ? "string" : match[2] === "class" ? "keyword" :
      match[2] ? "boolean" : match[3] ? "class-name" : "bracket";
    parts.push(<span className={className} key={start + "-" + end}>{line.slice(start, end)}</span>);
    last = end;
  }
  if (last < visible.length) parts.push(visible.slice(last));
  return parts;
}

export function TypingCode({ startTyping = true }: { startTyping?: boolean }) {
  const [characterCount, setCharacterCount] = useState(0);
  const characterRef = useRef(0);
  const lineStarts = useMemo(() => source.map((_, i) => source.slice(0, i).reduce((n, line) => n + line.length + 1, 0)), []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      if (media.matches) setCharacterCount(completeCode.length);
    };
    updatePreference();
    media.addEventListener("change", updatePreference);
    if (media.matches) return () => media.removeEventListener("change", updatePreference);
    if (!startTyping) return () => media.removeEventListener("change", updatePreference);

    let timer: number;
    const typeNextCharacter = () => {
      if (characterRef.current >= completeCode.length) return;
      const typedCharacter = completeCode[characterRef.current];
      characterRef.current += 1;
      setCharacterCount(characterRef.current);
      timer = window.setTimeout(typeNextCharacter, typedCharacter === "\n" ? 90 : 4000 / completeCode.length);
    };
    timer = window.setTimeout(typeNextCharacter, 120);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", updatePreference);
    };
  }, [startTyping]);

  const visibleLines = source.map((line, index) => ({
    line,
    length: Math.max(0, Math.min(line.length, characterCount - lineStarts[index])),
  }));
  const cursorLine = source.findIndex((line, index) => characterCount <= lineStarts[index] + line.length);
  const activeLine = cursorLine === -1 ? source.length - 1 : cursorLine;
  const activeColumn = cursorLine === -1 ? source.at(-1)!.length :
    Math.max(0, characterCount - lineStarts[activeLine]);

  return (
    <>
      <pre className="editor-code overflow-x-auto" aria-hidden="true"><code>{visibleLines.map(({ line, length }, index) => (
        <span className="code-line" key={index}>
          <span className="number">{index + 1}</span>{highlight(line, length)}
          {activeLine === index && activeColumn <= line.length && <span className="typing-cursor" />}
          {index < source.length - 1 && "\n"}
        </span>
      ))}</code></pre>
      <span className="sr-only">{completeCode}</span>
    </>
  );
}
