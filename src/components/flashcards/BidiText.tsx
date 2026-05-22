import type { ReactNode } from "react";

type BidiTextProps = {
  as?: "div" | "span" | "li";
  className?: string;
  text: string;
};

const HEBREW_RE = /[\u0590-\u05FF]/;
const LTR_RUN_RE =
  /[A-Za-z0-9][A-Za-z0-9+#/@._:%^]*(?:[-–—][A-Za-z0-9+#/@._:%^]+)*(?:\s+[A-Za-z0-9][A-Za-z0-9+#/@._:%^]*(?:[-–—][A-Za-z0-9+#/@._:%^]+)*)*\.?/g;

export function bidiDirection(text: string): "rtl" | "auto" {
  return HEBREW_RE.test(text) ? "rtl" : "auto";
}

function renderBidiRuns(text: string): ReactNode {
  if (!HEBREW_RE.test(text)) return text;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LTR_RUN_RE)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (!value.trim()) continue;

    if (index > lastIndex) {
      nodes.push(text.slice(lastIndex, index));
    }

    nodes.push(
      <bdi key={index} dir="ltr" className="bidi-ltr">
        {value}
      </bdi>,
    );
    lastIndex = index + value.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length ? nodes : text;
}

export function BidiText({ as: Tag = "div", className, text }: BidiTextProps) {
  return (
    <Tag dir={bidiDirection(text)} className={className}>
      {renderBidiRuns(text)}
    </Tag>
  );
}
