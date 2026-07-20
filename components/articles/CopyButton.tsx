"use client";

import { useState } from "react";

interface Props {
  code: string;
}

export default function CopyButton({
  code,
}: Props) {
  const [copied, setCopied] =
    useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="
        rounded
        border
        border-border
        px-3
        py-2
      "
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}