"use client";

import CopyButton from "./CopyButton";

interface CodeBlockProps {
  children?: React.ReactNode;
  className?: string;
}

export default function CodeBlock({
  children,
  className,
}: CodeBlockProps) {
  const code = String(children).replace(/\n$/, "");

  const language =
    className?.replace("language-", "") ?? "text";

  return (
    <div className="my-8 overflow-hidden rounded-card bg-surface">
      <header className="flex items-center justify-between border-b border-border p-4">
        <span>{language}</span>

        <CopyButton code={code} />
      </header>

      <pre className="overflow-x-auto p-6">
        <code className={className}>{code}</code>
      </pre>
    </div>
  );
}