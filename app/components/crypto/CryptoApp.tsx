'use client';

import { useId, useRef, useState, useEffect } from "react";
import { LEVELS, PSYCH_QUESTIONS, FAQS, generateCandles } from "./lib/data";
import type { Candle, FAQ, Flashcard, Level, QuizQuestion } from "./lib/data";
import { T, css } from "./lib/theme";

type TradeHistoryItem = {
  type: "BUY" | "SELL";
  qty: number;
  price: string;
  time: string;
};

type View = "home" | "level" | "simulator" | "psych" | "faq" | "cert";

function XPBar({ xp, maxXp = 1400 }: { xp: number; maxXp?: number }) {
  const pct = Math.min(100, (xp / maxXp) * 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ ...css.mono, fontSize: 12, color: T.gold }}>{xp} XP</span>
      <div style={{ flex: 1, height: 6, background: T.border, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${T.gold}, #ff9500)`, borderRadius: 3, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: `${color}22`, color, border: `1px solid ${color}44`, borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5 }}>{label}</span>
  );
}

function GlowCard({ children, style = {}, glow = T.gold }: { children: React.ReactNode; style?: React.CSSProperties; glow?: string }) {
  return (
    <div style={{ ...css.card, boxShadow: `0 0 0 1px ${T.border}, 0 4px 24px ${glow}18`, transition: "box-shadow 0.2s", ...style }}>{children}</div>
  );
}

function CandlestickDemo() {
  const [candles] = useState(() => generateCandles(24));
  const [hover, setHover] = useState<number | null>(null);
  const W = 560;
  const H = 200;
  const PAD = 10;
  const prices = candles.flatMap((c: Candle) => [c.high, c.low]);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const scaleY = (p: number) => H - PAD - ((p - minP) / (maxP - minP)) * (H - PAD * 2);
  const candleW = (W - PAD * 2) / candles.length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ ...css.syne, fontSize: 13, fontWeight: 700, color: T.gold }}>BTC/USDT — Interactive Candlestick Demo</span>
        {hover !== null && (
          <div style={{ ...css.mono, fontSize: 11, color: T.text, display: "flex", gap: 12 }}>
            <span style={{ color: T.muted }}>O</span><span>{candles[hover].open.toFixed(0)}</span>
            <span style={{ color: T.green }}>H</span><span>{candles[hover].high.toFixed(0)}</span>
            <span style={{ color: T.red }}>L</span><span>{candles[hover].low.toFixed(0)}</span>
            <span style={{ color: T.gold }}>C</span><span>{candles[hover].close.toFixed(0)}</span>
          </div>
        )}
      </div>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0a0f1e", borderRadius: 8, border: `1px solid ${T.border}`, cursor: "crosshair" }}>
        {candles.map((c: Candle, i: number) => {
          const x = PAD + i * candleW + candleW / 2;
          const isGreen = c.close >= c.open;
          const col = isGreen ? T.green : T.red;
          const bodyTop = scaleY(Math.max(c.open, c.close));
          const bodyBot = scaleY(Math.min(c.open, c.close));
          const bodyH = Math.max(1, bodyBot - bodyTop);
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <line x1={x} y1={scaleY(c.high)} x2={x} y2={scaleY(c.low)} stroke={col} strokeWidth={1} opacity={0.7} />
              <rect x={x - candleW * 0.35} y={bodyTop} width={candleW * 0.7} height={bodyH} fill={col} opacity={hover === i ? 1 : 0.85} rx={1} />
            </g>
          );
        })}
        <text x={PAD} y={H - 2} fill={T.muted} fontSize={9} fontFamily="JetBrains Mono">{minP.toFixed(0)}</text>
        <text x={PAD} y={14} fill={T.muted} fontSize={9} fontFamily="JetBrains Mono">{maxP.toFixed(0)}</text>
      </svg>
      <p style={{ fontSize: 11, color: T.muted, marginTop: 6 }}>Hover over candles to see OHLC data. Green = close &gt; open. Red = close &lt; open.</p>
    </div>
  );
}

function MiniPriceChart({ points }: { points: { p: number; t: number }[] }) {
  const W = 820;
  const H = 120;
  const PAD = 8;
  const prices = points.map((point) => point.p);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = Math.max(1, max - min);
  const xStep = (W - PAD * 2) / Math.max(1, points.length - 1);
  const line = points.map((point, index: number) => {
    const x = PAD + index * xStep;
    const y = H - PAD - ((point.p - min) / span) * (H - PAD * 2);
    return `${x},${y}`;
  }).join(" ");
  const area = `${PAD},${H - PAD} ${line} ${W - PAD},${H - PAD}`;
  return (
    <div style={{ height: 120 }}>
      <svg width="100%" height="120" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0a0f1e", borderRadius: 8, border: `1px solid ${T.border}` }}>
        <defs>
          <linearGradient id="miniPriceGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={T.gold} stopOpacity={0.32} />
            <stop offset="95%" stopColor={T.gold} stopOpacity={0} />
          </linearGradient>
        </defs>
        <polygon points={area} fill="url(#miniPriceGradient)" />
        <polyline points={line} fill="none" stroke={T.gold} strokeWidth="2" />
      </svg>
    </div>
  );
}

function PaperTrader() {
  const [price, setPrice] = useState(92450);
  const [usdt, setUsdt] = useState(10000);
  const [btc, setBtc] = useState(0);
  const [amount, setAmount] = useState("");
  const [history, setHistory] = useState<TradeHistoryItem[]>([]);
  const [priceHistory, setPriceHistory] = useState([{ p: 92450, t: 0 }]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setPrice((p) => {
        const change = (Math.random() - 0.498) * p * 0.004;
        const np = Math.max(60000, p + change);
        setPriceHistory((h) => [...h.slice(-60), { p: np, t: Date.now() }]);
        return np;
      });
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const totalValue = usdt + btc * price;
  const pnl = totalValue - 10000;
  const pnlPct = (pnl / 10000) * 100;

  const buy = () => {
    const qty = parseFloat(amount);
    if (!qty || qty <= 0) return setMsg("Enter a valid amount");
    const cost = qty * price;
    if (cost > usdt) return setMsg("Insufficient USDT");
    setUsdt((u) => u - cost);
    setBtc((b) => b + qty);
    setHistory((h) => [{ type: "BUY", qty, price: price.toFixed(2), time: new Date().toLocaleTimeString() }, ...h.slice(0, 9)]);
    setMsg(`✓ Bought ${qty} BTC at $${price.toFixed(2)}`);
    setAmount("");
  };

  const sell = () => {
    const qty = parseFloat(amount);
    if (!qty || qty <= 0) return setMsg("Enter a valid amount");
    if (qty > btc) return setMsg("Insufficient BTC");
    const proceeds = qty * price;
    setBtc((b) => b - qty);
    setUsdt((u) => u + proceeds);
    setHistory((h) => [{ type: "SELL", qty, price: price.toFixed(2), time: new Date().toLocaleTimeString() }, ...h.slice(0, 9)]);
    setMsg(`✓ Sold ${qty} BTC at $${price.toFixed(2)}`);
    setAmount("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ ...css.syne, fontSize: 12, color: T.muted, letterSpacing: 2, textTransform: "uppercase" }}>BTC/USDT LIVE</div>
          <div style={{ ...css.mono, fontSize: 32, fontWeight: 700, color: T.text }}>${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[["Portfolio", `$${totalValue.toFixed(2)}`], ["USDT", `${usdt.toFixed(2)}`], ["BTC", `${btc.toFixed(6)}`]].map(([label, val]) => (
            <div key={label} style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: T.muted }}>{label}</div>
              <div style={{ ...css.mono, fontSize: 14, fontWeight: 700, color: T.text }}>{val}</div>
            </div>
          ))}
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: T.muted }}>P&amp;L</div>
            <div style={{ ...css.mono, fontSize: 14, fontWeight: 700, color: pnl >= 0 ? T.green : T.red }}>
              {pnl >= 0 ? "+" : ""}{pnl.toFixed(2)} ({pnlPct.toFixed(2)}%)
            </div>
          </div>
        </div>
      </div>
      <MiniPriceChart points={priceHistory} />
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="BTC amount (e.g. 0.01)" style={{ flex: 1, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, color: T.text, padding: "10px 14px", fontFamily: "'JetBrains Mono', monospace", fontSize: 14, outline: "none" }} />
        <button onClick={buy} style={{ ...css.btn, background: T.green, padding: "10px 18px" }}>BUY</button>
        <button onClick={sell} style={{ ...css.btn, background: T.red, padding: "10px 16px" }}>SELL</button>
      </div>
      {msg && <div style={{ ...css.mono, fontSize: 12, color: T.gold, padding: "6px 10px", background: "rgba(240,180,41,0.08)", borderRadius: 6, border: `1px solid ${T.border}` }}>{msg}</div>}
      {history.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: T.muted, marginBottom: 6, letterSpacing: 1 }}>TRADE HISTORY</div>
          {history.map((t, i: number) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: `1px solid ${T.border}22`, ...css.mono, fontSize: 11 }}>
              <span style={{ color: t.type === "BUY" ? T.green : T.red, fontWeight: 700 }}>{t.type}</span>
              <span>{t.qty} BTC</span>
              <span style={{ color: T.muted }}>@ ${t.price}</span>
              <span style={{ color: T.muted }}>{t.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Flashcards({ cards }: { cards: Flashcard[] }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const next = (mark: boolean) => {
    if (mark) setKnown((s) => new Set([...s, idx]));
    setFlipped(false);
    setTimeout(() => setIdx((i) => (i + 1) % cards.length), 150);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ fontSize: 12, color: T.muted }}>{known.size} / {cards.length} known</div>
      <div onClick={() => setFlipped(!flipped)} style={{ width: "100%", minHeight: 160, background: flipped ? "rgba(240,180,41,0.08)" : T.surface, border: `1px solid ${flipped ? T.gold : T.border}`, borderRadius: 12, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 28, cursor: "pointer", transition: "all 0.3s", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: T.muted, letterSpacing: 2, marginBottom: 12 }}>{flipped ? "ANSWER" : "QUESTION"} — Tap to flip</div>
        <div style={{ ...css.syne, fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{flipped ? cards[idx].a : cards[idx].q}</div>
      </div>
      {flipped ? (
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => next(false)} style={{ ...css.btnGhost, borderColor: T.red, color: T.red }}>Need Practice</button>
          <button onClick={() => next(true)} style={{ ...css.btnGhost, borderColor: T.green, color: T.green }}>Got It ✓</button>
        </div>
      ) : (
        <button onClick={() => setFlipped(true)} style={css.btn}>Reveal Answer</button>
      )}
    </div>
  );
}

function Quiz({ questions, onComplete }: { questions: QuizQuestion[]; onComplete?: (score: number, total: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const submit = () => {
    const correct = selected === questions[idx].ans;
    const newScore = score + (correct ? 1 : 0);
    if (idx + 1 >= questions.length) {
      setScore(newScore);
      setDone(true);
      if (onComplete) onComplete(newScore, questions.length);
    } else {
      setScore(newScore);
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };
  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return <div style={{ textAlign: "center", padding: 20 }}><div style={{ fontSize: 48, marginBottom: 8 }}>{pct >= 80 ? "🏆" : pct >= 60 ? "📈" : "📚"}</div><div style={{ ...css.syne, fontSize: 24, fontWeight: 800 }}>{score} / {questions.length}</div></div>;
  }
  const q = questions[idx];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ ...css.syne, fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{q.q}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.options.map((opt: string, i: number) => (
          <div key={i} onClick={() => setSelected(i)} style={{ padding: "12px 16px", borderRadius: 8, cursor: "pointer", border: `1px solid ${selected === i ? T.gold : T.border}`, background: selected === i ? "rgba(240,180,41,0.1)" : T.surface }}>{opt}</div>
        ))}
      </div>
      <button onClick={submit} disabled={selected === null} style={{ ...css.btn, opacity: selected === null ? 0.4 : 1 }}>{idx + 1 >= questions.length ? "Submit Quiz" : "Next Question →"}</button>
    </div>
  );
}

function PsychAssessment({ onComplete }: { onComplete?: (score: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const next = () => {
    const pts = PSYCH_QUESTIONS[idx].scores[selected as number];
    const newAnswers = [...answers, pts];
    if (idx + 1 >= PSYCH_QUESTIONS.length) {
      const total = newAnswers.reduce((a, b) => a + b, 0);
      setScore(total);
      setDone(true);
      if (onComplete) onComplete(total);
    } else {
      setAnswers(newAnswers);
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };
  if (done) {
    return <div style={{ padding: 20, textAlign: "center" }}><div style={{ fontSize: 48, marginBottom: 8 }}>🧠</div><div style={{ ...css.syne, fontSize: 22, fontWeight: 800 }}>Score: {score}</div></div>;
  }
  const q = PSYCH_QUESTIONS[idx];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ ...css.syne, fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{q.q}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.options.map((opt: string, i: number) => (
          <div key={i} onClick={() => setSelected(i)} style={{ padding: "12px 16px", borderRadius: 8, cursor: "pointer", border: `1px solid ${selected === i ? "#a78bfa" : T.border}`, background: selected === i ? "rgba(167,139,250,0.1)" : T.surface }}>{opt}</div>
        ))}
      </div>
      <button onClick={next} disabled={selected === null} style={{ ...css.btn, opacity: selected === null ? 0.4 : 1 }}>{idx + 1 >= PSYCH_QUESTIONS.length ? "Get My Assessment" : "Next →"}</button>
    </div>
  );
}

function Certificate({ name, completedLevels, xp, certificateId }: { name: string; completedLevels: number; xp: number; certificateId: string }) {
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  return (
    <div style={{ background: "linear-gradient(135deg, #0a0e1a 0%, #0d1526 50%, #0a1020 100%)", border: `2px solid ${T.gold}`, borderRadius: 16, padding: 40, textAlign: "center" }}>
      <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
      <div style={{ ...css.syne, fontSize: 11, letterSpacing: 4, color: T.gold, textTransform: "uppercase", marginBottom: 8 }}>Certificate of Completion</div>
      <div style={{ ...css.syne, fontSize: 32, fontWeight: 800, marginBottom: 16 }}>{name || "Your Name"}</div>
      <div style={{ ...css.syne, fontSize: 14, color: T.muted, lineHeight: 1.8, marginBottom: 24 }}>
        has successfully completed<br />
        <span style={{ color: T.text, fontWeight: 700 }}>The Complete Crypto &amp; Binance Mastery Course</span><br />
        earning <span style={{ color: T.gold, fontWeight: 700 }}>{xp} XP</span> across {completedLevels} levels
      </div>
      <div style={{ ...css.mono, fontSize: 10, color: T.gold }}>CERT ID: {certificateId} · Issued by Fozan Ahmed</div>
      <div style={{ fontSize: 11, color: T.muted }}>{date}</div>
    </div>
  );
}

const NAV_ITEMS: { id: View; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "simulator", label: "Paper Trade" },
  { id: "psych", label: "Psychology" },
  { id: "faq", label: "FAQ" },
  { id: "cert", label: "Certificate" },
];

function Navbar({ view, setView, xp }: { view: View; setView: (view: View) => void; xp: number }) {
  return (
    <nav style={{ background: `${T.surface}ee`, borderBottom: `1px solid ${T.border}`, padding: "8px 16px", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div onClick={() => setView("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>₿</span><span style={{ ...css.syne, fontSize: 14, fontWeight: 800, color: T.gold }}>CryptoMastery</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {NAV_ITEMS.map((item) => (
            <button key={item.id} onClick={() => setView(item.id)} style={{ background: view === item.id ? "rgba(240,180,41,0.1)" : "transparent", color: view === item.id ? T.gold : T.muted, border: "1px solid transparent", borderRadius: 6, padding: "5px 10px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{item.label}</button>
          ))}
          <div style={{ ...css.mono, fontSize: 11, color: T.gold, padding: "4px 10px", background: "rgba(240,180,41,0.08)", borderRadius: 6, marginLeft: 4 }}>{xp} XP</div>
        </div>
      </div>
    </nav>
  );
}

export default function CryptoApp() {
  const [view, setView] = useState<View>("home");
  const [activeLevel, setActiveLevel] = useState<Level | null>(null);
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [tab, setTab] = useState("lessons");
  const [xp, setXp] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [completedQuizzes, setCompletedQuizzes] = useState<Set<number>>(new Set());
  const [completedLevels, setCompletedLevels] = useState<Set<number>>(new Set());
  const [studentName, setStudentName] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const rawId = useId();
  const certificateId = `FA-${rawId.replace(/[:]/g, "").toUpperCase()}`;
  const certificateRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const existing = document.querySelector('link[data-fonts="cm-fonts"]');
    if (existing) return;
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@300;400;500&display=swap";
    link.rel = "stylesheet";
    link.setAttribute("data-fonts", "cm-fonts");
    document.head.appendChild(link);
  }, []);

  const totalXp = LEVELS.reduce((a: number, l: Level) => a + l.xp, 0);
  const allDone = completedLevels.size >= LEVELS.length;
  const addXp = (amt: number) => setXp((x) => Math.min(totalXp, x + amt));
  const markLessonDone = (levelId: number, lessonIdx: number) => {
    const key = `${levelId}-${lessonIdx}`;
    if (!completedLessons.has(key)) {
      setCompletedLessons((s) => new Set([...s, key]));
      addXp(15);
    }
  };
  const markQuizDone = (levelId: number) => {
    if (!completedQuizzes.has(levelId)) {
      setCompletedQuizzes((s) => new Set([...s, levelId]));
      addXp(50);
    }
    const level = LEVELS.find((l: Level) => l.id === levelId);
    if (!level) return;
    const allLessons = level.lessons.every((_, i: number) => completedLessons.has(`${levelId}-${i}`));
    if (allLessons && !completedLevels.has(levelId)) {
      setCompletedLevels((s) => new Set([...s, levelId]));
      addXp(level.xp - level.lessons.length * 15 - 50);
    }
  };
  const downloadCertificate = () => {
    if (!studentName.trim()) return;
    window.print();
  };

  if (view === "home") return (
    <div style={css.app}>
      <Navbar view={view} setView={setView} xp={xp} />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 16px" }}>
        <div style={{ textAlign: "center", padding: "32px 0 40px" }}>
          <div style={{ ...css.tag, marginBottom: 16 }}>March 2026 Edition</div>
          <h1 style={{ ...css.syne, fontSize: "clamp(28px, 6vw, 52px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 12 }}>Master Crypto &amp; Binance<br />From Zero to Pro</h1>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => { setActiveLevel(LEVELS[0]); setTab("lessons"); setView("level"); }} style={css.btn}>Start Learning →</button>
            <button onClick={() => setView("simulator")} style={css.btnGhost}>Paper Trade</button>
          </div>
        </div>
        <GlowCard style={{ marginBottom: 16 }}>
          <XPBar xp={xp} maxXp={totalXp} />
        </GlowCard>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
          {LEVELS.map((level: Level) => (
            <div key={level.id} onClick={() => { setActiveLevel(level); setTab("lessons"); setActiveLessonIdx(0); setView("level"); }} style={{ ...css.card, cursor: "pointer" }}>
              <div style={{ ...css.syne, fontSize: 16, fontWeight: 700 }}>{level.title}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{level.subtitle}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (view === "level" && activeLevel) {
    const level = activeLevel;
    const lesson = level.lessons[activeLessonIdx];
    return (
      <div style={css.app}>
        <Navbar view={view} setView={setView} xp={xp} />
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>
          <GlowCard glow={level.color} style={{ marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 32 }}>{level.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
                  <Badge label={`Level ${level.id}`} color={level.color} />
                </div>
                <div style={{ ...css.syne, fontSize: 20, fontWeight: 800 }}>{level.title}</div>
              </div>
            </div>
          </GlowCard>
          <div style={{ display: "flex", gap: 4, marginBottom: 16, background: T.surface, padding: 4, borderRadius: 10, border: `1px solid ${T.border}` }}>
            {["lessons", "flashcards", "quiz"].map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "8px 0", border: "none", borderRadius: 7, background: tab === t ? level.color + "22" : "transparent", color: tab === t ? level.color : T.muted }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
            ))}
          </div>
          {tab === "lessons" && (
            <GlowCard glow={level.color}>
              <div style={{ ...css.syne, fontSize: 16, fontWeight: 700, marginBottom: 14, color: level.color }}>{lesson.title}</div>
              <div style={{ fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-line" }}>{lesson.content}</div>
              <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button onClick={() => markLessonDone(level.id, activeLessonIdx)} style={css.btn}>Mark Complete</button>
                {activeLessonIdx < level.lessons.length - 1 && <button onClick={() => setActiveLessonIdx((i) => i + 1)} style={css.btnGhost}>Next Lesson →</button>}
              </div>
            </GlowCard>
          )}
          {tab === "flashcards" && <GlowCard glow={level.color}><Flashcards cards={level.flashcards} /></GlowCard>}
          {tab === "quiz" && <GlowCard glow={level.color}><Quiz questions={level.quiz} onComplete={() => markQuizDone(level.id)} /></GlowCard>}
          {level.id === 3 && tab === "lessons" && <GlowCard glow={level.color} style={{ marginTop: 16 }}><CandlestickDemo /></GlowCard>}
        </div>
      </div>
    );
  }

  if (view === "simulator") return <div style={css.app}><Navbar view={view} setView={setView} xp={xp} /><div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}><GlowCard glow={T.gold}><PaperTrader /></GlowCard></div></div>;
  if (view === "psych") return <div style={css.app}><Navbar view={view} setView={setView} xp={xp} /><div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}><GlowCard glow="#a78bfa"><PsychAssessment onComplete={() => addXp(30)} /></GlowCard></div></div>;
  if (view === "faq") return <div style={css.app}><Navbar view={view} setView={setView} xp={xp} /><div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>{FAQS.map((faq: FAQ, i: number) => <GlowCard key={i} style={{ marginBottom: 8 }}><div onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ cursor: "pointer", ...css.syne }}>{faq.q}</div>{faqOpen === i && <div style={{ marginTop: 8, color: T.muted }}>{faq.a}</div>}</GlowCard>)}</div></div>;
  if (view === "cert") return <div style={css.app}><Navbar view={view} setView={setView} xp={xp} /><div style={{ maxWidth: 700, margin: "0 auto", padding: "20px 16px" }}><GlowCard style={{ marginBottom: 20 }}><div style={{ display: "flex", gap: 8 }}><input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Your full name" style={{ flex: 1, background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, color: T.text, padding: "10px 14px" }} /><button onClick={() => setStudentName(nameInput)} style={css.btn}>Generate</button></div></GlowCard><div ref={certificateRef}><Certificate name={studentName || "Your Name"} completedLevels={completedLevels.size} xp={xp} certificateId={certificateId} /></div><div style={{ display: "flex", justifyContent: "center", marginTop: 12 }}><button onClick={downloadCertificate} style={css.btn} disabled={!studentName.trim() || !allDone}>{allDone ? "Print / Save as PDF" : "Complete all levels to unlock download"}</button></div></div></div>;
  return null;
}
