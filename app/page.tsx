'use client';
import Image from "next/image";
import { useState } from "react";
import explainBug from "./actions/explainBug";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleExplain() {
    setLoading(true);
    const res = await explainBug(input)
    setResult(res);
    setLoading(false);
  }

  return (
    <>
      <main className="max-w-4xl mx-auto p-6 space-y-4">
        <h1 className="text-2xl font-bold">BugSense AI</h1>
        <textarea
          className="w-full h-40 border rounded p-3"
          placeholder="Paste error message or code here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          onClick={handleExplain}
          className="bg-black text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Explain Bug"}
        </button>

        {result && (
          <div className="bg-gray-100 p-4 rounded text-sm overflow-y-auto h-2/12">
            {JSON.stringify(result, null, 2)}
          </div>
        )}
      </main>
    </>
  );
}
