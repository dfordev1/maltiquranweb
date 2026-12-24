"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { defaultSurahId, normalizedData, surahs } from "@/lib/quran";

import type { QuranLayers } from "@/lib/quran-layers";
type PageProps = { surahId?: string; layers: QuranLayers | null };

function setSeo(title: string, description: string, canonical: string) {
  document.title = title;
  const setMeta = (attr: "name" | "property", key: string, value: string) => {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.content = value;
  };
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonical);
}

export function Shell({ children, controls }: { children: React.ReactNode; controls?: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [size, setSize] = useState(1);
  useEffect(() => { try { const saved = localStorage.getItem("malti-theme"); if (saved === "dark") setTheme("dark"); const savedSize = Number(localStorage.getItem("malti-size")); if ([1, 1.15, 1.3].includes(savedSize)) setSize(savedSize); } catch {} }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; document.documentElement.style.setProperty("--reading-scale", String(size)); }, [theme, size]);
  function toggleTheme() { const next = theme === "light" ? "dark" : "light"; setTheme(next); try { localStorage.setItem("malti-theme", next); } catch {} }
  function cycleSize() { const next = size === 1 ? 1.15 : size === 1.15 ? 1.3 : 1; setSize(next); try { localStorage.setItem("malti-size", String(next)); } catch {} }
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/">Il-Quran <span>bil-Malti</span></a>
          {controls}
          <div className="header-actions">
            <button type="button" className="utility" onClick={cycleSize} aria-label="Daqs tat-test" title="Daqs tat-test">Aa</button>
            <button type="button" className="utility" onClick={toggleTheme} aria-label={theme === "light" ? "Tema skura" : "Tema ċara"} title={theme === "light" ? "Tema skura" : "Tema ċara"} aria-pressed={theme === "dark"}>{theme === "light" ? <Moon size={20}/> : <Sun size={20}/>}</button>
            <a className="about-link" href="/about">Dwar</a>
          </div>
        </div>
      </header>
      <div className="site-content">{children}</div>
      <footer className="site-footer">
        <div className="footer-copy">
          <strong>Sorsi u krediti</strong>
          <span>Traduzzjoni bil-Malti: <cite>Il-Qoran Imqaddes</cite> — Martin R. Zammit u Muhammad El-Sadi.</span>
          <span>World Islamic Call Society, 2008.</span>
          <span>Niżżel l-app għal Android.</span>
        </div>
        <a
          className="play-link"
          href="https://play.google.com/store/apps/details?id=com.malti.quran"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Niżżel Il-Quran bil-Malti minn Google Play"
        >
          <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true" focusable="false">
            <path fill="#34A853" d="M3 3.5 13 12 3 20.5Z" />
            <path fill="#4285F4" d="M3 3.5 16.5 8.6 13 12Z" />
            <path fill="#FBBC04" d="M16.5 8.6 22 12 16.5 15.4 13 12Z" />
            <path fill="#EA4335" d="M3 20.5 13 12 16.5 15.4Z" />
          </svg>
          <span><small>Niżżel minn</small><b>Google Play</b></span>
        </a>
      </footer>
    </div>
  );
}

function ChapterControls({
  currentValue,
  onChange,
  previous,
  next,
  onPrevious,
  onNext,
}: {
  currentValue: string;
  onChange: (value: string) => void;
  previous: boolean;
  next: boolean;
  onPrevious?: () => void;
  onNext?: () => void;
}) {
  return (
    <nav className="chapter-bar" aria-label="Navigazzjoni tas-surah">
      <button type="button" aria-label="Surah ta' qabel" disabled={!previous} onClick={onPrevious}>
        <ChevronLeft size={20} />
      </button>
      <select value={currentValue} onChange={(event) => onChange(event.target.value)} aria-label="Agħżel surah">
        {surahs.map((surah) => (
          <option key={surah.number} value={`${surah.number}-${surah.slug}`}>
            {surah.number}. {surah.name}
          </option>
        ))}
      </select>
      <button type="button" aria-label="Surah li jmiss" disabled={!next} onClick={onNext}>
        <ChevronRight size={20} />
      </button>
    </nav>
  );
}

function Reader({ surah, layers }: { surah: NonNullable<(typeof normalizedData)[string]>; layers: QuranLayers | null }) {
  const verses = Object.entries(surah.verses);
  return (
    <main className="reader">
      <header className="surah-heading">
        <h1>{surah.name} <span>· {verses.length} versi</span></h1>
      </header>
      <div className="column-head"><span>Għarbi · Traslitterazzjoni</span><span>Malti</span></div>
      {layers?.bismillah && <div className="bismillah"><p lang="ar" dir="rtl" className="verse-arabic">{layers.bismillah.arabic}</p><p className="verse-transliteration" lang="ar-Latn">{layers.bismillah.transliteration}</p></div>}
      <section className="verse-list">
        {verses.map(([verseNumber, verse]) => (
          <article className="verse" key={verseNumber}>
            <div className="verse-original">
              <span className="verse-number" aria-label={`Vers ${verseNumber}`}>{verseNumber}</span>
              {layers?.verses[verseNumber] && <><p className="verse-arabic" lang="ar" dir="rtl">{layers.verses[verseNumber].arabic}</p><p className="verse-transliteration" lang="ar-Latn">{layers.verses[verseNumber].transliteration}</p></>}
            </div>
            <div className="verse-maltese"><span className="translation-number" aria-hidden="true">{verseNumber}</span><p className="verse-translation" lang="mt">{verse.translation}</p></div>
          </article>
        ))}
      </section>
      <p className="reader-credit">Test Għarbi: <a href="https://tanzil.net/" target="_blank" rel="noopener noreferrer">Tanzil Project</a> © 2007–2021 (CC BY 3.0). Traslitterazzjoni awtomatika, mhux riveduta minn espert, minn <a href="https://quran-json.risanb.com/" target="_blank" rel="noopener noreferrer">Quran JSON</a> (CC BY-SA 4.0), bħala għajnuna għall-qari.</p>
    </main>
  );
}

export function HomeReader({ layers }: { layers: QuranLayers | null }) {
  const router = useRouter();
  const fatiha = normalizedData["1"];

  useEffect(() => {
    setSeo("Il-Quran bil-Malti | Test Għarbi, Traslitterazzjoni u Traduzzjoni", "Aqra l-114-il surah tal-Quran bl-Għarbi, bit-traslitterazzjoni u bit-traduzzjoni bil-Malti ta’ Martin R. Zammit u Muhammad El-Sadi.", "https://maltiquran.com/");
  }, []);

  if (!fatiha) return null;
  const next = surahs[1];

  return (
    <Shell controls={<ChapterControls
        currentValue={defaultSurahId}
        onChange={(value) => router.push(`/surah/${value}`)}
        previous={false}
        next={Boolean(next)}
        onNext={() => next && router.push(`/surah/${next.number}-${next.slug}`)}
      />}>
      <Reader surah={fatiha} layers={layers} />
      <nav className="bottom-nav" aria-label="Surah li jmiss"><a href={`/surah/${next.number}-${next.slug}`}>Li jmiss · {next.name} <ChevronRight size={18}/></a></nav>
    </Shell>
  );
}

export function SurahReader({ surahId, layers }: PageProps) {
  const router = useRouter();
  const pathname = usePathname();
  const number = surahId?.split("-")[0] ?? "";
  const surah = normalizedData[number];
  const currentIndex = surahs.findIndex((item) => item.number === number);
  const previousSurah = currentIndex > 0 ? surahs[currentIndex - 1] : null;
  const nextSurah = currentIndex >= 0 && currentIndex < surahs.length - 1 ? surahs[currentIndex + 1] : null;

  useEffect(() => {
    if (!surah) return;
    setSeo(`Surah ${surah.name} | Il-Quran bil-Malti`, `Aqra Surah ${surah.name} bl-Għarbi, bit-traslitterazzjoni u bit-traduzzjoni bil-Malti.`, `https://maltiquran.com${pathname}`);
  }, [pathname, surah]);

  if (!surah) return null;

  return (
    <Shell controls={<ChapterControls
        currentValue={`${number}-${surahs[currentIndex]?.slug ?? ""}`}
        onChange={(value) => router.push(`/surah/${value}`)}
        previous={Boolean(previousSurah)}
        next={Boolean(nextSurah)}
        onPrevious={() => previousSurah && router.push(`/surah/${previousSurah.number}-${previousSurah.slug}`)}
        onNext={() => nextSurah && router.push(`/surah/${nextSurah.number}-${nextSurah.slug}`)}
      />}>
      <Reader surah={surah} layers={layers} />
      <nav className="bottom-nav" aria-label="Navigazzjoni tas-surah">{previousSurah && <a href={`/surah/${previousSurah.number}-${previousSurah.slug}`}><ChevronLeft size={18}/> Ta’ qabel · {previousSurah.name}</a>}{nextSurah && <a href={`/surah/${nextSurah.number}-${nextSurah.slug}`}>Li jmiss · {nextSurah.name} <ChevronRight size={18}/></a>}</nav>
    </Shell>
  );
}

export function StaticPage({ title, body, path }: { title: string; body: string; path: string }) {
  useEffect(() => {
    setSeo(`${title} | Il-Quran bil-Malti`, body, `https://maltiquran.com${path}`);
  }, [body, path, title]);

  return (
    <Shell>
      <main className="static-page">
        <h1>{title}</h1>
        <p>{body}</p>
      </main>
    </Shell>
  );
}
