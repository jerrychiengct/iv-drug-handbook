// IV Drug Handbook — v2.0 UI
// Emergency & Trauma Department quick reference (HSAJB · JKN Selangor · Hospital Bintulu)
// Clinical datasets live unchanged in ./data.js — this file is presentation only.
import { useState, useMemo, useEffect, useRef, useCallback, useDeferredValue } from "react";
import { DILUTION, BINTULU_ADULT, BINTULU_PAEDS, CALC_DRUGS, CAT, DRUGS } from "./data.js";
import { Icon } from "./icons.jsx";

const VERSION = "2.0";

// ─── PROTOCOL REGISTRY ────────────────────────────────────
const PROTOCOLS = {
  ed:       { label:"HSAJB — ED Infusions",     short:"ED Infusions",       data:DRUGS,         color:"#2563eb", src:"Emergency & Trauma Dept, Hospital Sultanah Aminah JB", kind:"ed" },
  dilution: { label:"JKN Selangor — Dilution",  short:"Dilution Protocol",  data:DILUTION,      color:"#0d9488", src:"Bahagian Perkhidmatan Farmasi, JKN Selangor 2017", kind:"dilution" },
  bintuluA: { label:"Bintulu ETD — Adult",      short:"Bintulu Adult",      data:BINTULU_ADULT, color:"#ea580c", src:"Emergency & Trauma Dept, Hospital Bintulu", kind:"bintuluA" },
  bintuluP: { label:"Bintulu ETD — Paediatric", short:"Bintulu Paediatric", data:BINTULU_PAEDS, color:"#16a34a", src:"Emergency & Trauma Dept, Hospital Bintulu", kind:"bintuluP" },
};
const PROTO_IDS = Object.keys(PROTOCOLS);
const keyOf = (proto, drug) => `${proto}:${drug.id}`;
const findByKey = (k) => {
  if (!k) return null;
  const [p, id] = k.split(":");
  if (!Object.prototype.hasOwnProperty.call(PROTOCOLS, p)) return null;
  const P = PROTOCOLS[p];
  const drug = P.data.find(d => String(d.id) === id);
  return drug ? { proto: p, drug } : null;
};

// ─── SMALL UTILITIES ──────────────────────────────────────
const store = {
  get(k, fallback) { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
};

// Everything read back from device storage is validated before use, so a
// corrupted or tampered value can never break the app or inject odd state.
function usePersisted(key, initial, valid = () => true) {
  const [v, setV] = useState(() => { const x = store.get(key, initial); return valid(x) ? x : initial; });
  useEffect(() => { store.set(key, v); }, [key, v]);
  return [v, setV];
}

const isKeyList = (x) => Array.isArray(x) && x.length <= 200 && x.every(k => typeof k === "string" && k.length < 40 && /^[a-zA-Z]+:[\w-]+$/.test(k));
const oneOf = (...opts) => (x) => opts.includes(x);

// Weight input: digits and a single decimal point, max 5 characters (e.g. "142.5").
export function cleanWeight(raw) {
  let v = String(raw).replace(",", ".").replace(/[^0-9.]/g, "");
  const i = v.indexOf(".");
  if (i !== -1) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, "");
  return v.slice(0, 5);
}

function useOnline() {
  const [on, setOn] = useState(() => typeof navigator === "undefined" ? true : navigator.onLine !== false);
  useEffect(() => {
    const up = () => setOn(true), down = () => setOn(false);
    window.addEventListener("online", up); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);
  return on;
}

function matches(drug, q) {
  if (!q) return true;
  const has = (s) => typeof s === "string" && s.toLowerCase().includes(q);
  return has(drug.name)
    || (drug.tags || []).some(has)
    || has(drug.brand)
    || (drug.rows || []).some(r => has(r.indication));
}

function Hl({ text, q }) {
  if (!q || !text) return text || null;
  const lower = text.toLowerCase();
  const out = [];
  let i = 0, j, n = 0;
  while ((j = lower.indexOf(q, i)) !== -1 && n < 8) {
    if (j > i) out.push(text.slice(i, j));
    out.push(<mark key={n++}>{text.slice(j, j + q.length)}</mark>);
    i = j + q.length;
  }
  out.push(text.slice(i));
  return out;
}

const cardInfo = (kind, drug) => {
  if (kind === "ed") return drug.quickDose;
  if (kind === "dilution") return drug.brand || `Diluent: ${drug.diluent}`;
  return drug.quickInfo || drug.strength || "";
};

const tint = (hex, a) => `${hex}${a}`;

// ─── THEME ────────────────────────────────────────────────
function useTheme() {
  const [pref, setPref] = usePersisted("ivdh.theme", "system", oneOf("system", "light", "dark"));
  const [sysDark, setSysDark] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return;
    const h = (e) => setSysDark(e.matches);
    mq.addEventListener?.("change", h);
    return () => mq.removeEventListener?.("change", h);
  }, []);
  const resolved = pref === "system" ? (sysDark ? "dark" : "light") : pref;
  useEffect(() => {
    document.documentElement.dataset.theme = resolved;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", resolved === "dark" ? "#060b14" : "#f2f4f8");
  }, [resolved]);
  return { pref, setPref, resolved };
}

// ─── HISTORY-AWARE NAVIGATION (Android back button works) ─
const HOME = { tab: "drugs", drug: null };
const TAB_IDS = ["drugs", "calc", "saved", "about"];
const cleanRoute = (r) => (r && TAB_IDS.includes(r.tab))
  ? { tab: r.tab, drug: (typeof r.drug === "string" && findByKey(r.drug)) ? r.drug : null }
  : HOME;
function useNav() {
  const [route, setRoute] = useState(() => cleanRoute(window.history.state?.ivdh));
  useEffect(() => {
    if (!window.history.state?.ivdh) window.history.replaceState({ ivdh: HOME }, "");
    const onPop = (e) => setRoute(cleanRoute(e.state?.ivdh));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const go = useCallback((next) => {
    window.history.pushState({ ivdh: next }, "");
    setRoute(next);
    window.scrollTo(0, 0);
  }, []);
  const back = useCallback(() => {
    if (window.history.state?.ivdh && window.history.length > 1) window.history.back();
    else { setRoute(HOME); window.history.replaceState({ ivdh: HOME }, ""); }
  }, []);
  return { route, go, back };
}

// ─── SHARED UI PIECES ─────────────────────────────────────
function TopBar({ title, onBack, right }) {
  return (
    <div className="topbar">
      <div className="topbar-row">
        {onBack && (
          <button className="back-btn" onClick={onBack} aria-label="Back">
            <Icon name="chevL" size={22} stroke={2.4} />Back
          </button>
        )}
        <div className="topbar-title">{title}</div>
        {right}
      </div>
    </div>
  );
}

function StarBtn({ on, onClick }) {
  return (
    <button className={`icon-btn ghost ${on ? "on" : ""}`} onClick={onClick} aria-pressed={on} aria-label={on ? "Remove from saved" : "Save drug"}>
      <Icon name="star" size={22} fill={on ? "currentColor" : "none"} />
    </button>
  );
}

function Card({ title, icon, tone, children }) {
  return (
    <section className={`card ${tone || ""}`}>
      {title && <div className="card-head">{icon && <Icon name={icon} size={15} />}{title}</div>}
      {children}
    </section>
  );
}

function Source({ label = "Source", children }) {
  return <div className="source"><div className="fl">{label}</div><div className="fv">{children}</div></div>;
}

function PharmacyNote() {
  return (
    <section className="card blue">
      <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
        <span className="body" style={{ marginTop:2 }}><Icon name="phone" size={18} /></span>
        <div className="body" style={{ fontSize:14 }}>
          <div style={{ fontWeight:750, marginBottom:2 }}>Need more information?</div>
          For clarification on any preparation, compatibility, or dose, please <b>call or consult your local hospital pharmacy</b>. This app is strictly a quick reference — always verify before administration.
        </div>
      </div>
    </section>
  );
}

function DrugRow({ drug, kind, q, onClick, protoBadge }) {
  const cat = CAT[drug.category] || CAT.other;
  return (
    <button className="row" onClick={onClick}>
      <span className="row-icon" style={{ background: tint(cat.c, "1f"), color: cat.c }}>{drug.name.trim().charAt(0).toUpperCase()}</span>
      <span className="row-main">
        <span className="row-title">
          <span><Hl text={drug.name} q={q} /></span>
          {drug.isPaeds && <span className="pill paeds">PAEDS</span>}
          {drug.ham && <span className="pill ham">HIGH ALERT</span>}
        </span>
        <span className="row-sub">
          {protoBadge && <b style={{ color: protoBadge.color, fontWeight:700 }}>{protoBadge.short} · </b>}
          {cardInfo(kind, drug)}
        </span>
      </span>
      <span className="row-chev"><Icon name="chevR" size={18} /></span>
    </button>
  );
}

function ProtoChips({ source, setSource, className }) {
  return (
        <div className={`scroller ${className}`} role="tablist" aria-label="Protocol">
          {PROTO_IDS.map(id => {
            const p = PROTOCOLS[id];
            const active = id === source;
            return (
              <button key={id} role="tab" aria-selected={active} className={`proto-chip ${active ? "active" : ""}`}
                style={active ? { background: p.color } : undefined}
                onClick={() => setSource(id)}>
                <span className="dot" style={{ background: active ? "#fff" : p.color }} />
                {p.short}<span className="count">{p.data.length}</span>
              </button>
            );
          })}
        </div>
  );
}

// ─── HOME / DRUG LIST ─────────────────────────────────────
function Home({ source, setSource, search, setSearch, activeCat, setActiveCat, openDrug, theme }) {
  const proto = PROTOCOLS[source];
  const dataset = proto.data;
  const deferred = useDeferredValue(search);
  const q = deferred.toLowerCase().trim().slice(0, 60);
  const online = useOnline();
  const stickyRef = useRef(null);
  const [stickyH, setStickyH] = useState(0);

  useEffect(() => {
    if (!stickyRef.current || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([e]) => setStickyH(e.target.getBoundingClientRect().height));
    ro.observe(stickyRef.current);
    return () => ro.disconnect();
  }, []);

  const filtered = useMemo(() => dataset
    .filter(d => matches(d, q) && (activeCat === "all" || d.category === activeCat))
    .sort((a, b) => a.name.localeCompare(b.name)), [dataset, q, activeCat]);

  const elsewhere = useMemo(() => {
    if (!q) return [];
    return PROTO_IDS.filter(p => p !== source).flatMap(p =>
      PROTOCOLS[p].data.filter(d => matches(d, q)).sort((a, b) => a.name.localeCompare(b.name)).map(d => ({ p, d })));
  }, [q, source]);

  const catCounts = useMemo(() => {
    const c = { all: dataset.length };
    dataset.forEach(d => { c[d.category] = (c[d.category] || 0) + 1; });
    return c;
  }, [dataset]);
  const presentCats = Object.entries(CAT).filter(([id]) => catCounts[id]);

  const groups = useMemo(() => {
    const g = [];
    filtered.forEach(d => {
      const L = /[A-Z]/.test(d.name.charAt(0).toUpperCase()) ? d.name.charAt(0).toUpperCase() : "#";
      if (!g.length || g[g.length - 1].L !== L) g.push({ L, items: [] });
      g[g.length - 1].items.push(d);
    });
    return g;
  }, [filtered]);

  const cycleTheme = () => theme.setPref(theme.resolved === "dark" ? "light" : "dark");

  return (
    <div className="view">
      <div className="home-head">
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", gap:12 }}>
          <div>
            <div className="eyebrow">Emergency &amp; Trauma{!online && <span className="offline-pill">Offline · saved copy</span>}</div>
            <div className="large-title">IV Drug Handbook</div>
          </div>
          <button className="icon-btn" onClick={cycleTheme} aria-label={`Switch to ${theme.resolved === "dark" ? "light" : "dark"} mode`}>
            <Icon name={theme.resolved === "dark" ? "sun" : "moon"} size={20} />
          </button>
        </div>
      </div>

      <div ref={stickyRef} className="topbar" style={{ paddingTop: "calc(var(--safe-top) + 10px)" }}>
        <div className="search">
          <Icon name="search" size={18} color="var(--text-3)" />
          <input
            value={search} onChange={e => setSearch(e.target.value.slice(0, 60))} maxLength={60}
            placeholder="Search drug, brand or indication"
            inputMode="search" type="search" autoComplete="off" autoCorrect="off" spellCheck={false}
            aria-label="Search drugs"
          />
          {search && <button className="clear" onClick={() => setSearch("")} aria-label="Clear search"><Icon name="x" size={16} /></button>}
        </div>

        <ProtoChips source={source} setSource={setSource} className="proto-row pinned" />
      </div>

      <div className="below-bar">
        <ProtoChips source={source} setSource={setSource} className="proto-row unpinned" />
        <div className="scroller" style={{ marginTop:10 }}>
          {[{ id:"all", label:"All", color: proto.color }, ...presentCats.map(([id, c]) => ({ id, label:c.label, color:c.c }))].map(c => {
            const active = activeCat === c.id;
            return (
              <button key={c.id} className={`cat-chip ${active ? "active" : ""}`} style={active ? { background: c.color } : undefined} onClick={() => setActiveCat(c.id)}>
                {c.label}<span className="count">{catCounts[c.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="meta-row">
        <span className="num">{filtered.length} drug{filtered.length !== 1 ? "s" : ""}{q ? ` matching “${deferred.trim()}”` : ""}</span>
        <span style={{ color: proto.color, fontWeight:700 }}>{proto.short}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div style={{ display:"flex", justifyContent:"center" }}><Icon name="search" size={34} color="var(--text-3)" /></div>
          <div className="empty-title">No results in {proto.short}</div>
          <div className="empty-sub">{elsewhere.length ? "But there are matches in other protocols below." : "Try a different drug name or switch protocol."}</div>
        </div>
      ) : q ? (
        <div className="group">
          {filtered.map(d => <DrugRow key={d.id} drug={d} kind={proto.kind} q={q} onClick={() => openDrug(source, d)} />)}
        </div>
      ) : groups.map(g => (
        <div key={g.L}>
          <div className="letter" style={{ "--sticky-top": `${stickyH}px` }}>{g.L}</div>
          <div className="group">
            {g.items.map(d => <DrugRow key={d.id} drug={d} kind={proto.kind} onClick={() => openDrug(source, d)} />)}
          </div>
        </div>
      ))}

      {elsewhere.length > 0 && (
        <>
          <div className="section-label">In other protocols · {elsewhere.length}</div>
          <div className="group">
            {elsewhere.slice(0, 40).map(({ p, d }) => (
              <DrugRow key={`${p}:${d.id}`} drug={d} kind={PROTOCOLS[p].kind} q={q} protoBadge={PROTOCOLS[p]} onClick={() => openDrug(p, d)} />
            ))}
          </div>
        </>
      )}

      <div className="footnote">Strictly a reference · Verify with prescriber &amp; local pharmacy</div>
    </div>
  );
}

// ─── SAVED & RECENT ───────────────────────────────────────
function Saved({ favs, recents, openDrug, clearRecents }) {
  const favItems = favs.map(findByKey).filter(Boolean);
  const recentItems = recents.map(findByKey).filter(Boolean);
  const list = (items) => (
    <div className="group">
      {items.map(({ proto, drug }) => (
        <DrugRow key={keyOf(proto, drug)} drug={drug} kind={PROTOCOLS[proto].kind} protoBadge={PROTOCOLS[proto]} onClick={() => openDrug(proto, drug)} />
      ))}
    </div>
  );
  return (
    <div className="view">
      <div className="home-head">
        <div className="eyebrow">Quick access</div>
        <div className="large-title">Saved</div>
      </div>
      <div className="section-label"><Icon name="star" size={14} />Saved drugs</div>
      {favItems.length ? list(favItems) : (
        <div className="empty" style={{ padding:"28px 24px" }}>
          <div className="empty-sub">Tap the <b>☆</b> on any drug page to keep it here for one-tap access on shift.</div>
        </div>
      )}
      <div className="section-label" style={{ justifyContent:"space-between" }}>
        <span style={{ display:"flex", alignItems:"center", gap:8 }}><Icon name="history" size={14} />Recently viewed</span>
        {recentItems.length > 0 && <button className="back-btn" style={{ height:28, fontSize:13, padding:"0 4px" }} onClick={clearRecents}>Clear</button>}
      </div>
      {recentItems.length ? list(recentItems) : (
        <div className="empty" style={{ padding:"28px 24px" }}><div className="empty-sub">Drugs you open will appear here.</div></div>
      )}
    </div>
  );
}

// ─── DETAIL SHELL ─────────────────────────────────────────
function DetailShell({ drug, onBack, fav, toggleFav, children }) {
  return (
    <div className="view narrow">
      <TopBar title={drug.name} onBack={onBack} right={<StarBtn on={fav} onClick={toggleFav} />} />
      {children}
      <PharmacyNote />
    </div>
  );
}

function Hero({ color, children }) {
  return <div className="hero" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc 70%, ${color}99)` }}>{children}</div>;
}

// ─── INFUSION TABLE (with weight-column highlight) ───────
function DrugTable({ data, weight, setWeight }) {
  const wrapRef = useRef(null);
  const w0 = parseFloat(weight);
  useEffect(() => {
    const wrap = wrapRef.current;
    const th = wrap && wrap.querySelector("th.hl");
    if (!th) return;
    const corner = wrap.querySelector("th.corner");
    const left = th.offsetLeft - (corner ? corner.offsetWidth : 0) - 8;
    wrap.scrollTo({ left: Math.max(0, left - (wrap.clientWidth - (corner ? corner.offsetWidth : 0)) / 2 + th.offsetWidth), behavior: "smooth" });
  }, [w0, data]);
  if (!data) return null;
  const w = parseFloat(weight);
  const ws = data.weights;
  const min = ws[0], max = ws[ws.length - 1];
  let hi = -1;
  if (!isNaN(w) && w >= min - 2.5 && w <= max + 2.5) {
    let best = Infinity;
    ws.forEach((x, i) => { const dd = Math.abs(x - w); if (dd < best) { best = dd; hi = i; } });
  }
  return (
    <>
      <div className="weight-pick">
        <span className="lbl">Highlight weight</span>
        <span style={{ position:"relative", display:"inline-flex", alignItems:"center" }}>
          <input className="mini-input num" value={weight} onChange={e => setWeight(cleanWeight(e.target.value))} inputMode="decimal" type="text" pattern="[0-9]*[.]?[0-9]*" maxLength={5} placeholder="—" aria-label="Patient weight in kg" />
          <span style={{ position:"absolute", right:10, fontSize:13, fontWeight:700, color:"var(--text-3)", pointerEvents:"none" }}>kg</span>
        </span>
      </div>
      {!isNaN(w) && w > 0 && (
        <div className="hint" style={{ marginBottom:10 }}>
          {hi >= 0
            ? (ws[hi] === w ? <>Showing the <b>{ws[hi]} kg</b> column.</> : <>Showing the nearest column, <b>{ws[hi]} kg</b>, for {w} kg. Values are read from the source table, not recalculated.</>)
            : <>{w} kg is outside this table ({min}–{max} kg).</>}
        </div>
      )}
      <div className="tbl-frame">
        <div className="tbl-cap"><div className="t">{data.title}</div><div className="s">Strength: {data.strength}</div></div>
        <div className="tbl-wrap" ref={wrapRef}>
        <table className="inf">
          <thead>
            <tr>
              <th className="corner">{data.unit}</th>
              {ws.map((x, i) => <th key={x} className={i === hi ? "hl" : ""}>{x}kg</th>)}
            </tr>
          </thead>
          <tbody>
            {data.doses.map((dose, di) => (
              <tr key={di}>
                <td className="dose">{dose}</td>
                {data.rates[di].map((r, wi) => <td key={wi} className={wi === hi ? "hl" : ""}>{r}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </>
  );
}

// ─── HSAJB ED DETAIL ──────────────────────────────────────
function Detail({ drug, weight, setWeight, ...shell }) {
  const cat = CAT[drug.category] || CAT.other;
  const tables = drug.tables || (drug.table ? [drug.table] : []);
  const [tab, setTab] = useState(0);
  return (
    <DetailShell drug={drug} {...shell}>
      <Hero color={cat.c}>
        <div className="hero-kicker"><Icon name="spark" size={12} />Quick dose · {cat.label}</div>
        <div className="hero-dose">{drug.quickDose}</div>
        {drug.isPaeds && <div className="hero-tags"><span className="hero-tag">PAEDIATRIC DOSE</span></div>}
      </Hero>

      <Card title="Preparation" icon="flask">
        <div className="body pre strong">{drug.preparation}</div>
        {drug.concentration && <div className="stat"><span className="k">Concentration</span><span className="v num">{drug.concentration}</span></div>}
      </Card>

      {drug.rate && (
        <Card title="Rate" icon="clock" tone="blue">
          <div className="body pre big num">{drug.rate}</div>
        </Card>
      )}

      <Card title="Dosing" icon="pill">
        <div className="body">
          {drug.dose.map((ln, i) => ln === "" ? <div key={i} style={{ height:8 }} /> : <div key={i} className="ln">{ln}</div>)}
        </div>
      </Card>

      {drug.warnings?.length > 0 && (
        <Card title="Warnings" icon="warn" tone="amber">
          <ul className="bullets body">{drug.warnings.map((w, i) => <li key={i}>{w}</li>)}</ul>
        </Card>
      )}

      {drug.notes?.length > 0 && (
        <Card title="Notes" icon="note" tone="green">
          <ul className="bullets body">{drug.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
        </Card>
      )}

      {tables.length > 0 && (
        <Card title="Infusion Table" icon="chart">
          {tables.length > 1 && (
            <div className="segmented" style={{ marginBottom:12 }}>
              {tables.map((t, i) => <button key={i} className={tab === i ? "active" : ""} onClick={() => setTab(i)}>{t.label || `Table ${i + 1}`}</button>)}
            </div>
          )}
          <DrugTable data={tables[tab]} weight={weight} setWeight={setWeight} />
        </Card>
      )}

      {drug.ref && <Source label="Reference">{drug.ref}</Source>}
      <div className="footnote">Strictly a reference · Always verify with prescriber</div>
    </DetailShell>
  );
}

// ─── JKN SELANGOR DILUTION DETAIL ─────────────────────────
function ListBlock({ title, icon, items, tone }) {
  if (!items || items.length === 0) return null;
  return (
    <Card title={title} icon={icon} tone={tone}>
      <div className="body">
        {items.map((ln, i) => {
          const isBullet = ln.startsWith("•");
          const isSub = /^(IV|IM|SC|Slow IV|IV infusion|IV bolus|Continuous|IT|Intermittent|Direct)/i.test(ln) && !isBullet;
          return <div key={i} className={`ln ${isSub ? "sub" : ""} ${isBullet ? "bullet" : ""}`}>{ln}</div>;
        })}
      </div>
    </Card>
  );
}

function DilutionDetail({ drug, ...shell }) {
  const cat = CAT[drug.category] || CAT.other;
  const hasDiluent = drug.diluent && drug.diluent !== "—";
  return (
    <DetailShell drug={drug} {...shell}>
      <Hero color={cat.c}>
        <div className="hero-name">{drug.name}</div>
        {drug.brand && <div className="hero-sub"><span style={{ marginTop:2 }}><Icon name="pill" size={14} /></span>{drug.brand}</div>}
        <div className="hero-tags">
          <span className="hero-tag">{cat.label.toUpperCase()}</span>
          {drug.ham && <span className="hero-tag alert">⚠ HIGH ALERT</span>}
        </div>
      </Hero>

      {hasDiluent && (
        <Card title="Compatible Diluent" icon="drop" tone="teal">
          <div className="body big">{drug.diluent}</div>
        </Card>
      )}
      <ListBlock title="Reconstitution" icon="vial" items={drug.reconstitution} />
      <ListBlock title="Further Dilution" icon="flask" items={drug.dilution} tone="blue" />
      <ListBlock title="Administration & Rate" icon="clock" items={drug.administration} />
      <ListBlock title="Calculation Example" icon="calc" items={drug.calculation} tone="violet" />

      {drug.storage && (drug.storage.recon || drug.storage.dil) && (
        <Card title="Storage & Stability" icon="snow">
          {drug.storage.recon && <div className="kv"><span className="k">After reconstitution</span><span className="v">{drug.storage.recon}</span></div>}
          {drug.storage.dil && <div className="kv"><span className="k">After dilution</span><span className="v">{drug.storage.dil}</span></div>}
        </Card>
      )}

      <ListBlock title="Remarks" icon="warn" items={drug.remarks} tone="amber" />
      <Source>Dilution Protocol 1st Ed (2017) · Bahagian Perkhidmatan Farmasi, JKN Selangor, KKM</Source>
      <div className="footnote">Strictly a reference · Verify with package insert &amp; prescriber</div>
    </DetailShell>
  );
}

// ─── BINTULU ADULT DETAIL ─────────────────────────────────
function Field({ label, value }) {
  if (!value) return null;
  return <div className="field"><div className="fl">{label}</div><div className="fv">{value}</div></div>;
}

function BintuluAdultDetail({ drug, ...shell }) {
  const cat = CAT[drug.category] || CAT.other;
  return (
    <DetailShell drug={drug} {...shell}>
      <Hero color={cat.c}>
        <div className="hero-name">{drug.name}</div>
        {drug.strength && <div className="hero-sub"><span style={{ marginTop:2 }}><Icon name="pill" size={14} /></span>{drug.strength}</div>}
        <div className="hero-tags">
          <span className="hero-tag">{cat.label.toUpperCase()}</span>
          {drug.rows.length > 1 && <span className="hero-tag light">{drug.rows.length} INDICATIONS</span>}
        </div>
      </Hero>

      {drug.rows.map((r, i) => (
        <section key={i} className="card">
          {r.indication && <div className="indication" style={{ background: tint(cat.c, "1c"), color: cat.c }}>{r.indication}</div>}
          <Field label="Dose" value={r.dose} />
          {(r.bolus_dilution || r.bolus_rate) && (
            <div className="sub-block" style={{ background:"var(--tint-blue-bg)", borderColor:"var(--tint-blue-line)" }}>
              <div className="sb-head" style={{ color:"var(--tint-blue-text)" }}><Icon name="syringe" size={13} />IV Bolus / Intermittent</div>
              <Field label="Dilution" value={r.bolus_dilution} />
              <Field label="Rate" value={r.bolus_rate} />
            </div>
          )}
          {(r.cont_drugvol || r.cont_diluent_rate || r.cont_maxconc) && (
            <div className="sub-block" style={{ background:"var(--tint-teal-bg)", borderColor:"var(--tint-teal-line)" }}>
              <div className="sb-head" style={{ color:"var(--tint-teal-text)" }}><Icon name="clock" size={13} />Continuous Infusion</div>
              <Field label="Drug Volume" value={r.cont_drugvol} />
              <Field label="Diluent & Rate" value={r.cont_diluent_rate} />
              <Field label="Max Concentration" value={r.cont_maxconc} />
            </div>
          )}
          {r.remarks && (
            <div className="sub-block" style={{ background:"var(--tint-amber-bg)", borderColor:"var(--tint-amber-line)", color:"var(--tint-amber-text)" }}>
              <div className="sb-head"><Icon name="warn" size={13} />Remarks</div>
              <div style={{ fontSize:14, lineHeight:1.6, whiteSpace:"pre-line" }}>{r.remarks}</div>
            </div>
          )}
        </section>
      ))}

      <Source>Drug Dilution Chart · Emergency &amp; Trauma Department, Hospital Bintulu</Source>
    </DetailShell>
  );
}

// ─── BINTULU PAEDIATRIC DETAIL ────────────────────────────
function BintuluPaedsDetail({ drug, ...shell }) {
  const cat = CAT[drug.category] || CAT.other;
  return (
    <DetailShell drug={drug} {...shell}>
      <Hero color={cat.c}>
        <div className="hero-name">{drug.name}</div>
        <div className="hero-tags"><span className="hero-tag">PAEDIATRIC</span><span className="hero-tag light">{cat.label.toUpperCase()}</span></div>
      </Hero>
      {drug.dilution && (
        <Card title="Dilution" icon="flask" tone="blue">
          <div className="body pre strong">{drug.dilution}</div>
        </Card>
      )}
      <Card title="Dose" icon="pill">
        <div className="body pre big">{drug.dose}</div>
      </Card>
      {drug.remarks && (
        <Card title="Remarks" icon="warn" tone="amber">
          <div className="body pre">{drug.remarks}</div>
        </Card>
      )}
      <Source>Common Drug Dilution in Paediatric · Emergency &amp; Trauma Department, Hospital Bintulu</Source>
    </DetailShell>
  );
}

// ─── WEIGHT-BASED DOSE CALCULATOR ─────────────────────────
// Dose logic (round / compute / computeVolume) is unchanged from v1.
function Calculator({ weight, setWeight }) {
  const [group, setGroup] = usePersisted("ivdh.calcGroup", "paeds", oneOf("paeds", "adult"));
  const [q, setQ] = useState("");
  const [altStrength, setAltStrength] = useState({});

  const w = parseFloat(weight);
  const validW = !isNaN(w) && w > 0 && w < 400;

  const list = useMemo(() => {
    const query = q.toLowerCase().trim();
    return CALC_DRUGS
      .filter(d => d.group === group)
      .filter(d => !query || d.name.toLowerCase().includes(query) || d.indication.toLowerCase().includes(query))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [group, q]);

  const round = (n) => {
    if (n >= 100) return Math.round(n);
    if (n >= 10) return Math.round(n * 10) / 10;
    return Math.round(n * 100) / 100;
  };

  const compute = (d) => {
    if (!validW) return null;
    let low, high, capped = false, capNote = "";
    if (d.type === "perkg") {
      low = high = d.dosePerKg * w;
    } else {
      low = d.doseLow * w;
      high = d.doseHigh * w;
    }
    if (d.maxPerKg) {
      const cap = d.maxPerKg * w;
      if (high > cap) { high = cap; capped = true; capNote = d.maxNote; }
      if (low > cap) { low = cap; }
    }
    if (d.maxDose) {
      if (high > d.maxDose) { high = d.maxDose; capped = true; capNote = d.maxNote; }
      if (low > d.maxDose) { low = d.maxDose; }
    }
    if (d.minDose) {
      if (low < d.minDose) { low = d.minDose; capped = true; capNote = d.maxNote; }
      if (high < d.minDose) { high = d.minDose; }
    }
    return { low: round(low), high: round(high), same: low === high, capped, capNote };
  };

  const computeVolume = (d, mgDose, useAlt) => {
    const f = d.formulation;
    if (!f) return null;
    if (f.mlPerMl) return null;
    const strength = useAlt && f.altMgPer5ml ? f.altMgPer5ml : f.mgPer5ml;
    if (!strength) return null;
    const mlPerMg = 5 / strength;
    return round(mgDose * mlPerMg);
  };

  const accent = group === "paeds" ? "#16a34a" : "#2563eb";

  return (
    <div className="view">
      <div className="home-head">
        <div className="eyebrow">Weight-based</div>
        <div className="large-title">Dose Calculator</div>
      </div>

      <div className="topbar" style={{ paddingTop:"calc(var(--safe-top) + 10px)" }}>
        <div className={`weight-field ${validW ? "valid" : ""}`} style={{ "--wcol": accent }}>
          <input
            value={weight} onChange={e => setWeight(cleanWeight(e.target.value))}
            placeholder="Weight"
            inputMode="decimal" type="text" pattern="[0-9]*[.]?[0-9]*" maxLength={5} autoComplete="off"
            aria-label="Patient weight in kilograms"
          />
          <span className="unit">kg</span>
          {weight && <button className="icon-btn ghost clear" onClick={() => setWeight("")} aria-label="Clear weight"><Icon name="x" size={18} /></button>}
        </div>

        <div className="segmented" style={{ marginTop:10 }}>
          {[{ id:"paeds", label:"Paediatric", icon:"child" }, { id:"adult", label:"Adult", icon:"adult" }].map(t => (
            <button key={t.id} className={group === t.id ? "active" : ""} onClick={() => setGroup(t.id)} style={group === t.id ? { color: t.id === "paeds" ? "#16a34a" : "var(--accent)" } : undefined}>
              <Icon name={t.icon} size={16} />{t.label}
            </button>
          ))}
        </div>

        <div className="search" style={{ marginTop:10, height:42 }}>
          <Icon name="search" size={16} color="var(--text-3)" />
          <input value={q} onChange={e => setQ(e.target.value.slice(0, 60))} maxLength={60} placeholder="Search drug or indication" inputMode="search" type="search" aria-label="Search calculator drugs" />
          {q && <button className="clear" onClick={() => setQ("")} aria-label="Clear search"><Icon name="x" size={16} /></button>}
        </div>
      </div>

      {!validW && (
        <section className="card amber" style={{ textAlign:"center" }}>
          <div className="body" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, fontSize:14 }}>
            <Icon name="point" size={16} />Enter the patient's weight above to calculate doses
          </div>
        </section>
      )}

      {q.toLowerCase().includes("pholcodine") && (
        <section className="card red">
          <div className="body" style={{ display:"flex", gap:10, fontSize:14 }}>
            <span style={{ marginTop:2 }}><Icon name="warn" size={16} /></span>
            <div>
              <div style={{ fontWeight:800, marginBottom:3 }}>Pholcodine — Not Available in Malaysia</div>
              NPRA cancelled the registration of and recalled all pholcodine-containing products in March 2023, due to the risk of perioperative anaphylaxis with neuromuscular blocking agents. <b>Dextromethorphan</b> is the recommended local alternative — search for it above.
            </div>
          </div>
        </section>
      )}

      <div className="calc-grid">
      {list.map(d => {
        const r = compute(d);
        const f = d.formulation;
        const useAlt = !!altStrength[d.id];
        const volLow = r && f ? computeVolume(d, r.low, useAlt) : null;
        const volHigh = r && f ? computeVolume(d, r.high, useAlt) : null;
        const activeStrength = f && (useAlt && f.altMgPer5ml ? f.altMgPer5ml : f.mgPer5ml);
        return (
          <article key={d.id} className="calc-card" style={{ borderLeft:`4px solid ${accent}` }}>
            <div className="calc-top">
              <div style={{ minWidth:0, flex:1 }}>
                <div className="calc-name">{d.name}</div>
                <div className="calc-ind">{d.indication}</div>
              </div>
              <div className="calc-dose">
                {r ? (
                  <>
                    <div className="v" style={{ color: accent }}>
                      {r.same ? `${r.low}` : `${r.low}–${r.high}`}
                      <span className="u">{d.unit}{d.perTime || ""}</span>
                    </div>
                    {r.capped && <div className="capped"><Icon name="warn" size={11} />capped</div>}
                  </>
                ) : <div className="wait">— kg —</div>}
              </div>
            </div>

            {f && r && volLow !== null && (
              <div className="give">
                <div className="gh">
                  <span>Give (at {activeStrength} mg/5ml)</span>
                  {f.altMgPer5ml && (
                    <button className="swap" onClick={() => setAltStrength(s => ({ ...s, [d.id]: !s[d.id] }))}>
                      Use {useAlt ? f.mgPer5ml : f.altMgPer5ml} mg/5ml
                    </button>
                  )}
                </div>
                <div className="gv">{volLow === volHigh ? `${volLow} ml` : `${volLow}–${volHigh} ml`}</div>
              </div>
            )}
            {f && f.mlPerMl && r && (
              <div className="give">
                <div className="gh"><span>Give</span></div>
                <div className="gv">{r.same ? `${r.low} ml` : `${r.low}–${r.high} ml`}</div>
              </div>
            )}

            <div className="calc-meta">
              <div><b>Dose:</b> {d.type === "perkg" ? `${d.dosePerKg} ${d.unit}/kg` : `${d.doseLow}–${d.doseHigh} ${d.unit}/kg`}{d.perTime || ""}</div>
              <div><b>Route:</b> {d.route}</div>
              {f && <div className="tealc"><b>Formulation:</b> {f.label}</div>}
              {f && f.note && <div className="warnc">ℹ {f.note}</div>}
              {d.maxNote && <div className="warnc"><b>Limit:</b> {d.maxNote}</div>}
              {d.maxRateNote && <div className="warnc"><b>Rate:</b> {d.maxRateNote}</div>}
              {d.note && <div className="tealc">ℹ {d.note}</div>}
              <div className="src">Source: {d.source}</div>
            </div>
          </article>
        );
      })}
      </div>
      {list.length === 0 && (
        <div className="empty">
          <div style={{ display:"flex", justifyContent:"center" }}><Icon name="search" size={30} color="var(--text-3)" /></div>
          <div className="empty-sub">No drug matching “{q}”</div>
        </div>
      )}

      <PharmacyNote />
      <section className="card red">
        <div className="card-head"><Icon name="warn" size={14} />Safety</div>
        <div className="body" style={{ fontSize:14 }}>
          Calculated values are a guide only, based strictly on the uploaded ED protocols. <b>Always double-check every dose independently</b> and confirm against your institution's guideline and prescriber before administration. When unsure, call your local pharmacy.
        </div>
      </section>
      <div className="footnote">Doses traceable to uploaded protocols · Not a substitute for clinical judgement</div>
    </div>
  );
}

// ─── ABOUT ────────────────────────────────────────────────
function About({ theme }) {
  const sources = [
    { n:"①", c:"#2563eb", h:`HSAJB — ED INFUSIONS (${DRUGS.length})`, q:"“IV Drugs Preparation and Administration in Emergency and Trauma Department”", o:"Emergency & Trauma Dept, Hospital Sultanah Aminah Johor Bahru" },
    { n:"②", c:"#0d9488", h:`JKN SELANGOR — DILUTION PROTOCOL (${DILUTION.length})`, q:"“Dilution Protocol, 1st Edition 2017”", o:"Bahagian Perkhidmatan Farmasi, JKN Selangor, KKM" },
    { n:"③", c:"#ea580c", h:`BINTULU ETD — ADULT (${BINTULU_ADULT.length})`, q:"“Drug Dilution Chart”", o:"Emergency & Trauma Dept, Hospital Bintulu" },
    { n:"④", c:"#16a34a", h:`BINTULU ETD — PAEDIATRIC (${BINTULU_PAEDS.length})`, q:"“Common Drug Dilution in Paediatric”", o:"Emergency & Trauma Dept, Hospital Bintulu" },
    { n:"⑤", c:"#7c3aed", h:"KKM PAEDIATRIC PROTOCOL (Calculator)", q:"“Paediatric Protocols for Malaysian Hospitals, 5th Edition (2025)”", o:"Ministry of Health Malaysia · Weight-based dose calculator" },
    { n:"⑥", c:"#0891b2", h:"MPS-YPC PAEDIATRIC DOSING GUIDE (Calculator)", q:"“A Quick Guide to Paediatric Dosing for Pharmacists”", o:"Malaysian Pharmacists Society, Young Pharmacists Chapter · ref. Frank Shann 17th Ed & MIMS Malaysia · mpsypc.com.my/publications" },
  ];
  return (
    <div className="view narrow">
      <div style={{ textAlign:"center", padding:"calc(var(--safe-top) + 32px) 20px 8px" }}>
        <div className="app-badge"><Icon name="syringe" size={38} color="#fff" /></div>
        <div style={{ fontSize:24, fontWeight:800, letterSpacing:"-0.02em" }}>IV Drug Handbook</div>
        <div style={{ fontSize:14, color:"var(--text-2)", marginTop:4 }}>Emergency &amp; Trauma Department Reference</div>
        <div className="pill" style={{ marginTop:12, background:"var(--tint-blue-bg)", color:"var(--tint-blue-text)", border:"1px solid var(--tint-blue-line)", fontSize:11, padding:"4px 12px" }}>VERSION {VERSION}</div>
      </div>

      <Card title="Appearance" icon="monitor">
        <div className="segmented">
          {[{ id:"system", label:"Auto", icon:"monitor" }, { id:"light", label:"Light", icon:"sun" }, { id:"dark", label:"Dark", icon:"moon" }].map(o => (
            <button key={o.id} className={theme.pref === o.id ? "active" : ""} onClick={() => theme.setPref(o.id)}><Icon name={o.icon} size={15} />{o.label}</button>
          ))}
        </div>
      </Card>

      <Card title="About this App" icon="info">
        <div className="body" style={{ fontSize:14.5, color:"var(--text-2)" }}>
          A mobile clinical quick-reference combining four ED drug protocols from HSAJB, JKN Selangor, and Hospital Bintulu (adult &amp; paediatric). Use the <b>protocol chips</b> above the drug list to switch between them — search also shows matches from the other protocols. This app is <b>strictly a reference tool</b> — it does not replace clinical judgement, institutional guidelines, or pharmacy advice.
        </div>
      </Card>

      <Card title={`What's new in ${VERSION}`} icon="spark" tone="violet">
        <ul className="bullets body" style={{ fontSize:14 }}>
          <li>Refreshed interface with automatic dark mode</li>
          <li>Bottom navigation, and the phone's back button now works inside the app</li>
          <li>Search across all four protocols at once, with highlighted matches</li>
          <li>Save drugs with ☆ and see recently viewed drugs</li>
          <li>Enter a weight on an infusion table to highlight its column</li>
          <li>Weight entered in the calculator carries over to infusion tables</li>
          <li>Works offline after the first visit, and can be installed to the home screen</li>
          <li>Wider layouts for tablets and desktop screens</li>
        </ul>
      </Card>

      <Card title="Developer" icon="dev">
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div className="avatar">JC</div>
          <div>
            <div style={{ fontSize:17, fontWeight:800 }}>Jerry Chieng</div>
            <div style={{ fontSize:13, color:"var(--text-2)", marginTop:2 }}>Penolong Pegawai Perubatan (AMO)</div>
            <div style={{ fontSize:13, color:"var(--text-2)" }}>Emergency &amp; Trauma Department</div>
          </div>
        </div>
        <div style={{ marginTop:14 }}>
          <div className="kv"><span className="k">Role</span><span className="v">App Design, Data Structuring &amp; Development</span></div>
          <div className="kv"><span className="k">Platform</span><span className="v">React Web App · Capacitor Mobile (Android / iOS)</span></div>
        </div>
      </Card>

      <Card title="Data Sources" icon="doc">
        {sources.map(s => (
          <div key={s.n} className="src-item">
            <div className="h" style={{ color: s.c }}>{s.n} {s.h}</div>
            <div className="q">{s.q}</div>
            <div className="o">{s.o}</div>
          </div>
        ))}
      </Card>

      <Card title="When in doubt" icon="phone" tone="blue">
        <div className="body" style={{ fontSize:14 }}>
          Protocols differ between hospitals. Always follow your own institution's current guideline. For any clarification on preparation, dilution, or compatibility, <b>call or consult your local hospital pharmacy</b>.
        </div>
      </Card>

      <Card title="Disclaimer" icon="warn" tone="amber">
        <div className="body" style={{ fontSize:14 }}>
          This application is intended for clinical reference only. Drug doses, preparations, and protocols should always be verified with the prescribing physician and current institutional guidelines. The developer assumes no liability for clinical decisions made based on this application.
        </div>
      </Card>

      <div className="footnote">Built for Emergency Medicine in Malaysia</div>
    </div>
  );
}

// ─── BOTTOM NAV ───────────────────────────────────────────
const TABS = [
  { id:"drugs", label:"Drugs", icon:"book" },
  { id:"calc",  label:"Calculator", icon:"calc" },
  { id:"saved", label:"Saved", icon:"star" },
  { id:"about", label:"About", icon:"info" },
];

function BottomNav({ tab, onTab }) {
  return (
    <nav className="bottomnav" aria-label="Main">
      <div className="bottomnav-inner">
        {TABS.map(t => (
          <button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => onTab(t.id)} aria-current={tab === t.id ? "page" : undefined}>
            <span className="tab-ico"><Icon name={t.icon} size={21} stroke={tab === t.id ? 2.3 : 2} /></span>
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ─── APP ──────────────────────────────────────────────────
export default function App() {
  const theme = useTheme();
  const { route, go, back } = useNav();
  const [source, setSourceRaw] = usePersisted("ivdh.source", "ed", (x) => Object.prototype.hasOwnProperty.call(PROTOCOLS, x));
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [weight, setWeight] = useState(""); // shared calculator ⇄ infusion tables; deliberately not persisted between sessions
  const [favs, setFavs] = usePersisted("ivdh.favs", [], isKeyList);
  const [recents, setRecents] = usePersisted("ivdh.recents", [], isKeyList);

  const safeSource = PROTOCOLS[source] ? source : "ed";
  const setSource = (s) => { setSourceRaw(s); setActiveCat("all"); };

  const openDrug = (proto, drug) => {
    const k = keyOf(proto, drug);
    setRecents(r => [k, ...r.filter(x => x !== k)].slice(0, 12));
    go({ tab: route.tab === "saved" ? "saved" : "drugs", drug: k });
  };

  const onTab = (t) => {
    if (t === route.tab && !route.drug) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (t === "drugs" && route.tab === "drugs" && route.drug) { back(); return; }
    go({ tab: t, drug: null });
  };

  const found = findByKey(route.drug);
  let screen;
  if (found) {
    const k = route.drug;
    const fav = favs.includes(k);
    const shell = {
      drug: found.drug, onBack: back, fav,
      toggleFav: () => setFavs(f => f.includes(k) ? f.filter(x => x !== k) : [k, ...f]),
    };
    const kind = PROTOCOLS[found.proto].kind;
    screen =
      kind === "ed" ? <Detail key={k} {...shell} weight={weight} setWeight={setWeight} /> :
      kind === "dilution" ? <DilutionDetail key={k} {...shell} /> :
      kind === "bintuluA" ? <BintuluAdultDetail key={k} {...shell} /> :
      <BintuluPaedsDetail key={k} {...shell} />;
  } else if (route.tab === "calc") {
    screen = <Calculator weight={weight} setWeight={setWeight} />;
  } else if (route.tab === "saved") {
    screen = <Saved favs={favs} recents={recents} openDrug={openDrug} clearRecents={() => setRecents([])} />;
  } else if (route.tab === "about") {
    screen = <About theme={theme} />;
  } else {
    screen = <Home source={safeSource} setSource={setSource} search={search} setSearch={setSearch}
      activeCat={activeCat} setActiveCat={setActiveCat} openDrug={openDrug} theme={theme} />;
  }

  return (
    <div className="app">
      {screen}
      <BottomNav tab={route.tab} onTab={onTab} />
    </div>
  );
}
