import { useState, useCallback } from "react";

const TOPICS = [
  { id: "app_education", label: "APP Postgraduate Education", color: "#BF5700", icon: "🎓" },
  { id: "competency", label: "Competency Development", color: "#003f7f", icon: "✅" },
  { id: "ai_education", label: "AI in Medical/APP Education", color: "#5a2d82", icon: "🤖" },
  { id: "onboarding", label: "APP Onboarding & Fellowship", color: "#006600", icon: "🏥" },
  { id: "prof_dev", label: "APP Professional Development", color: "#8b4513", icon: "📈" },
];

// Reference search terms for future enhancements.
const SEARCH_QUERIES = {
  app_education: "advanced practice provider postgraduate education NP PA",
  competency: "nurse practitioner physician assistant competency assessment clinical",
  ai_education: "artificial intelligence medical education APP NP PA training",
  onboarding: "APP onboarding fellowship nurse practitioner residency program",
  prof_dev: "advanced practice provider professional development career",
};

const EVAL_CRITERIA = ["Study Design", "Sample Size", "Relevance", "Actionability", "Evidence Level"];

const PUBLICATION_TARGETS = [
  "Journal of the American Association of Nurse Practitioners (JAANP)",
  "Journal of Pediatric Health Care (JPHC)",
  "Nurse Education Today",
  "Clinical Simulation in Nursing",
  "Journal of Professional Nursing",
  "Pediatric Critical Care Medicine",
  "Academic Medicine",
  "Medical Education Online",
];

function StarRating({ value, onChange, readonly = false }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          onClick={() => !readonly && onChange && onChange(s)}
          style={{
            cursor: readonly ? "default" : "pointer",
            fontSize: 14,
            color: s <= value ? "#BF5700" : "#ccc",
            transition: "color 0.15s",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function Badge({ text, color }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 10px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 600,
        background: color + "18",
        color: color,
        border: `1px solid ${color}40`,
        letterSpacing: "0.03em",
      }}
    >
      {text}
    </span>
  );
}

function ArticleCard({ article, onSave, onRate, onNote, isSaved }) {
  const [expanded, setExpanded] = useState(false);
  const [note, setNote] = useState(article.userNote || "");
  const topic = TOPICS.find((t) => t.id === article.topic);

  return (
    <div
      style={{
        background: "white",
        border: isSaved ? "1.5px solid #BF5700" : "1px solid #e5e5e5",
        borderRadius: 12,
        marginBottom: 16,
        overflow: "hidden",
        transition: "box-shadow 0.2s",
        boxShadow: isSaved ? "0 0 0 3px #BF570015" : "0 1px 4px #00000010",
      }}
    >
      <div style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
              {topic && <Badge text={topic.icon + " " + topic.label} color={topic.color} />}
              {article.journal && (
                <Badge text={article.journal} color="#003f7f" />
              )}
              {article.year && <Badge text={article.year} color="#666" />}
            </div>
            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 600,
                color: "#1a1a1a",
                lineHeight: 1.4,
                cursor: "pointer",
              }}
              onClick={() => setExpanded(!expanded)}
            >
              {article.title}
            </h3>
            {article.authors && (
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "#888" }}>{article.authors}</p>
            )}
          </div>
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button
              onClick={() => onSave(article)}
              style={{
                padding: "6px 14px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: isSaved ? "#BF5700" : "#e0e0e0",
                background: isSaved ? "#BF5700" : "white",
                color: isSaved ? "white" : "#555",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {isSaved ? "✓ Saved" : "+ Save"}
            </button>
          </div>
        </div>

        {article.rating !== undefined && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <span style={{ fontSize: 11, color: "#999" }}>Your rating:</span>
            <StarRating value={article.rating} onChange={(r) => onRate(article.id, r)} />
          </div>
        )}
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #f0f0f0", padding: "16px 20px", background: "#fafafa" }}>
          <div style={{ marginBottom: 16 }}>
            <h4 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 600, color: "#BF5700", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Summary
            </h4>
            <p style={{ margin: 0, fontSize: 14, color: "#333", lineHeight: 1.6 }}>{article.summary}</p>
          </div>

          {article.evaluation && (
            <div style={{ marginBottom: 16 }}>
              <h4 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 600, color: "#003f7f", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Article Evaluation
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 8 }}>
                {EVAL_CRITERIA.map((c) => (
                  <div key={c} style={{ background: "white", border: "1px solid #e8e8e8", borderRadius: 8, padding: "8px 12px" }}>
                    <div style={{ fontSize: 11, color: "#999", marginBottom: 2 }}>{c}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#222" }}>
                      {article.evaluation[c] || "—"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {article.pubSuggestions && article.pubSuggestions.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <h4 style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 600, color: "#5a2d82", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Publication Opportunities for You
              </h4>
              {article.pubSuggestions.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 6 }}>
                  <span style={{ color: "#BF5700", fontWeight: 700, fontSize: 13 }}>→</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>{s.journal}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>{s.angle}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <h4 style={{ margin: "0 0 6px", fontSize: 13, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Your Notes
            </h4>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              onBlur={() => onNote(article.id, note)}
              placeholder="Add personal notes, clinical relevance, ideas…"
              style={{
                width: "100%",
                minHeight: 64,
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #ddd",
                fontSize: 13,
                color: "#333",
                resize: "vertical",
                fontFamily: "inherit",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#999" }}>Rate this article:</span>
            <StarRating
              value={article.rating || 0}
              onChange={(r) => onRate(article.id, r)}
            />
            {article.url && (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "auto", fontSize: 12, color: "#003f7f", textDecoration: "none", fontWeight: 600 }}
              >
                View Source →
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div
        style={{
          width: 36,
          height: 36,
          border: "3px solid #f0f0f0",
          borderTop: "3px solid #BF5700",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
          margin: "0 auto 16px",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: "#888", fontSize: 14, margin: 0 }}>Searching medical literature…</p>
    </div>
  );
}

export default function APPDailyDigest() {
  const [activeTab, setActiveTab] = useState("digest");
  const [selectedTopics, setSelectedTopics] = useState(TOPICS.map((t) => t.id));
  const [articles, setArticles] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [driveStatus, setDriveStatus] = useState(null);
  const [lastRun, setLastRun] = useState(null);
  const [filterTopic, setFilterTopic] = useState("all");
  const [customQuery, setCustomQuery] = useState("");
  const [timeRange, setTimeRange] = useState("week");

  const buildPrompt = useCallback((topics, custom, range) => {
    const topicList = topics.map((t) => {
      const found = TOPICS.find((x) => x.id === t);
      return found ? found.label : t;
    });

    const rangeLabel = range === "day" ? "the last 24 hours" : range === "week" ? "the last 7 days" : "the last 30 days";

    return `You are a medical literature research assistant. Search PubMed, Google Scholar, and recent journal websites for peer-reviewed articles, editorials, and systematic reviews published within ${rangeLabel} relevant to these topic areas:
${topicList.map((t, i) => `${i + 1}. ${t}`).join("\n")}
${custom ? `\nAdditional search terms: ${custom}` : ""}

Use your web search tool to find real, recently published articles. Search each topic area. Then return ONLY a valid JSON array — no markdown fences, no preamble, no explanation, just the raw JSON array starting with [ and ending with ].

Each object in the array must have exactly these fields:
{
  "id": "unique_short_id",
  "title": "Full article title",
  "authors": "Last FM, Last FM, et al.",
  "journal": "Journal name or abbreviation",
  "year": "2025",
  "topic": "app_education OR competency OR ai_education OR onboarding OR prof_dev",
  "url": "https://pubmed.ncbi.nlm.nih.gov/PMID or doi.org link",
  "summary": "2-3 sentence plain-language summary of key findings and implications for APP educators",
  "evaluation": {
    "Study Design": "RCT / Cohort / Mixed Methods / Systematic Review / QI Study / Commentary",
    "Sample Size": "n=X or Single center or Multi-site",
    "Relevance": "High / Moderate / Low — one sentence reason",
    "Actionability": "Immediately applicable / Framework for program dev / Background knowledge",
    "Evidence Level": "Level I through V"
  },
  "pubSuggestions": [
    {
      "journal": "A journal the reader could submit related work to",
      "angle": "Specific gap or angle revealed by this article relevant to pediatric cardiac APP education, CICU simulation, competency assessment, or NP/PA fellowship development"
    }
  ]
}

Aim for 2-3 articles per active topic (8-15 total). Use real article titles and real journal names. Start your response with [ and end with ] — nothing else.`;
  }, []);

  const fetchDigest = useCallback(async () => {
    if (selectedTopics.length === 0) {
      setError("Please select at least one topic.");
      return;
    }
    setLoading(true);
    setError(null);
    setArticles([]);

    try {
      const response = await fetch("/api/digest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: buildPrompt(selectedTopics, customQuery, timeRange),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || `API error ${response.status}`);
      }

      const parsed = data.articles;
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("No articles returned. Try a broader time range.");

      const withRatings = parsed.map((a) => ({ ...a, rating: 0, userNote: "" }));
      setArticles(withRatings);
      setLastRun(new Date());
    } catch (e) {
      setError("Failed to fetch digest: " + e.message);
    } finally {
      setLoading(false);
    }
  }, [selectedTopics, customQuery, timeRange, buildPrompt]);

  const toggleTopic = (id) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const handleSave = (article) => {
    setSavedArticles((prev) => {
      const exists = prev.find((a) => a.id === article.id);
      if (exists) return prev.filter((a) => a.id !== article.id);
      return [...prev, { ...article }];
    });
  };

  const handleRate = (id, rating) => {
    const update = (list) => list.map((a) => (a.id === id ? { ...a, rating } : a));
    setArticles(update);
    setSavedArticles(update);
  };

  const handleNote = (id, note) => {
    const update = (list) => list.map((a) => (a.id === id ? { ...a, userNote: note } : a));
    setArticles(update);
    setSavedArticles(update);
  };

  const isSaved = (id) => savedArticles.some((a) => a.id === id);

  const uploadToDrive = async () => {
    if (savedArticles.length === 0) {
      setDriveStatus({ type: "error", msg: "No saved articles to upload." });
      return;
    }

    setDriveStatus({ type: "loading", msg: "Uploading to Google Drive…" });

    const dateStr = new Date().toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric",
    });

    const content = `APP ACADEMIC DAILY DIGEST — ${dateStr}
Texas Center for Pediatric and Congenital Heart Disease | Kayleigh Todd, DNP, APRN, CPNP-AC
${"=".repeat(80)}

SAVED ARTICLES (${savedArticles.length})
${"─".repeat(80)}

${savedArticles
  .map((a, i) => {
    const topic = TOPICS.find((t) => t.id === a.topic);
    return `${i + 1}. ${a.title}
   Authors: ${a.authors || "—"}
   Journal: ${a.journal || "—"} (${a.year || "—"})
   Topic: ${topic ? topic.label : a.topic}
   URL: ${a.url || "—"}
   Rating: ${"★".repeat(a.rating || 0)}${"☆".repeat(5 - (a.rating || 0))}

   SUMMARY:
   ${a.summary || "—"}

   EVALUATION:
   ${a.evaluation
     ? Object.entries(a.evaluation)
         .map(([k, v]) => `   • ${k}: ${v}`)
         .join("\n")
     : "—"
   }

   PUBLICATION SUGGESTIONS:
   ${a.pubSuggestions
     ? a.pubSuggestions.map((s) => `   → ${s.journal}: ${s.angle}`).join("\n")
     : "—"
   }

   YOUR NOTES:
   ${a.userNote || "(none)"}

${"─".repeat(80)}`;
  })
  .join("\n\n")}

Generated by APP Academic Daily Digest | TCPCHD Academic Manager Tool`;

    try {
      const response = await fetch("/api/export-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `APP Daily Digest – ${dateStr}`, content }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Export failed");
      setDriveStatus({ type: "success", msg: data.message || "Export request completed." });
    } catch (e) {
      setDriveStatus({ type: "error", msg: "Drive upload failed: " + e.message });
    }
  };

  const filteredArticles =
    filterTopic === "all" ? articles : articles.filter((a) => a.topic === filterTopic);

  const tabStyle = (tab) => ({
    padding: "8px 20px",
    borderRadius: "8px 8px 0 0",
    border: "none",
    borderBottom: activeTab === tab ? "2px solid #BF5700" : "2px solid transparent",
    background: "none",
    color: activeTab === tab ? "#BF5700" : "#888",
    fontWeight: activeTab === tab ? 700 : 500,
    fontSize: 14,
    cursor: "pointer",
    transition: "all 0.15s",
  });

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", fontFamily: "Georgia, serif", padding: "0 0 60px" }}>
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #BF5700 0%, #8b3a00 100%)",
          borderRadius: "0 0 16px 16px",
          padding: "28px 32px 24px",
          marginBottom: 0,
          color: "white",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-0.01em" }}>
              Academic Daily Digest
            </h1>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, opacity: 0.7, fontFamily: "sans-serif" }}>
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </div>
            {lastRun && (
              <div style={{ fontSize: 11, opacity: 0.6, marginTop: 4, fontFamily: "sans-serif" }}>
                Last run: {lastRun.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 0,
          borderBottom: "1px solid #e5e5e5",
          marginBottom: 0,
          padding: "0 4px",
          background: "#fafafa",
        }}
      >
        {[
          { id: "digest", label: `Today's Digest ${articles.length > 0 ? `(${articles.length})` : ""}` },
          { id: "saved", label: `Saved Articles (${savedArticles.length})` },
          { id: "settings", label: "Search Settings" },
        ].map((t) => (
          <button key={t.id} style={tabStyle(t.id)} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "24px 0 0" }}>
        {/* DIGEST TAB */}
        {activeTab === "digest" && (
          <div>
            {/* Topic toggle pills */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10, fontFamily: "sans-serif" }}>
                Search Topics — click to toggle
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {TOPICS.map((t) => {
                  const active = selectedTopics.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      onClick={() => toggleTopic(t.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "7px 14px",
                        borderRadius: 24,
                        border: `1.5px solid ${active ? t.color : "#ddd"}`,
                        background: active ? t.color : "white",
                        color: active ? "white" : "#666",
                        fontSize: 13,
                        fontWeight: active ? 700 : 500,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        fontFamily: "sans-serif",
                        letterSpacing: "0.01em",
                        opacity: active ? 1 : 0.65,
                      }}
                    >
                      <span style={{ fontSize: 14 }}>{t.icon}</span>
                      {t.label}
                    </button>
                  );
                })}
                <button
                  onClick={() =>
                    selectedTopics.length === TOPICS.length
                      ? setSelectedTopics([])
                      : setSelectedTopics(TOPICS.map((t) => t.id))
                  }
                  style={{
                    padding: "7px 14px",
                    borderRadius: 24,
                    border: "1.5px dashed #ccc",
                    background: "transparent",
                    color: "#999",
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "sans-serif",
                    transition: "all 0.15s",
                  }}
                >
                  {selectedTopics.length === TOPICS.length ? "Deselect all" : "Select all"}
                </button>
              </div>
            </div>

            {/* Time range selector */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10, fontFamily: "sans-serif" }}>
                Time Range
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {[
                  { id: "day", label: "Last 24 Hours" },
                  { id: "week", label: "Past Week" },
                  { id: "month", label: "Past Month" },
                ].map((r) => {
                  const active = timeRange === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setTimeRange(r.id)}
                      style={{
                        padding: "7px 18px",
                        borderRadius: 24,
                        border: `1.5px solid ${active ? "#BF5700" : "#ddd"}`,
                        background: active ? "#BF5700" : "white",
                        color: active ? "white" : "#666",
                        fontSize: 13,
                        fontWeight: active ? 700 : 500,
                        cursor: "pointer",
                        transition: "all 0.15s",
                        fontFamily: "sans-serif",
                      }}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Run button + article filter */}
            <div
              style={{
                display: "flex",
                gap: 12,
                alignItems: "center",
                marginBottom: 24,
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={fetchDigest}
                disabled={loading || selectedTopics.length === 0}
                style={{
                  padding: "11px 28px",
                  borderRadius: 10,
                  border: "none",
                  background: loading || selectedTopics.length === 0 ? "#ccc" : "#BF5700",
                  color: "white",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: loading || selectedTopics.length === 0 ? "not-allowed" : "pointer",
                  letterSpacing: "0.02em",
                  transition: "background 0.15s",
                }}
              >
                {loading ? "Searching…" : `🔍 Run Digest — ${timeRange === "day" ? "Last 24 hrs" : timeRange === "week" ? "Past Week" : "Past Month"}${selectedTopics.length < TOPICS.length ? ` · ${selectedTopics.length} topic${selectedTopics.length !== 1 ? "s" : ""}` : ""}`}
              </button>

              {articles.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "#aaa", fontFamily: "sans-serif" }}>Filter results:</span>
                  <button
                    onClick={() => setFilterTopic("all")}
                    style={{
                      padding: "5px 12px",
                      borderRadius: 16,
                      border: `1.5px solid ${filterTopic === "all" ? "#BF5700" : "#e0e0e0"}`,
                      background: filterTopic === "all" ? "#BF570012" : "white",
                      color: filterTopic === "all" ? "#BF5700" : "#888",
                      fontSize: 12,
                      fontWeight: filterTopic === "all" ? 700 : 500,
                      cursor: "pointer",
                      fontFamily: "sans-serif",
                      transition: "all 0.12s",
                    }}
                  >
                    All ({articles.length})
                  </button>
                  {TOPICS.filter((t) => articles.some((a) => a.topic === t.id)).map((t) => {
                    const count = articles.filter((a) => a.topic === t.id).length;
                    const active = filterTopic === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setFilterTopic(active ? "all" : t.id)}
                        style={{
                          padding: "5px 12px",
                          borderRadius: 16,
                          border: `1.5px solid ${active ? t.color : "#e0e0e0"}`,
                          background: active ? t.color + "12" : "white",
                          color: active ? t.color : "#888",
                          fontSize: 12,
                          fontWeight: active ? 700 : 500,
                          cursor: "pointer",
                          fontFamily: "sans-serif",
                          transition: "all 0.12s",
                          display: "flex",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        {t.icon} {t.label.split(" ").slice(0, 2).join(" ")} ({count})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {error && (
              <div
                style={{
                  padding: "12px 16px",
                  background: "#fff3f0",
                  border: "1px solid #ffccc7",
                  borderRadius: 8,
                  color: "#cc2200",
                  fontSize: 13,
                  marginBottom: 20,
                }}
              >
                {error}
              </div>
            )}

            {loading && <LoadingSpinner />}

            {!loading && articles.length === 0 && (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "#fafafa",
                  borderRadius: 12,
                  border: "1px dashed #ddd",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>📋</div>
                <h3 style={{ margin: "0 0 8px", color: "#444", fontWeight: 600 }}>No articles yet</h3>
                <p style={{ margin: 0, color: "#888", fontSize: 14 }}>
                  Click "Run Daily Digest" to search for the latest APP education literature
                </p>
              </div>
            )}

            {filteredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onSave={handleSave}
                onRate={handleRate}
                onNote={handleNote}
                isSaved={isSaved(article.id)}
              />
            ))}
          </div>
        )}

        {/* SAVED TAB */}
        {activeTab === "saved" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "#222" }}>
                Saved Articles ({savedArticles.length})
              </h2>
              <button
                onClick={uploadToDrive}
                disabled={savedArticles.length === 0 || (driveStatus && driveStatus.type === "loading")}
                style={{
                  padding: "9px 22px",
                  borderRadius: 9,
                  border: "none",
                  background: savedArticles.length === 0 ? "#ccc" : "#003f7f",
                  color: "white",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: savedArticles.length === 0 ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                📁 Upload to Google Drive
              </button>
            </div>

            {driveStatus && (
              <div
                style={{
                  padding: "12px 16px",
                  borderRadius: 8,
                  marginBottom: 16,
                  fontSize: 13,
                  background:
                    driveStatus.type === "success"
                      ? "#f0fff4"
                      : driveStatus.type === "error"
                      ? "#fff3f0"
                      : "#f5f5ff",
                  border: `1px solid ${
                    driveStatus.type === "success"
                      ? "#b7f5d4"
                      : driveStatus.type === "error"
                      ? "#ffccc7"
                      : "#d0d0ff"
                  }`,
                  color:
                    driveStatus.type === "success"
                      ? "#005a2b"
                      : driveStatus.type === "error"
                      ? "#cc2200"
                      : "#333",
                }}
              >
                {driveStatus.msg}
              </div>
            )}

            {savedArticles.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "#fafafa",
                  borderRadius: 12,
                  border: "1px dashed #ddd",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 12 }}>🔖</div>
                <h3 style={{ margin: "0 0 8px", color: "#444", fontWeight: 600 }}>No saved articles</h3>
                <p style={{ margin: 0, color: "#888", fontSize: 14 }}>
                  Save articles from the digest using the "+ Save" button
                </p>
              </div>
            ) : (
              savedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onSave={handleSave}
                  onRate={handleRate}
                  onNote={handleNote}
                  isSaved={true}
                />
              ))
            )}
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && (
          <div>
            <h2 style={{ margin: "0 0 6px", fontSize: 17, fontWeight: 600, color: "#222" }}>
              Search Settings
            </h2>
            <p style={{ margin: "0 0 20px", fontSize: 13, color: "#999", fontFamily: "sans-serif" }}>
              Topic toggles live on the Digest tab. Use the options below for additional search refinement.
            </p>

            <div
              style={{
                background: "white",
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                padding: "20px 24px",
                marginBottom: 16,
              }}
            >
              <h3 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Custom Search Terms
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: 13, color: "#888" }}>
                Add additional keywords, journals, or author names to include in this session's search.
              </p>
              <textarea
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                placeholder="e.g. pediatric cardiac critical care, CICU, simulation, NAPNAP..."
                style={{
                  width: "100%",
                  minHeight: 72,
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: "1px solid #ddd",
                  fontSize: 13,
                  color: "#333",
                  resize: "vertical",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div
              style={{
                background: "white",
                border: "1px solid #e5e5e5",
                borderRadius: 12,
                padding: "20px 24px",
              }}
            >
              <h3 style={{ margin: "0 0 10px", fontSize: 14, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Target Publication Journals
              </h3>
              <p style={{ margin: "0 0 10px", fontSize: 13, color: "#888" }}>
                These journals are used to generate publication opportunity suggestions for your work.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {PUBLICATION_TARGETS.map((j) => (
                  <Badge key={j} text={j} color="#003f7f" />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}