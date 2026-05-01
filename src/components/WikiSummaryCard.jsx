// src/components/WikiSummaryCard.jsx

import React, { useState } from "react";

function WikiSummaryCard() {
  const [topic, setTopic] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    setSummary(null);

    try {
      const title = encodeURIComponent(topic.trim());
      const res = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${title}`
      );

      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("No article found for this topic.");
        }
        throw new Error("Failed to fetch summary.");
      }

      const data = await res.json();
      setSummary(data);
    } catch (e) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <p className="text-xs font-semibold text-sky-300">Wikipedia quick fact</p>

      <div className="mt-3 flex gap-2">
        <input
          className="flex-1 rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-2 text-xs outline-none focus:border-sky-400"
          placeholder="Type topic: Merge sort, Operating system, India..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          onClick={handleFetch}
          disabled={loading || !topic.trim()}
          className="rounded-2xl bg-sky-500 px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </div>

      {error && (
        <p className="mt-3 text-xs text-red-400">{error}</p>
      )}

      {summary && !error && (
        <div className="mt-3 space-y-1 text-xs text-slate-100">
          <p className="font-semibold">{summary.title}</p>
          <p className="text-slate-300">{summary.extract}</p>
          {summary.content_urls?.desktop?.page && (
            <a
              href={summary.content_urls.desktop.page}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-block text-[11px] text-sky-300 underline"
            >
              Read full article →
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default WikiSummaryCard;