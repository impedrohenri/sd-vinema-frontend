"use client";

import { useState } from "react";
import { uploadFile } from "@/lib/api";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);

  async function send() {
    if (!file) return;
    await uploadFile(file);
    alert("uploaded");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Upload</h1>

      <input
        type="file"
        onChange={(e) =>
          setFile(e.target.files?.[0] || null)
        }
      />

      <button onClick={send}>Send</button>
    </div>
  );
}