"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  readonly code: string;
  readonly title?: string;
  readonly className?: string;
  readonly language?: string;
}

export function CodeBlock({
  code,
  title,
  className,
  language = "bash",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[18px] border border-hairline bg-void text-sm font-mono",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-hairline bg-elevated       px-6 py-3.5">
              <div className="flex items-center gap-2.5">
                <Terminal className="size-4 text-lime" />
                <span className="font-mono text-xs uppercase tracking-wider text-[#B0A79E]">
            {title ?? language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code to clipboard"
          className="inline-flex items-center gap-2 rounded-[8px] px-3 py-1.5 font-sans text-xs font-medium text-[#C4C4C4] transition-colors hover:bg-hairline hover:text-white"
        >
          {copied ? (
            <>
              <Check className="size-3 text-lime" />
              <span className="text-lime">Copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-6 leading-[1.8] text-[#E5F9D5] selection:bg-lime selection:text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}
