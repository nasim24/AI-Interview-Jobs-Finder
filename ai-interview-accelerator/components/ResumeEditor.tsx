"use client";

import { useState } from "react";

type ResumeEditorProps = {
  initialValue: string;
  label: string;
};

export function ResumeEditor({ initialValue, label }: ResumeEditorProps) {
  const [value, setValue] = useState(initialValue);

  async function copyToClipboard() {
    await navigator.clipboard.writeText(value);
  }

  return (
    <div className="editor">
      <div className="editor__toolbar">
        <span>{label}</span>
        <button className="button button--ghost" type="button" onClick={copyToClipboard}>
          Copy
        </button>
      </div>
      <textarea
        className="editor__textarea"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}
