import { Link } from "react-router-dom";
import { FUNDING_PATH } from "@/lib/kfsFunding";
import DecodeCaption from "@/components/fx/DecodeCaption";
import { useEffect, useRef, useState } from "react";
import { noWidows } from "@/lib/typography";
import { useLanguage } from "@/contexts/LanguageContext";
import posterAsset from "@/assets/scroll-video-hero-poster.png.asset.json";

// Jeden poziomy film dla desktopu i telefonów
const VIDEO_SRC =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_34xv3lFIvmqHeU79zolBBgWasHd/b1aec198-10f6-4bfc-9324-c478112c963e.mp4";

// Zdjęcie bazowe: pierwsza klatka filmu w wysokiej jakości (2560x1440).
// Widoczne od razu po wejściu, znika przy pierwszym ruchu scrolla.
const POSTER_SRC = posterAsset.url;
const POSTER_ALT_PL =
  "Odbicie strony openmindai.pl w okularach przeciwsłonecznych właściciela firmy, który odpoczywa na morzu w dmuchanym kole OpenMind.";
const POSTER_ALT_EN =
  "The openmindai.pl website reflected in the sunglasses of the company owner relaxing at sea on an OpenMind inflatable ring.";

// Kadrowanie na pionowych ekranach: "50% 50%" = środek kadru.
const OBJECT_POSITION_PORTRAIT = "50% 50%";

const FRAME_COUNT = 721;
const FPS = 24;
const SCROLL_HEIGHT_VH = 480;

// Podpisy usług: od detalu do widoku z lotu ptaka (PL + EN).
const CAPTIONS_PL = [
  {
    from: 0.06,
    to: 0.2,
    title: "Zespół, który nie dzwoni z każdym pytaniem",
    text: "Szkolenia AI uczą ludzi pracować szybciej i samodzielnie. Ty możesz wyłączyć telefon.",
    label: "SZKOLENIA AI",
    href: "/szkolenia-ai",
  },
  {
    from: 0.22,
    to: 0.36,
    title: "Najpierw sprawdzamy, gdzie ucieka czas",
    text: "Audyt AI pokazuje, które procesy w Twojej firmie warto oddać sztucznej inteligencji.",
    label: "KONSULTACJE I AUDYT AI",
    href: "/konsultacje-ai",
  },
  {
    from: 0.38,
    to: 0.52,
    title: "Faktury, maile i raporty robią się same",
    text: "Automatyzujemy powtarzalną pracę, żeby firma działała także wtedy, gdy Cię nie ma.",
    label: "AUTOMATYZACJA PROCESÓW",
    href: "/automatyzacja-ai",
  },
  {
    from: 0.54,
    to: 0.68,
    title: "Asystent, który zna Twoją firmę",
    text: "Model językowy na Twoich dokumentach. Odpowiedzi w sekundy, bez szukania po folderach.",
    label: "ASYSTENCI AI (LLM I RAG)",
    href: "/automatyzacja-ai",
  },
  {
    from: 0.7,
    to: 0.82,
    title: "Spójrz na firmę z lotu ptaka",
    text: "Strategia AI to plan na lata, a nie jednorazowy gadżet.",
    label: "STRATEGIA AI",
    href: "/konsultacje-ai",
  },
];

const CAPTIONS_EN = [
  {
    from: 0.06,
    to: 0.2,
    title: "A team that doesn't call you with every question",
    text: "AI training teaches people to work faster and on their own. You can switch your phone off.",
    label: "AI TRAINING",
    href: "/szkolenia-ai",
  },
  {
    from: 0.22,
    to: 0.36,
    title: "First we find out where your time leaks away",
    text: "An AI audit shows which processes in your company are worth handing over to artificial intelligence.",
    label: "AI CONSULTING & AUDIT",
    href: "/konsultacje-ai",
  },
  {
    from: 0.38,
    to: 0.52,
    title: "Invoices, emails and reports get done by themselves",
    text: "We automate repetitive work so your company keeps running even when you're not there.",
    label: "PROCESS AUTOMATION",
    href: "/automatyzacja-ai",
  },
  {
    from: 0.54,
    to: 0.68,
    title: "An assistant that knows your company",
    text: "A language model built on your own documents. Answers in seconds, no more searching through folders.",
    label: "AI ASSISTANTS (LLM & RAG)",
    href: "/automatyzacja-ai",
  },
  {
    from: 0.7,
    to: 0.82,
    title: "See your company from a bird's-eye view",
    text: "An AI strategy is a plan for years to come, not a one-off gimmick.",
    label: "AI STRATEGY",
    href: "/konsultacje-ai",
  },
];
const HEADLINE_FROM = 0.86;

const videoJsonLd = (lang: string) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name:
    lang === "pl"
      ? "Wdrożenia AI dla firm, które działają, kiedy Ty odpoczywasz"
      : "AI implementations for companies that keep working while you rest",
  description:
    lang === "pl"
      ? "Właściciel firmy odpoczywa na morzu, a jego firma pracuje dzięki AI. Film OpenMind AI Consulting o szkoleniach, audytach, automatyzacji i asystentach AI dla firm."
      : "A company owner relaxes at sea while his business runs on AI. An OpenMind AI Consulting film about AI training, audits, automation and AI assistants for companies.",
  thumbnailUrl: [POSTER_SRC],
  contentUrl: VIDEO_SRC,
  uploadDate: "2026-09-25",
  duration: "PT30S",
  publisher: { "@type": "Organization", name: "OpenMind AI Consulting", url: "https://openmindai.pl" },
});

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export default function ScrollVideoHero() {
  const { language } = useLanguage();
  const isPl = language === "pl";
  const captions = isPl ? CAPTIONS_PL : CAPTIONS_EN;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [loadPct, setLoadPct] = useState(0);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userScrolled, setUserScrolled] = useState(false);

  // 0. Pierwszy, nawet najmniejszy ruch scrolla (kółko, dotyk, klawiatura, pasek)
  useEffect(() => {
    if (window.scrollY > 0) {
      setUserScrolled(true);
      return;
    }
    const mark = () => setUserScrolled(true);
    const onScroll = () => {
      if (window.scrollY > 0) mark();
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "Space", " ", "End"].includes(e.key)) mark();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", mark, { passive: true });
    window.addEventListener("touchmove", mark, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", mark);
      window.removeEventListener("touchmove", mark);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // 1. Wczytanie całego filmu do pamięci (blob), żeby przeskakiwanie po klatkach było natychmiastowe.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(reduce);
    const src = VIDEO_SRC;
    let objectUrl: string | null = null;
    let cancelled = false;

    const onReady = () => {
      if (cancelled) return;
      // Odblokowanie przewijania na iOS Safari
      video.play().then(() => video.pause()).catch(() => {});
      if (reduce) video.currentTime = (FRAME_COUNT - 1) / FPS;
      setLoadPct(100);
      setReady(true);
    };
    video.addEventListener("loadeddata", onReady, { once: true });

    (async () => {
      try {
        const res = await fetch(src);
        if (!res.ok || !res.body) throw new Error("fetch failed");
        const total = Number(res.headers.get("content-length")) || 0;
        const reader = res.body.getReader();
        const chunks: ArrayBuffer[] = [];
        let received = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = new Uint8Array(value.byteLength);
          chunk.set(value);
          chunks.push(chunk.buffer);
          received += value.length;
          if (total) setLoadPct(Math.round((received / total) * 100));
        }
        if (cancelled) return;
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        video.src = objectUrl;
      } catch {
        // Awaryjnie: bezpośrednie ładowanie (np. gdy CDN blokuje CORS)
        video.preload = "auto";
        video.src = src;
      }
      video.load();
    })();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  // 2. Scroll -> dokładna klatka. Bez limitu częstotliwości i bez pomijania
  // zakresu filmu: pozycja scrolla mapuje się bezpośrednio na klatki 0–720.
  useEffect(() => {
    if (!ready || reducedMotion) return;
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    let raf = 0;
    let targetFrame = -1;
    let shownFrame = -1;

    // Na każdym urządzeniu dekoder dostaje najnowszą klatkę wynikającą bezpośrednio
    // z pozycji scrolla. Nie odtwarzamy klatek samoczynnie po zatrzymaniu przewijania.
    const flush = () => {
      if (video.seeking || targetFrame < 0 || targetFrame === shownFrame) return;
      shownFrame = targetFrame;
      try {
        video.currentTime = shownFrame / FPS + 0.001;
      } catch {
        /* ignore */
      }
    };

    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const nextProgress = scrollable > 0 ? clamp(-rect.top / scrollable) : 0;
      targetFrame = Math.round(nextProgress * (FRAME_COUNT - 1));
      flush();
      setProgress((previous) => (previous === nextProgress ? previous : nextProgress));
      raf = 0;
    };

    const requestRender = () => {
      if (!raf) raf = requestAnimationFrame(readScroll);
    };

    const showLatestFrame = () => {
      flush();
    };

    requestRender();
    video.addEventListener("seeked", showLatestFrame);
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender, { passive: true });
    return () => {
      video.removeEventListener("seeked", showLatestFrame);
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ready, reducedMotion]);


  const p = reducedMotion ? 1 : progress;
  // Reduced motion shows the still frame, so the opening offer stays on screen.
  const introOpacity = reducedMotion ? 1 : clamp(1 - progress / 0.05);
  const headlineOpacity = reducedMotion ? 0 : clamp((p - HEADLINE_FROM) / 0.08);
  // Zdjęcie bazowe znika dopiero, gdy film jest gotowy i użytkownik ruszył scrollem.
  const posterVisible = reducedMotion ? !ready : !(ready && userScrolled);

  return (
    <section
      ref={sectionRef}
      className="signal-film relative w-full bg-background font-normal"
      style={{ height: reducedMotion ? "100vh" : `${SCROLL_HEIGHT_VH}vh` }}
      aria-label="OpenMind AI Consulting"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd(language)) }} />
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: OBJECT_POSITION_PORTRAIT }}
          muted
          playsInline
          preload="auto"
          poster={POSTER_SRC}
          disablePictureInPicture
          aria-hidden="true"
        />

        {/* zdjęcie bazowe w wysokiej jakości nad filmem */}
        <img
          src={POSTER_SRC}
          alt={isPl ? POSTER_ALT_PL : POSTER_ALT_EN}
          width={1920}
          height={1075}
          decoding="async"
          {...({ fetchpriority: "high" } as Record<string, string>)}
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-opacity duration-300"
          style={{ objectPosition: OBJECT_POSITION_PORTRAIT, opacity: posterVisible ? 1 : 0 }}
        />

        {/* kinowa winieta poprawiająca kontrast bez zasłaniania kadru taflą */}
        <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_left_bottom,hsl(var(--background)/0.62)_0%,hsl(var(--background)/0.24)_34%,transparent_68%)]" />
        <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-background/45 via-transparent to-background/15" />

        {/* pasek ładowania */}
        {!ready && (
          <div className="absolute inset-x-0 bottom-0 z-30">
            <div className="h-[3px] bg-primary transition-[width] duration-200" style={{ width: `${loadPct}%` }} />
            <p className="px-6 py-3 text-xs tracking-[0.3em] text-foreground/70">{isPl ? "ŁADOWANIE" : "LOADING"} {loadPct}%</p>
          </div>
        )}

        {/* oferta otwierająca: jedyny H1 strony, widoczny od razu, znika po ruszeniu scrolla */}
        <div
          className="absolute inset-x-0 bottom-[16vh] z-20 px-4 drop-shadow-[0_3px_10px_hsl(var(--background))] md:bottom-[12vh] md:px-16"
          style={{
            opacity: introOpacity,
            transform: `translateY(${(1 - introOpacity) * -24}px)`,
            pointerEvents: introOpacity > 0.5 ? "auto" : "none",
          }}
        >
          <p className="mb-4 inline-flex items-center rounded-full border border-primary/60 bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-primary sm:text-xs md:px-4">
            {isPl ? "KFS 2027 · Jesteśmy w Bazie Usług Rozwojowych PARP" : "KFS 2027 · Listed in the PARP Development Services Database"}
          </p>
          <h1 className="film-caption-title max-w-4xl font-heading text-3xl text-foreground [text-shadow:0_2px_12px_hsl(var(--background)),0_1px_3px_hsl(var(--background))] sm:text-4xl md:text-6xl">
            <DecodeCaption accentLast active={introOpacity > 0} text={noWidows(
              isPl
                ? "Szkolenia AI dla Twojej firmy z dofinansowaniem nawet do 90%"
                : "AI training for your company with funding of up to 90%"
            )} />
          </h1>
          <p className="mt-3 max-w-2xl text-left text-sm leading-relaxed text-foreground/[.9] [text-shadow:0_2px_10px_hsl(var(--background)),0_1px_2px_hsl(var(--background))] sm:text-base md:mt-4 md:text-lg">
            {noWidows(
              isPl
                ? "AI jest w priorytetach Krajowego Funduszu Szkoleniowego na 2027 rok. Jako firma wpisana do BUR możemy prowadzić szkolenia finansowane z KFS. Sprawdzimy bezpłatnie, w jakiej wysokości możesz skorzystać."
                : "AI is among the priorities of the National Training Fund (KFS) for 2027. As a company listed in the BUR database, we can deliver training financed from KFS. We will check free of charge how much you can get."
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-7">
            <Link to={FUNDING_PATH} className="fx-button px-5 py-3 font-sans text-sm md:px-7 md:py-4 md:text-base">
              {isPl ? "Sprawdź swoje dofinansowanie" : "Check your funding"}
            </Link>
            <a href="/contact#contact" className="film-caption-link inline-block pb-1 text-[10px] sm:text-xs md:text-sm">
              {isPl ? "POROZMAWIAJMY O TWOJEJ FIRMIE →" : "LET'S TALK ABOUT YOUR BUSINESS →"}
            </a>
          </div>
        </div>

        {/* podpisy usług */}
        {captions.map((c) => {
          const fadeIn = clamp((p - c.from) / 0.03);
          const fadeOut = clamp((c.to - p) / 0.03);
          const o = Math.min(fadeIn, fadeOut);
          return (
            <a
              key={c.label}
              href={c.href}
              className="absolute bottom-[28vh] left-4 z-20 max-w-[calc(100vw-5.5rem)] hyphens-auto drop-shadow-[0_3px_10px_hsl(var(--background))] sm:max-w-md md:bottom-[14vh] md:left-16 md:max-w-xl"
              style={{
                opacity: o,
                transform: `translateY(${(1 - o) * 24}px)`,
                pointerEvents: o > 0.5 ? "auto" : "none",
              }}
            >
              <span className="eyebrow film-caption-label rounded px-2.5 py-1 shadow-sm">
                <DecodeCaption active={o > 0} text={c.label} />
              </span>
              <span className="film-caption-title mt-3 block font-heading text-2xl text-foreground [text-shadow:0_2px_12px_hsl(var(--background)),0_1px_3px_hsl(var(--background))] sm:text-3xl md:text-5xl">
                <DecodeCaption accentLast active={o > 0} text={noWidows(c.title)} />
              </span>
              <span className="mt-2 block text-left text-sm leading-relaxed text-foreground/[.85] [text-shadow:0_2px_10px_hsl(var(--background)),0_1px_2px_hsl(var(--background))] md:mt-3 md:text-lg">
                <DecodeCaption active={o > 0} text={noWidows(c.text)} />
              </span>
              <span className="film-caption-link mt-4 inline-block pb-1 text-[10px] [text-shadow:0_2px_8px_hsl(var(--background))] md:text-xs">
                <DecodeCaption active={o > 0} text={isPl ? "ZOBACZ USŁUGĘ →" : "SEE THE SERVICE →"} />
              </span>
            </a>

          );
        })}

        {/* nagłówek na końcu filmu (w HTML od początku, widoczny na końcu) */}
        <div
          className="absolute inset-x-0 bottom-[26vh] z-20 px-4 drop-shadow-[0_3px_10px_hsl(var(--background))] md:bottom-[12vh] md:px-16"
          style={{
            opacity: headlineOpacity,
            transform: `translateY(${(1 - headlineOpacity) * 30}px)`,
            pointerEvents: headlineOpacity > 0.5 ? "auto" : "none",
          }}
        >
          <p className="film-caption-title max-w-4xl hyphens-auto font-heading text-3xl text-foreground sm:text-4xl md:text-6xl">
            <DecodeCaption accentLast active={headlineOpacity > 0} text={noWidows(
              isPl
                ? "Wdrożenia AI dla firm, które działają, kiedy Ty odpoczywasz"
                : "AI implementations for companies that keep working while you rest"
            )} />
          </p>
          <p className="mt-3 max-w-2xl text-left text-sm leading-relaxed text-foreground/[.85] sm:text-base md:mt-4 md:text-lg">
            <DecodeCaption active={headlineOpacity > 0} text={noWidows(
              isPl
                ? "Szkolenia, audyty i automatyzacja z AI dla firm, urzędów i szkół w całej Polsce. Od pierwszej rozmowy po proces, który pracuje bez Ciebie."
                : "AI training, audits and automation for companies, public offices and schools across Poland. From the first conversation to a process that runs without you."
            )} />
          </p>
          <Link
            to={FUNDING_PATH}
            className="film-caption-link mr-6 mt-6 inline-block pb-1 text-[10px] sm:text-xs md:mt-8 md:text-sm"
          >
            <DecodeCaption active={headlineOpacity > 0} text={isPl ? "SPRAWDŹ SWOJE DOFINANSOWANIE →" : "CHECK YOUR FUNDING →"} />
          </Link>
          <a
            href="/contact#contact"
            className="film-caption-link mt-6 inline-block pb-1 text-[10px] sm:text-xs md:mt-8 md:text-sm"
          >
            <DecodeCaption active={headlineOpacity > 0} text={isPl ? "POROZMAWIAJMY O TWOJEJ FIRMIE →" : "LET'S TALK ABOUT YOUR BUSINESS →"} />
          </a>
        </div>

        {/* wskazówka przewijania na starcie */}
        <div
          className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] text-foreground/70 md:text-xs"
          style={{ opacity: ready ? clamp(1 - p / 0.04) : 0 }}
        >
          {isPl ? "PRZEWIŃ ↓" : "SCROLL ↓"}
        </div>
      </div>
    </section>
  );
}
