"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, ChevronDown, ChevronRight, Code2, FileCode2, FileText,
  Github, Menu, Moon, Search, X, Boxes, Database, Layers3, Cpu,
  ExternalLink, PanelLeftClose, PanelLeftOpen
} from "lucide-react";

type Page = { id: string; title: string; group: string; description: string; body: string[] };

const pages: Page[] = [
  { id: "overview", title: "Overview", group: "WELCOME", description: "A community-maintained technical reference for Call of Duty modding.", body: [
    "## T10 Documentation",
    "T10 Documentation is an independent community reference for researching, understanding, and creating modifications for Call of Duty titles on PC.",
    "Black Ops 6 (T10) is the primary focus of this project. Other Call of Duty titles have separate pages because tools, file formats, scripting environments, and supported workflows differ by game.",
    "> This project is not affiliated with, endorsed by, or sponsored by Activision or any Call of Duty studio.",
    "## How to use this site",
    "Start with the game-specific page, confirm the exact game build, then check the relevant tool and format pages. Never assume a tool or script from one Call of Duty title works in another.",
    "## Documentation labels",
    "- **Verified** — supported by a primary source or reproducible test for the stated game and build.",
    "- **Community reference** — reported by community sources; verify before relying on it.",
    "- **Research needed** — a navigation topic, not a confirmed technical claim.",
    "- **Build-specific** — valid only for the listed version or environment."
  ]},
  { id: "scope", title: "Scope & standards", group: "WELCOME", description: "What this reference covers and how claims are documented.", body: [
    "## Scope",
    "The site covers Call of Duty PC modding research: game-version identification, supported official tools, community utilities, asset and archive research, GSC/Lua terminology, and troubleshooting.",
    "## Evidence standards",
    "Every technical claim should identify the title, platform, build, tool version, and source where possible. A result observed on one build must not be presented as universal.",
    "## Safety and integrity",
    "Use offline, private, or explicitly authorized test environments. Do not use modifications to disrupt public matches, evade anti-cheat, access other players' data, or compromise accounts. Respect game terms, intellectual property, and community rules.",
    "## Corrections",
    "If a claim cannot be reproduced, mark it as uncertain and include the failed test details instead of silently deleting the discrepancy."
  ]},
  { id: "contributing", title: "Contributing", group: "WELCOME", description: "How to submit research, corrections, and reproducible findings.", body: [
    "## Submit useful research",
    "Include the Call of Duty title, platform, exact game build, tool name and version, operating system, input file context, steps performed, and observed output.",
    "## Evidence checklist",
    "- Include a short explanation of what the evidence demonstrates.",
    "- Keep original files unchanged and work on copies.",
    "- Redact account names, tokens, IP addresses, and other private information.",
    "- Separate confirmed observations from hypotheses.",
    "- Do not upload full copyrighted game archives or private leaks. Share only what is necessary and lawful to identify a technical issue.",
    "## Suggested report format",
    "| Field | Example |", "| --- | --- |", "| Title / platform | Black Ops 6 / Steam |", "| Build | Exact displayed build identifier |", "| Tool | Name and version |", "| Result | Reproducible output or error |", "| Confidence | Verified / community report / unknown |"
  ]},
  { id: "bo6", title: "Black Ops 6 (T10)", group: "CALL OF DUTY TITLES", description: "Primary project focus: Black Ops 6 on PC and the T10 engine context.", body: [
    "## Black Ops 6 overview",
    "Black Ops 6 is the primary focus of the T10 project. This documentation tracks build-specific research and community tooling; it does not imply that official public mod tools are available for the game.",
    "## Known project notes",
    "The starter project supplied for this site listed Steam build identifiers and described a T10 alpha research build. Those entries are retained as project-provided notes, not independently verified release or compatibility claims.",
    "## Research areas",
    "- Build identification and version comparison.",
    "- File and asset inventory research.",
    "- GSC/Lua references where evidence exists for the exact build.",
    "- Tool compatibility records and known limitations.",
    "- Offline testing and troubleshooting.",
    "> Do not copy instructions from Black Ops III or another title into Black Ops 6 unless compatibility has been demonstrated."
  ]},
  { id: "bo6-builds", title: "BO6 build tracking", group: "CALL OF DUTY TITLES", description: "Record exact Black Ops 6 builds and what has been tested on each.", body: [
    "## Build tracking policy",
    "Build numbers change over time. Record the exact identifier shown by the installed client and the date it was tested. A tool that works on one build may fail on a later update.",
    "## Project-provided Steam build list",
    "The following values were present in the supplied T10 project. They are reproduced as supplied and have not been independently checked in this documentation release.",
    "| Build | Project note |", "| --- | --- |", "| 1.0.1.19637111 | Beta |", "| 1.01.0.20175420 | Pre-season, Oct 21; scripts not included |", "| 1.02.0.20309444 | Pre-season, Oct 23; scripts not included |", "| 1.09.0.20921104 | Season 1 Reloaded |", "| 1.12.0.21239815 | Season 2 |", "| 1.13.0.21445694 | Season 2 Reloaded; scripts not included |", "| 1.15.0.21884735 | Season 3 |", "| 1.16.0.22235401 | Season 3 Reloaded |", "| 1.22.0.24145749 | Season 6 |",
    "## Add a test record",
    "For each build, record the game platform, executable version, file hashes where appropriate, tool version, test date, and a concise pass/fail result. Do not infer compatibility from a similar-looking version string."
  ]},
  { id: "bo6-tools", title: "BO6 tool compatibility", group: "CALL OF DUTY TITLES", description: "A compatibility matrix for tools used in Black Ops 6 research.", body: [
    "## Compatibility matrix",
    "No tool should be labelled compatible without a reproducible test against a stated Black Ops 6 build.",
    "| Tool / category | Status in this reference |", "| --- | --- |", "| Asset extractors | Research needed; record exact build and formats |", "| Lua / GSC editors | Editor support does not prove game-runtime support |", "| Linkers / compilers | Build-specific; evidence required |", "| DLL utilities | Do not assume a loader or library is compatible |", "| Debuggers | Record target process, build, and test environment |",
    "## Reporting compatibility",
    "Use **works**, **partially works**, **does not work**, or **untested**. Include the exact version and error output. Avoid vague labels such as latest or supported without a date and build."
  ]},
  { id: "bo3", title: "Black Ops III", group: "CALL OF DUTY TITLES", description: "A title with an official PC Mod Tools release and Steam Workshop workflow.", body: [
    "## Official Mod Tools",
    "Black Ops III has an official PC Mod Tools package distributed through Steam's Tools section. The published tool suite includes the Mod Tools Launcher, Radiant level editor, and APE (Asset Property Editor), plus example content and Steam Workshop integration.",
    "## Important distinction",
    "These official tools are specific to Black Ops III. Their existence does not mean the same tools support Black Ops 6 or other Call of Duty titles.",
    "## Primary references",
    "- Steam store and official announcement: https://store.steampowered.com/app/311210/Call_of_Duty_Black_Ops_III/",
    "- Official Workshop creation guide: https://steamcommunity.com/sharedfiles/filedetails/?id=770558798",
    "## Documentation status",
    "The official tool suite is documented at a high level here. Individual workflows should be expanded using the documentation installed with the Mod Tools and the relevant title-specific guide."
  ]},
  { id: "legacy", title: "Legacy Call of Duty titles", group: "CALL OF DUTY TITLES", description: "Keep older games and their distinct toolchains separate.", body: [
    "## Legacy coverage",
    "Older Call of Duty games have different community ecosystems and, in some cases, official PC mod tools. Availability and capability vary by title, region, platform, and release edition.",
    "## Titles to document",
    "- Call of Duty 4: Modern Warfare — toolchain and community workflows need title-specific sourcing.",
    "- World at War — document its own mod tools, assets, and scripting references.",
    "- Black Ops (2010) — distinguish official support from community tools.",
    "- Modern Warfare 2 (2009) — record the relevant PC release and community tool versions.",
    "- Other entries — add only when a reproducible source or maintained community reference is available.",
    "> A tool name shared across games does not guarantee shared file formats or compatibility."
  ]},
  { id: "workflow", title: "Modding workflow", group: "MODDING FUNDAMENTALS", description: "A repeatable process for investigating a Call of Duty title.", body: [
    "## Recommended workflow",
    "1. Identify the exact game title, platform, and build.",
    "2. Read the game's official documentation and applicable community references.",
    "3. Make a clean backup before changing any files.",
    "4. Use a tool whose supported title and build are documented.",
    "5. Change one variable at a time and preserve the original input.",
    "6. Test only in an offline or authorized environment.",
    "7. Record the result, tool version, and error output.",
    "## Why this matters",
    "Call of Duty titles can use different engine branches, packaging formats, script environments, and update systems. A workflow must be scoped to the title and build being studied."
  ]},
  { id: "backups", title: "Backups & test environments", group: "MODDING FUNDAMENTALS", description: "Protect original files and keep experiments reproducible.", body: [
    "## Before testing",
    "Keep an untouched copy of any file you inspect. Store experiments in a separate working directory and use descriptive names that include the title and build.",
    "## Record provenance",
    "Track where a file came from, when it was acquired, its size, and a cryptographic hash if you need to prove that it has not changed.",
    "## Isolated testing",
    "Prefer offline, private, or explicitly authorized test environments. Do not test modifications in public matchmaking or against other players.",
    "## Recovery",
    "If a game update changes files, return to a clean installation or restore a verified backup rather than mixing files from different builds."
  ]},
  { id: "versioning", title: "Version compatibility", group: "MODDING FUNDAMENTALS", description: "Understand why tools and files must be tied to a game build.", body: [
    "## Compatibility is not universal",
    "A tool may support only a specific game branch, platform, patch, or file revision. A successful launch is not proof that every asset or operation is correct.",
    "## Minimum compatibility record",
    "| Field | What to record |", "| --- | --- |", "| Game | Full title and edition |", "| Platform | Steam, Battle.net, or other PC distribution |", "| Build | Exact build identifier |", "| Tool | Name, version, and source |", "| Result | Tested operation and outcome |", "| Date | Date of the test |",
    "## Avoid mixing builds",
    "Do not combine scripts, archives, or extracted assets from different updates unless a comparison establishes that the relevant structures are compatible."
  ]},
  { id: "gsc", title: "GSC scripting", group: "SCRIPTING", description: "A title-specific scripting language used in several Call of Duty modding communities.", body: [
    "## What is GSC?",
    "GSC is a scripting language and file convention associated with multiple Call of Duty titles. Its available functions, runtime behavior, compiler pipeline, and file layout vary by game.",
    "## Before editing",
    "Identify the target title and build, locate a reference implementation for that exact title, and confirm the expected encoding and compilation or loading process.",
    "## Learning path",
    "- Read the syntax and conventions for the target game.",
    "- Understand functions, variables, arrays, threads, and event handling from title-specific examples.",
    "- Make a small isolated change and test it in a private environment.",
    "- Keep logs and compare behavior against an unchanged baseline.",
    "> Do not assume a GSC function documented for BO3 is present in BO6."
  ]},
  { id: "lua", title: "Lua scripting", group: "SCRIPTING", description: "Lua-related research, editors, and runtime compatibility.", body: [
    "## Lua in Call of Duty research",
    "Lua is a general-purpose scripting language, but a `.lua` file found near a game installation is not automatically a supported gameplay script. It may be a tool script, configuration, build helper, or unrelated component.",
    "## Verify before editing",
    "Confirm the file's origin, encoding, role, and the program that loads it. Look for references in manifests, logs, source projects, or trustworthy documentation.",
    "## Editor support versus runtime support",
    "Syntax highlighting and autocomplete only help edit text. They do not establish that a Call of Duty executable loads that file or exposes a particular API.",
    "## Documentation status",
    "No universal Lua API is asserted here. Add function references only when tied to a named title and build."
  ]},
  { id: "script-debugging", title: "Script debugging", group: "SCRIPTING", description: "A disciplined approach to script errors and runtime failures.", body: [
    "## Debugging checklist",
    "- Confirm the game build and the matching script source.",
    "- Check spelling, capitalization, file paths, and expected entry points.",
    "- Reduce the test to the smallest reproducible example.",
    "- Capture the complete error message and relevant log context.",
    "- Compare against a known-good example for the same title.",
    "## Avoid false fixes",
    "Do not copy an API call from another Call of Duty game simply because the syntax looks similar. Mark unresolved behavior as unknown until reproduced."
  ]},
  { id: "formats", title: "File format catalog", group: "FILE FORMATS", description: "A structured index of file extensions, signatures, and known roles.", body: [
    "## Format catalog standard",
    "Each format page should state the title, build, extension or signature, observed purpose, structure evidence, and confidence level.",
    "| Field | Description |", "| --- | --- |", "| Extension / signature | Exact observed identifier |", "| Purpose | What the file appears to contain |", "| Structure | Fields and layout supported by evidence |", "| Version scope | Game title and build |", "| Evidence | Tool output, sample, or source |", "| Confidence | Verified, community report, or unknown |",
    "## Current status",
    "This catalog is an index. No undocumented binary layout is asserted without supporting evidence."
  ]},
  { id: "archives", title: "Archives & containers", group: "FILE FORMATS", description: "Research archive files, indexes, manifests, and packaged assets.", body: [
    "## What to record",
    "For each archive or container, record its title/build scope, file signature, size, related index files, and the exact tool used to inspect it.",
    "## Safe inspection workflow",
    "1. Work on a copy of the archive.",
    "2. Record its hash and file size.",
    "3. Identify the format using a documented signature or a tool known to support the target game.",
    "4. Export a small sample and verify that the output is readable and correctly associated with the source.",
    "5. Document failures without assuming the archive is corrupt.",
    "## Caution",
    "Archive extensions alone do not prove the internal format. Do not rename or repack files based only on a guessed extension."
  ]},
  { id: "assets", title: "Asset types", group: "FILE FORMATS", description: "A catalog of asset categories and title-specific evidence.", body: [
    "## Asset categories",
    "A research catalog may include models, materials, textures, audio, animation, localization, maps, and configuration data where those categories are observed for the target game.",
    "## Required metadata",
    "For each asset, record the source archive, asset identifier, game build, extraction tool and version, exported format, and any conversion steps.",
    "## Do not assume interchangeability",
    "Two games may use similar asset names while storing different data. Exported assets may also require game-specific conversion or metadata to be useful."
  ]},
  { id: "gscc", title: "GSCC files", group: "FILE FORMATS", description: "A research page for the GSCC term and file references.", body: [
    "## GSCC identification",
    "The term GSCC appears in Call of Duty modding discussions, but this reference does not assign a universal file structure or expansion to it without a title- and build-specific source.",
    "## How to document a GSCC sample",
    "Record the exact filename, file extension, source game and build, first bytes or signature, tool that produced or opened it, and the observed result.",
    "## Current status",
    "Research needed. Do not treat every file described as GSCC by a community post as identical across titles."
  ]},
  { id: "schemas", title: "Data structures", group: "FILE FORMATS", description: "Field definitions, offsets, sizes, and data dictionaries.", body: [
    "## Structure documentation rules",
    "Only publish offsets, field sizes, endianness, alignment, and value meanings when they are supported by repeatable inspection or a reliable source.",
    "## Suggested structure table",
    "| Offset | Size | Type | Meaning | Evidence |", "| --- | --- | --- | --- | --- |", "| TBD | TBD | TBD | Not documented | Research needed |",
    "## Versioning",
    "If a structure changes between game builds, create separate version notes instead of silently merging incompatible layouts."
  ]},
  { id: "extractors", title: "Asset extractors", group: "TOOLS", description: "How to evaluate tools that inspect or export game assets.", body: [
    "## Evaluate an extractor",
    "Check the tool's stated supported games, build range, input formats, output formats, maintenance status, source or release provenance, and known limitations.",
    "## Test procedure",
    "Use a backed-up sample from the exact game build. Record the input hash, tool version, command or settings, output files, warnings, and whether the exported result can be independently validated.",
    "## Important distinction",
    "A tool that lists archive contents may not decode every asset. A successful export does not prove that the exported data is complete or correctly interpreted."
  ]},
  { id: "editors", title: "Script editors & linkers", group: "TOOLS", description: "Understand editors, compilers, linkers, and their separate roles.", body: [
    "## Editor",
    "An editor provides text editing features such as syntax highlighting, search, and snippets. It does not necessarily compile or load scripts.",
    "## Compiler or linker",
    "A compiler or linker transforms source or intermediate data into an output expected by a particular game or toolchain. Its input and output requirements are title-specific.",
    "## Compatibility checklist",
    "Record the exact game, build, tool release, required dependencies, expected input, output location, and any supported validation method.",
    "## Common mistake",
    "Do not infer that a tool supports BO6 because it supports another recent Call of Duty title or uses similar terminology."
  ]},
  { id: "dll-tools", title: "DLL tools & loaders", group: "TOOLS", description: "Terminology and safe compatibility checks for Windows libraries.", body: [
    "## Terminology",
    "A DLL is a Windows dynamic-link library. A loader is software that causes a program to load a library. These are general Windows concepts, not proof of Call of Duty mod support.",
    "## Compatibility and risk",
    "A DLL built for one executable version may fail or behave unpredictably with another. Untrusted binaries can also contain malware or steal credentials.",
    "## Safe handling",
    "Use reputable sources, scan downloads, inspect project provenance, and test only in a controlled offline environment. Never disable security protections to run an unknown loader.",
    "## Documentation status",
    "No particular injector or loader is endorsed or claimed compatible with BO6 by this page."
  ]},
  { id: "debug-tools", title: "Debugging utilities", group: "TOOLS", description: "Capture logs and isolate failures without assuming the cause.", body: [
    "## Useful evidence",
    "Capture the complete error text, timestamp, game build, tool version, operating system, and the steps that reproduce the issue.",
    "## Minimal reproduction",
    "Remove unrelated changes, restore a clean test copy, and repeat the smallest operation that still produces the failure.",
    "## Share safely",
    "Redact personal paths, usernames, account identifiers, IP addresses, tokens, and other private data before posting logs publicly."
  ]},
  { id: "dev-errors", title: "Dev errors", group: "TROUBLESHOOTING", description: "A general process for investigating Call of Duty development errors.", body: [
    "## Start with the exact error",
    "A dev error number by itself is rarely enough to identify a cause. Record the full message, game title, build, platform, map or mode, and what happened immediately before the error.",
    "## Isolation steps",
    "1. Reproduce on a clean game configuration where possible.",
    "2. Remove recent changes one at a time.",
    "3. Verify that files belong to the same build.",
    "4. Check official support notes and title-specific community reports.",
    "5. Preserve logs and crash details for a reproducible report.",
    "## No universal fix",
    "A fix for one dev error in one title may not apply to another title or build."
  ]},
  { id: "tool-errors", title: "Tool errors", group: "TROUBLESHOOTING", description: "Troubleshoot extraction, parsing, compilation, and linker failures.", body: [
    "## Common categories",
    "- Unsupported game build or file revision.",
    "- Missing dependency or incorrect tool version.",
    "- Wrong input file, path, or permissions.",
    "- Incomplete or corrupted source data.",
    "- Unsupported format or an unimplemented feature.",
    "## What to include in a report",
    "Attach the complete error output, command or settings, tool version, target game build, and a minimal sample when sharing is lawful and safe."
  ]},
  { id: "glossary", title: "Glossary", group: "REFERENCE", description: "A shared vocabulary for Call of Duty technical research.", body: [
    "## Terms",
    "| Term | Meaning |", "| --- | --- |", "| T10 | Community shorthand associated with the Black Ops 6 engine context; internal naming should be sourced. |", "| GSC | A scripting language/file convention used in multiple Call of Duty modding contexts. |", "| Lua | A general-purpose scripting language; a .lua file is not automatically a game script. |", "| GSCC | A term used in modding discussions; exact meaning and structure require title-specific evidence. |", "| Archive | A container that groups data or assets. |", "| Asset | A resource used by a game, such as audio, texture, model, or other content. |", "| Build | A particular compiled release of a game. |", "| Linker | A tool that combines or resolves inputs into an output for a toolchain. |", "| DLL | A Windows dynamic-link library. |", "| Injector / loader | A program or mechanism that loads code or libraries into a process; use only in authorized test contexts. |"
  ]},
  { id: "sources", title: "Sources & further reading", group: "REFERENCE", description: "Primary references and community research starting points.", body: [
    "## Official Black Ops III resources",
    "- Steam: Black Ops III and its Mod Tools listing — https://store.steampowered.com/app/311210/Call_of_Duty_Black_Ops_III/",
    "- Treyarch's Workshop creation guide — https://steamcommunity.com/sharedfiles/filedetails/?id=770558798",
    "## Community research",
    "- GSC Modding Scripting Wiki — https://github.com/ProjectHiNAtyu/GSC_Modding_Scripting_Wiki",
    "- DEVRAW resources — https://www.devraw.net/resources",
    "## Source quality",
    "Prefer official documentation and reproducible code or tests. Community wikis and posts are useful leads, but verify title/build compatibility before treating a claim as confirmed."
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
  const [expanded, setExpanded] = useState<string[]>(["T10-MOD", "GETTING STARTED", "ENGINE REFERENCE", "FILE FORMATS", "REFERENCE", "PROJECT"]);
  const current = pages.find(p => p.id === active) || pages[0];
  const groups = Array.from(new Set(pages.map(p => p.group)));
  const results = useMemo(() => pages.filter(p => (p.title + " " + p.description + " " + p.group + " " + p.body.join(" ")).toLowerCase().includes(query.toLowerCase())), [query]);
  const selectPage = (id: string) => { setActive(id); setMobileOpen(false); setSearchOpen(false); setQuery(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const toggleGroup = (group: string) => setExpanded(v => v.includes(group) ? v.filter(x => x !== group) : [...v, group]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return <div className="docs-app">
    {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    <aside className={`docs-sidebar ${mobileOpen ? "is-open" : ""}`}>
      <button className="site-brand" onClick={() => selectPage("overview")}>
        <span className="brand-symbol"><Code2 size={19}/></span>
        <span className="brand-copy"><strong>T10-Mod</strong><small>DOCUMENTATION</small></span>
      </button>
      <div className="sidebar-search" onClick={() => setSearchOpen(true)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setSearchOpen(true)}>
        <Search size={15}/><span>Search docs...</span><kbd>⌘ K</kbd>
      </div>
      <nav className="docs-nav" aria-label="Documentation navigation">
        {groups.map(group => <section className="nav-section" key={group}>
          <button className="nav-section-title" onClick={() => toggleGroup(group)}>
            <span>{group}</span>{expanded.includes(group) ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}
          </button>
          {expanded.includes(group) && <div className="nav-section-items">{pages.filter(p => p.group === group).map(p =>
            <button key={p.id} className={`docs-nav-link ${active === p.id ? "selected" : ""}`} onClick={() => selectPage(p.id)}>
              <span className="nav-link-marker"/>{p.title}
            </button>
          )}</div>}
        </section>)}
      </nav>
      <div className="sidebar-footer"><span className="online-indicator"/> Community-maintained reference <span className="footer-version">v0.3</span></div>
    </aside>

    <div className="docs-main">
      <header className="docs-header">
        <button className="mobile-nav-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19}/></button>
        <div className="header-crumb"><span>Documentation</span><ChevronRight size={13}/><strong>{current.title}</strong></div>
        <div className="header-actions">
          <span className="game-tag">CALL OF DUTY</span>
          <button className="header-search" onClick={() => setSearchOpen(true)}><Search size={15}/><span>Search docs...</span><kbd>⌘ K</kbd></button>
          <a className="header-link" href="https://github.com/" target="_blank" rel="noreferrer">GitHub <ExternalLink size={12}/></a>
        </div>
      </header>

      <main className="doc-content">
        <div className="article-meta"><span className="meta-label">{current.group}</span><span className="meta-separator">/</span><span> T10 TECHNICAL REFERENCE</span></div>
        <article className="article">
          <h1>{current.title}</h1>
          <p className="article-lead">{current.description}</p>
          {active === "overview" && <div className="project-banner"><img src="/images/bo6-banner.webp" alt="Black Ops 6 project banner"/><div><strong>T10-Mod</strong><span>Call of Duty documentation · v0.3</span></div></div>}
          <div className="article-divider"/>
          <MarkdownContent lines={current.body}/>
          <div className="article-feedback"><div><strong>Help improve this page</strong><span>Have verified information or a correction? Help expand the reference.</span></div><button onClick={() => selectPage("contributing")}>Contributing guide <ChevronRight size={14}/></button></div>
          <footer className="article-footer"><span>T10 Documentation · Independent community reference</span><span>Content status: evolving</span></footer>
        </article>
      </main>
    </div>

    {searchOpen && <div className="search-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search documentation">
        <div className="search-modal-input"><Search size={18}/><input autoFocus placeholder="Search docs..." value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Escape") setSearchOpen(false); if (e.key === "Enter" && results[0]) selectPage(results[0].id); }}/><kbd>ESC</kbd><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={17}/></button></div>
        <div className="search-modal-results">{(query ? results : pages.slice(0, 6)).map(p => <button key={p.id} onClick={() => selectPage(p.id)}><FileText size={16}/><span><strong>{p.title}</strong><small>{p.group} · {p.description}</small></span><ChevronRight size={15}/></button>)}{query && !results.length && <p className="no-results">No matching pages found.</p>}</div>
        <div className="search-modal-footer">Search across T10 Documentation</div>
      </div>
    </div>}
  </div>;
}
