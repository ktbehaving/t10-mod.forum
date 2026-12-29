"use client";

import { useMemo, useState } from "react";
import {
  BookOpen, ChevronDown, ChevronRight, Code2, FileCode2, FileText,
  Github, Menu, Moon, Search, X, Boxes, Database, Layers3, Cpu,
  ExternalLink, PanelLeftClose, PanelLeftOpen
} from "lucide-react";

type Page = { id: string; title: string; group: string; description: string; body: string[] };

const pages: Page[] = [
  { id: "about", title: "About T10-Mod", group: "T10-MOD", description: "Offline and decentralized play for Call of Duty: Black Ops 6.", body: [
    "## About T10-Mod",
    "T10-Mod is a game modification for Call of Duty: Black Ops 6 that aims to enable offline and decentralized play.",
    "The project describes Warzone and Multiplayer play with other players, including where official Warzone servers are shut down.",
    "The goal is to support any map and mode where the mod and other required components are compatible."
  ]},
  { id: "goals", title: "Project Goals", group: "T10-MOD", description: "The project's stated objectives.", body: [
    "## Goals", "- Provide LAN (P2P) multiplayer.", "- Revive lost content that Activision will not.", "- Allow offline custom mods (GSC) without risking accounts, as a project goal."
  ]},
  { id: "builds", title: "Supported Builds", group: "T10-MOD", description: "Nine listed Steam builds.", body: [
    "## Supported builds (all Steam)", "| Build | Release |", "| --- | --- |", "| 1.0.1.19637111 | Beta |", "| 1.01.0.20175420 | Pre-season, October 21 — No scripts included |", "| 1.02.0.20309444 | Pre-season, October 23 — No scripts included |", "| 1.09.0.20921104 | Season 1 Reloaded |", "| 1.12.0.21239815 | Season 2 |", "| 1.13.0.21445694 | Season 2 Reloaded — No scripts included |", "| 1.15.0.21884735 | Season 3 |", "| 1.16.0.22235401 | Season 3 Reloaded |", "| 1.22.0.24145749 | Season 6 |"
  ]},
  { id: "alpha", title: "Upcoming Alpha", group: "T10-MOD", description: "Early development information for the T10 alpha.", body: [
    "## Upcoming release", "T10 alpha build (leaked).", "The project describes this as a reverse-edited and modified alpha build focused on playing an early version of Call of Duty: Black Ops 6 from before beta release.", "> Development is ongoing. Some features may not work."
  ]},

  { id: "overview", title: "Overview", group: "GETTING STARTED", description: "A starting point for the T10 technical reference.", body: [
    "## About this documentation",
    "T10 Documentation is a community-maintained technical reference for research into the T10 engine and related file formats used by Call of Duty: Black Ops 6.",
    "This site is an independent project and is not affiliated with or endorsed by Activision or Treyarch.",
    "## Documentation status",
    "This is the initial documentation framework. Technical entries are intentionally marked as pending until verified source material is provided.",
    "> Accuracy first: undocumented or uncertain details should be labelled as such rather than presented as fact."
  ]},
  { id: "engine", title: "Engine architecture", group: "ENGINE REFERENCE", description: "High-level concepts and engine terminology.", body: [
    "## Engine architecture",
    "This section will describe verified high-level engine concepts, subsystem relationships, and terminology.",
    "### Planned coverage",
    "- Runtime and subsystem overview",
    "- Resource management concepts",
    "- Asset loading lifecycle",
    "- Rendering and audio terminology",
    "## Status",
    "Content pending source material and verification."
  ]},
  { id: "file-formats", title: "File formats", group: "FILE FORMATS", description: "A catalog of known file types and their documented structure.", body: [
    "## File format catalog",
    "Use this page as the index for documented file formats. Each format entry should include evidence, version scope, and confidence level.",
    "### Format entry template",
    "| Field | Description |",
    "| --- | --- |",
    "| Extension / identifier | Known file extension or signature |",
    "| Purpose | Verified role of the format |",
    "| Structure | Documented fields and layout |",
    "| Version | Game build or version observed |",
    "| Confidence | Confirmed, probable, or unknown |",
    "No format structures have been asserted yet; entries will be added from supplied research."
  ]},
  { id: "archives", title: "Archives & containers", group: "FILE FORMATS", description: "Container formats, indexes, and asset packaging.", body: [
    "## Archives & containers",
    "This section will cover verified container formats and their metadata.",
    "### Planned topics",
    "- Container identification",
    "- Index and manifest concepts",
    "- Asset grouping and metadata",
    "- Version differences",
    "Content pending."
  ]},
  { id: "assets", title: "Asset types", group: "FILE FORMATS", description: "Reference pages for individual asset categories.", body: [
    "## Asset types",
    "A structured catalog for asset categories and their known relationships.",
    "Planned categories include models, materials, images, audio, animation, and localization data. These are category placeholders, not claims about a particular internal implementation.",
    "Content pending verified references."
  ]},
  { id: "schemas", title: "Data structures", group: "REFERENCE", description: "Field definitions, schemas, and data dictionaries.", body: [
    "## Data structures",
    "This section will hold verified structure definitions and field-level explanations.",
    "Use consistent notation and include offsets, sizes, endianness, and version scope only when supported by evidence.",
    "Content pending."
  ]},
  { id: "glossary", title: "Glossary", group: "REFERENCE", description: "A shared vocabulary for T10 research.", body: [
    "## Glossary",
    "| Term | Definition |",
    "| --- | --- |",
    "| T10 | Common shorthand used here for the Black Ops 6 engine context; exact internal naming should be sourced. |",
    "| Container | A file or data structure that groups other data. |",
    "| Schema | A description of fields and their organization. |",
    "Add terms as they appear in verified documentation."
  ]},
  { id: "contributing", title: "Contributing", group: "PROJECT", description: "How to submit research and corrections.", body: [
    "## Contributing",
    "Send source files, notes, screenshots, and references with enough context to establish where each observation came from.",
    "### Recommended submission details",
    "- Game build or version",
    "- File name and source context",
    "- Tool and version used to inspect it",
    "- Observed result",
    "- Confidence and any unresolved questions",
    "Submissions should avoid copyrighted game assets beyond what is necessary for technical identification. Do not include personal data, credentials, or private account information."
  ]}
];

function renderInline(text: string) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

function MarkdownContent({ lines }: { lines: string[] }) {
  return <div className="prose">
    {lines.map((line, i) => {
      if (line.startsWith("## ")) return <h2 key={i}>{line.slice(3)}</h2>;
      if (line.startsWith("### ")) return <h3 key={i}>{line.slice(4)}</h3>;
      if (line.startsWith("> ")) return <blockquote key={i}>{renderInline(line.slice(2))}</blockquote>;
      if (line.startsWith("- ")) return <div className="bullet" key={i}><span>•</span><p>{renderInline(line.slice(2))}</p></div>;
      if (/^\|[\s:|-]+\|$/.test(line)) return null;
      if (line.startsWith("| ")) return <div className="table-line" key={i}>{line.split("|").filter(Boolean).map((cell, j) => <span key={j}>{cell.trim()}</span>)}</div>;
      if (!line.trim()) return <div className="paragraph-space" key={i} />;
      return <p key={i}>{renderInline(line)}</p>;
    })}
  </div>;
}

export default function DocsShell() {
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState<string[]>(["T10-MOD", "GETTING STARTED", "ENGINE REFERENCE", "FILE FORMATS", "REFERENCE", "PROJECT"]);
  const current = pages.find(p => p.id === active) || pages[0];
  const groups = [...new Set(pages.map(p => p.group))];
  const results = useMemo(() => pages.filter(p => (p.title + " " + p.description + " " + p.group + " " + p.body.join(" ")).toLowerCase().includes(query.toLowerCase())), [query]);

  const selectPage = (id: string) => { setActive(id); setMobileOpen(false); setSearchOpen(false); setQuery(""); };
  const toggleGroup = (group: string) => setExpanded(v => v.includes(group) ? v.filter(x => x !== group) : [...v, group]);

  return <div className="app-shell">
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"><Menu size={18}/></button>
      <button className="brand" onClick={() => selectPage("overview")}>
        <span className="brand-mark"><Code2 size={17}/></span><span>T10 <b>Documentation</b></span>
      </button>
      <div className="top-links"><span className="version-pill">BLACK OPS 6</span><a href="#contributing" onClick={() => selectPage("contributing")}>Contributing</a><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <ExternalLink size={12}/></a></div>
      <button className="search-trigger" onClick={() => setSearchOpen(true)}><Search size={15}/><span>Search documentation...</span><kbd>⌘ K</kbd></button>
      <button className="icon-button theme-button" aria-label="Dark theme"><Moon size={17}/></button>
    </header>

    {searchOpen && <div className="search-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
      <div className="search-dialog">
        <div className="search-input-wrap"><Search size={18}/><input autoFocus placeholder="Search documentation..." value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if(e.key==="Escape") setSearchOpen(false); if(e.key==="Enter" && results[0]) selectPage(results[0].id); }}/><kbd>ESC</kbd><button className="icon-button" onClick={() => setSearchOpen(false)}><X size={16}/></button></div>
        <div className="search-results">{(query ? results : pages.slice(0,5)).map(p => <button key={p.id} onClick={() => selectPage(p.id)}><FileText size={16}/><span><b>{p.title}</b><small>{p.group} · {p.description}</small></span><ChevronRight size={15}/></button>)}{query && !results.length && <p className="empty-search">No matching pages found.</p>}</div>
        <div className="search-footer">Search across T10 Documentation</div>
      </div>
    </div>}

    <div className="layout">
      <aside className={`sidebar ${mobileOpen ? "mobile-visible" : ""} ${collapsed ? "sidebar-collapsed" : ""}`}>
        <div className="sidebar-head"><span>DOCUMENTATION</span><button className="icon-button collapse-button" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar">{collapsed ? <PanelLeftOpen size={16}/> : <PanelLeftClose size={16}/>}</button></div>
        {groups.map(group => <section className="nav-group" key={group}>
          <button className="group-label" onClick={() => toggleGroup(group)}><span>{group}</span>{expanded.includes(group) ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}</button>
          {expanded.includes(group) && pages.filter(p => p.group === group).map(p => <button key={p.id} className={`nav-item ${active === p.id ? "active" : ""}`} onClick={() => selectPage(p.id)}><span className="nav-dot"/>{p.title}</button>)}
        </section>)}
        <div className="sidebar-bottom"><div className="status-dot"/><span>Documentation framework v0.2</span></div>
      </aside>

      <main className="main-content">
        <div className="breadcrumbs"><span>Docs</span><ChevronRight size={13}/><span>{current.group}</span><ChevronRight size={13}/><b>{current.title}</b></div>
        <div className="article">
          <div className="article-kicker"><span className="kicker-icon"><BookOpen size={13}/></span> T10 TECHNICAL REFERENCE</div>
          <h1>{current.title}</h1>
          <p className="lead">{current.description}</p>
          {active === "overview" && <div className="project-banner"><img src="/images/bo6-banner.webp" alt="Black Ops 6 characters" /><div><strong>T10-Mod</strong><span>Project documentation · v0.2</span></div></div>}
          <div className="article-rule"/>
          <MarkdownContent lines={current.body}/>
          <div className="article-feedback"><div><b>Help improve this page</b><span>Have verified information or a correction? Contribute to the documentation.</span></div><button onClick={() => selectPage("contributing")}>How to contribute <ChevronRight size={14}/></button></div>
          <div className="page-footer"><span> T10 Documentation · Independent community reference</span><span>Last updated: Initial framework</span></div>
        </div>
      </main>

      <aside className="toc">
        <div className="toc-title">ON THIS PAGE</div>
        <a className="toc-active" href="#top"> {current.title}</a>
        <div className="toc-note">Sections will appear here as the reference content grows.</div>
        <div className="toc-card"><div className="toc-card-icon"><Database size={16}/></div><b>Contribute research</b><p>Help expand the technical reference with sourced, verifiable information.</p><button onClick={() => selectPage("contributing")}>Read contribution guide <ChevronRight size={13}/></button></div>
      </aside>
    </div>
  </div>;
}
