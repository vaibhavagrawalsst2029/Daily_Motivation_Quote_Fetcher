import { useState, useEffect } from "react";

const SunIcon = () => (
    <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
    >
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

const HeartIcon = ({ filled }) => (
    <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
    >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
);

const RefreshIcon = () => (
    <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
    >
        <polyline points="23 4 23 10 17 10" />
        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
    </svg>
);

const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
};

export default function MotivationDashboard() {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [likedQuotes, setLikedQuotes] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("likedQuotes") || "[]");
        } catch {
            return [];
        }
    });
    const [showLiked, setShowLiked] = useState(false);
    const [animKey, setAnimKey] = useState(0);

    const isLiked = quote ? likedQuotes.some((q) => q._id === quote._id) : false;

    // ✅ API: https://dummyjson.com/quotes/:id (free, no key, CORS-friendly)
    const fetchQuote = async () => {
        setLoading(true);
        setError(null);
        try {
            const randomId = Math.floor(Math.random() * 100) + 1;
            const res = await fetch(`https://dummyjson.com/quotes/${randomId}`);
            if (!res.ok) throw new Error("Bad response");
            const data = await res.json();
            setQuote({
                _id: String(data.id),
                content: data.quote,
                author: data.author,
                tags: [],
            });
            setAnimKey((k) => k + 1);
        } catch {
            setError("Couldn't fetch a quote. Check your connection and try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    useEffect(() => {
        localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
    }, [likedQuotes]);

    const toggleLike = () => {
        if (!quote) return;
        setLikedQuotes((prev) =>
            prev.some((q) => q._id === quote._id)
                ? prev.filter((q) => q._id !== quote._id)
                : [...prev, quote],
        );
    };

    const removeLiked = (id) =>
        setLikedQuotes((prev) => prev.filter((q) => q._id !== id));

    return (
        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #fdf6ec 0%, #fce8d5 40%, #f5d9c8 100%)",
                fontFamily: "'Georgia', 'Times New Roman', serif",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "40px 20px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <div
                style={{
                    position: "fixed",
                    top: "-120px",
                    right: "-120px",
                    width: "400px",
                    height: "400px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(255,180,100,0.18) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />
            <div
                style={{
                    position: "fixed",
                    bottom: "-80px",
                    left: "-80px",
                    width: "300px",
                    height: "300px",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(255,140,80,0.14) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <header style={{ textAlign: "center", marginBottom: "48px" }}>
                <div
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "12px",
                        color: "#c2622b",
                        marginBottom: "8px",
                    }}
                >
                    <SunIcon />
                    <span
                        style={{
                            fontSize: "13px",
                            letterSpacing: "0.18em",
                            fontFamily: "sans-serif",
                            textTransform: "uppercase",
                            fontWeight: 600,
                        }}
                    >
                        {getGreeting()}
                    </span>
                    <SunIcon />
                </div>
                <h1
                    style={{
                        fontSize: "clamp(2rem, 5vw, 3.2rem)",
                        fontWeight: "400",
                        color: "#3b1e0a",
                        margin: 0,
                        letterSpacing: "-0.01em",
                        lineHeight: 1.1,
                    }}
                >
                    Daily Motivation
                </h1>
                <p
                    style={{
                        color: "#9b6a4a",
                        fontFamily: "sans-serif",
                        fontSize: "14px",
                        marginTop: "8px",
                        letterSpacing: "0.04em",
                    }}
                >
                    {new Date().toLocaleDateString("en-IN", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                    })}
                </p>
            </header>

            <div
                style={{
                    background: "rgba(255,255,255,0.72)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "24px",
                    boxShadow:
                        "0 8px 48px rgba(160,80,20,0.13), 0 2px 8px rgba(160,80,20,0.08)",
                    padding: "clamp(32px, 6vw, 56px)",
                    maxWidth: "680px",
                    width: "100%",
                    marginBottom: "28px",
                    border: "1px solid rgba(200,130,80,0.18)",
                    position: "relative",
                }}
            >
                <div
                    onClick={() => likedQuotes.length > 0 && setShowLiked((s) => !s)}
                    style={{
                        position: "absolute",
                        top: "20px",
                        right: "20px",
                        background:
                            likedQuotes.length > 0 ? "#c2622b" : "rgba(200,130,80,0.15)",
                        color: likedQuotes.length > 0 ? "#fff" : "#9b6a4a",
                        borderRadius: "999px",
                        padding: "4px 14px",
                        fontSize: "13px",
                        fontFamily: "sans-serif",
                        fontWeight: 600,
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        transition: "all 0.3s",
                        cursor: likedQuotes.length > 0 ? "pointer" : "default",
                    }}
                >
                    <HeartIcon filled={likedQuotes.length > 0} />
                    {likedQuotes.length} {likedQuotes.length === 1 ? "like" : "likes"}
                </div>

                <div
                    key={animKey}
                    style={{
                        animation: "fadeSlideIn 0.5s ease forwards",
                        minHeight: "160px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                    }}
                >
                    {loading ? (
                        <div style={{ textAlign: "center", padding: "40px 0" }}>
                            <div
                                style={{
                                    width: "40px",
                                    height: "40px",
                                    borderRadius: "50%",
                                    border: "3px solid rgba(194,98,43,0.2)",
                                    borderTop: "3px solid #c2622b",
                                    margin: "0 auto 16px",
                                    animation: "spin 0.9s linear infinite",
                                }}
                            />
                            <p
                                style={{
                                    color: "#9b6a4a",
                                    fontFamily: "sans-serif",
                                    fontSize: "15px",
                                }}
                            >
                                Fetching your quote…
                            </p>
                        </div>
                    ) : error ? (
                        <div style={{ textAlign: "center", padding: "40px 0" }}>
                            <p
                                style={{
                                    color: "#c0392b",
                                    fontFamily: "sans-serif",
                                    fontSize: "15px",
                                    marginBottom: "16px",
                                }}
                            >
                                {error}
                            </p>
                            <button
                                onClick={fetchQuote}
                                style={{
                                    background: "#c2622b",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "10px",
                                    padding: "10px 24px",
                                    fontFamily: "sans-serif",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    fontSize: "14px",
                                }}
                            >
                                Try Again
                            </button>
                        </div>
                    ) : quote ? (
                        <>
                            <div
                                style={{
                                    fontSize: "72px",
                                    color: "rgba(194,98,43,0.18)",
                                    lineHeight: 0.8,
                                    marginBottom: "16px",
                                }}
                            >
                                "
                            </div>
                            <p
                                style={{
                                    fontSize: "clamp(1.15rem, 3vw, 1.45rem)",
                                    color: "#3b1e0a",
                                    lineHeight: 1.7,
                                    margin: "0 0 24px",
                                    fontStyle: "italic",
                                }}
                            >
                                {quote.content}
                            </p>
                            <p
                                style={{
                                    fontSize: "14px",
                                    color: "#c2622b",
                                    fontFamily: "sans-serif",
                                    letterSpacing: "0.06em",
                                    fontWeight: 600,
                                    margin: 0,
                                }}
                            >
                                — {quote.author}
                            </p>
                        </>
                    ) : null}
                </div>

                <div style={{ display: "flex", gap: "12px", marginTop: "32px" }}>
                    <button
                        onClick={fetchQuote}
                        disabled={loading}
                        style={{
                            flex: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            background: loading ? "rgba(194,98,43,0.4)" : "#c2622b",
                            color: "#fff",
                            border: "none",
                            borderRadius: "12px",
                            padding: "14px 24px",
                            fontSize: "15px",
                            fontFamily: "sans-serif",
                            fontWeight: 600,
                            cursor: loading ? "not-allowed" : "pointer",
                            transition: "background 0.2s",
                            letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) => {
                            if (!loading) e.currentTarget.style.background = "#a84e20";
                        }}
                        onMouseLeave={(e) => {
                            if (!loading) e.currentTarget.style.background = "#c2622b";
                        }}
                    >
                        <RefreshIcon /> New Quote
                    </button>

                    <button
                        onClick={toggleLike}
                        disabled={!quote || loading}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "8px",
                            background: isLiked ? "rgba(194,98,43,0.12)" : "transparent",
                            color: isLiked ? "#c2622b" : "#9b6a4a",
                            border: `2px solid ${isLiked ? "#c2622b" : "rgba(200,130,80,0.35)"}`,
                            borderRadius: "12px",
                            padding: "14px 24px",
                            fontSize: "15px",
                            fontFamily: "sans-serif",
                            fontWeight: 600,
                            cursor: !quote || loading ? "not-allowed" : "pointer",
                            transition: "all 0.2s",
                            letterSpacing: "0.02em",
                            whiteSpace: "nowrap",
                        }}
                    >
                        <HeartIcon filled={isLiked} />
                        {isLiked ? "Liked" : "Like"}
                    </button>
                </div>
            </div>

            {showLiked && likedQuotes.length > 0 && (
                <div
                    style={{
                        maxWidth: "680px",
                        width: "100%",
                        background: "rgba(255,255,255,0.65)",
                        backdropFilter: "blur(12px)",
                        borderRadius: "20px",
                        border: "1px solid rgba(200,130,80,0.18)",
                        overflow: "hidden",
                        boxShadow: "0 4px 24px rgba(160,80,20,0.10)",
                        animation: "fadeSlideIn 0.35s ease forwards",
                        marginBottom: "16px",
                    }}
                >
                    <div
                        style={{
                            padding: "20px 28px",
                            borderBottom: "1px solid rgba(200,130,80,0.15)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <h2
                            style={{
                                margin: 0,
                                fontSize: "17px",
                                color: "#3b1e0a",
                                fontWeight: "600",
                                fontFamily: "sans-serif",
                            }}
                        >
                            ❤️ Liked Quotes ({likedQuotes.length})
                        </h2>
                        <button
                            onClick={() => setShowLiked(false)}
                            style={{
                                background: "none",
                                border: "none",
                                cursor: "pointer",
                                color: "#9b6a4a",
                                fontSize: "22px",
                                lineHeight: 1,
                                padding: "0 4px",
                            }}
                        >
                            ×
                        </button>
                    </div>
                    <div
                        style={{ maxHeight: "360px", overflowY: "auto", padding: "12px 0" }}
                    >
                        {likedQuotes.map((q, i) => (
                            <div
                                key={q._id}
                                style={{
                                    padding: "16px 28px",
                                    borderBottom:
                                        i < likedQuotes.length - 1
                                            ? "1px solid rgba(200,130,80,0.1)"
                                            : "none",
                                    display: "flex",
                                    gap: "16px",
                                    alignItems: "flex-start",
                                }}
                            >
                                <span
                                    style={{
                                        color: "rgba(194,98,43,0.35)",
                                        fontSize: "28px",
                                        lineHeight: 1,
                                        marginTop: "-2px",
                                        fontFamily: "Georgia, serif",
                                    }}
                                >
                                    "
                                </span>
                                <div style={{ flex: 1 }}>
                                    <p
                                        style={{
                                            margin: "0 0 6px",
                                            fontSize: "14px",
                                            color: "#3b1e0a",
                                            lineHeight: 1.6,
                                            fontStyle: "italic",
                                        }}
                                    >
                                        {q.content}
                                    </p>
                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: "12px",
                                            color: "#c2622b",
                                            fontFamily: "sans-serif",
                                            fontWeight: 600,
                                        }}
                                    >
                                        — {q.author}
                                    </p>
                                </div>
                                <button
                                    onClick={() => removeLiked(q._id)}
                                    style={{
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        color: "#c0392b",
                                        fontSize: "18px",
                                        padding: "0",
                                        lineHeight: 1,
                                        opacity: 0.6,
                                        flexShrink: 0,
                                    }}
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {likedQuotes.length > 0 && !showLiked && (
                <button
                    onClick={() => setShowLiked(true)}
                    style={{
                        background: "none",
                        border: "1px solid rgba(194,98,43,0.3)",
                        borderRadius: "10px",
                        color: "#c2622b",
                        fontFamily: "sans-serif",
                        fontSize: "13px",
                        padding: "8px 20px",
                        cursor: "pointer",
                        letterSpacing: "0.04em",
                    }}
                >
                    Show all {likedQuotes.length} liked quote
                    {likedQuotes.length !== 1 ? "s" : ""}
                </button>
            )}

            <style>{`
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(194,98,43,0.25); border-radius: 99px; }
      `}</style>
        </div>
    );
}
