"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [error, setError] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setShortUrl("");
    setLoading(true);

    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, alias }),
    });

    setLoading(false);
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong.");
      return;
    }

    const origin = window.location.origin;
    setShortUrl(`${origin}/${data.alias}`);
    setUrl("");
    setAlias("");
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(shortUrl);
    alert("Copied to clipboard!");
  }

  return (
    <main style={{ maxWidth: 500, margin: "80px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h1 style={{ textAlign: "center" }}>URL Shortener</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label>
          Long URL
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/very/long/url"
            required
            style={inputStyle}
          />
        </label>

        <label>
          Alias
          <input
            type="text"
            value={alias}
            onChange={(e) => setAlias(e.target.value)}
            placeholder="alias"
            required
            style={inputStyle}
          />
        </label>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Shortening" : "Shorten URL"}
        </button>
      </form>

      {shortUrl && (
        <div style={{ marginTop: 24, padding: 16, background: "#f0f0f0", borderRadius: 8 }}>
          <p style={{ color: "black" }}>Your shortened URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#0070f3" }}>
            {shortUrl}
          </a>
          <br />
          <button onClick={copyToClipboard} style={{ ...buttonStyle, marginTop: 8 }}>
            Copy to Clipboard
          </button>
        </div>
      )}
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  marginTop: 4,
  padding: "8px 12px",
  fontSize: 16,
  borderRadius: 6,
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

const buttonStyle: React.CSSProperties = {
  padding: "10px 20px",
  fontSize: 16,
  background: "#0070f3",
  color: "white",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};