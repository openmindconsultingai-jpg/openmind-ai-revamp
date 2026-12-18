import DecodeText from '@/components/fx/DecodeText';
import BurFundingBanner from '@/components/BurFundingBanner';
import { hasFundingBanner } from '@/lib/fundingBanner';
import { useMemo } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import PageLayout from '@/components/PageLayout';
import Footer from '@/components/Footer';
import ServiceAreas from '@/components/ServiceAreas';
import usePageMeta from '@/hooks/usePageMeta';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  bodySections,
  extractFaq,
  services,
  servicesList,
  INDUSTRY_TRAINING_SLUGS,
  type ServiceEntry,
} from '@/data/services';
import { voivodeships } from '@/data/voivodeships';
import { FUNDING_PATH, KFS_TRAINING_BOX, isKfsTrainingSlug } from '@/lib/kfsFunding';

/** Normalize a voivodeship display name for matching (strip "Woj." / accents / case). */
const normVoiv = (s: string) =>
  s
    .toLowerCase()
    .replace(/^woj\.?\s*/i, '')
    .replace(/[.\s-]+/g, '-')
    .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e')
    .replace(/ł/g, 'l').replace(/ń/g, 'n').replace(/ó/g, 'o')
    .replace(/ś/g, 's').replace(/ż/g, 'z').replace(/ź/g, 'z')
    .trim();

const voivBySlug = new Map(voivodeships.map((v) => [v.slug, v]));

/** Given an <h3> like "Woj. dolnośląskie" return the matching voivodeship, if any. */
function matchVoivodeship(h3: string) {
  const key = normVoiv(h3);
  return voivBySlug.get(key);
}

/** Given a bullet like "Szkolenia AI Wrocław" find the matching city in `v`. */
function matchCity(text: string, v: { cities: { name: string; slug: string }[] }) {
  // Longest name first, to prefer "Nakło nad Notecią" over "Nakło".
  const cities = [...v.cities].sort((a, b) => b.name.length - a.name.length);
  return cities.find((c) => text.includes(c.name));
}

const FORMAT_LINKS: Record<string, string> = {
  stacjonar: '/szkolenia-ai-stacjonarne',
  online: '/szkolenia-ai-online',
  indywidua: '/szkolenia-ai-indywidualne',
  '1:1': '/szkolenia-ai-indywidualne',
};

/** Map a "Formaty" sub-card heading to a matching format landing page. */
function formatHref(h3: string): string | null {
  const lower = h3.toLowerCase();
  for (const [key, href] of Object.entries(FORMAT_LINKS)) {
    if (lower.includes(key)) return href;
  }
  return null;
}

interface Props {
  /** Explicit slug; when omitted, taken from route param `slug`. */
  slugOverride?: string;
}

const justify: React.CSSProperties = {
  textAlign: 'left',
  hyphens: 'auto' as React.CSSProperties['hyphens'],
};

/**
 * Generic template for all 9 service SEO landing pages.
 * Content comes from src/data/services/*.json (mirrors of the .htm prototypes).
 * Explicitly icon-free per user request.
 */
const ServiceLandingPage = ({ slugOverride }: Props) => {
  const { pathname } = useLocation();
  const params = useParams<{ slug?: string }>();
  const slug = slugOverride ?? params.slug ?? pathname.replace(/^\/+|\.html$|\/+$/g, '');
  const entry: ServiceEntry | undefined = services[slug];

  // Keep hook order stable — early-return only after hooks have run.
  const safe: ServiceEntry = entry ?? servicesList[0];

  const faq = useMemo(() => extractFaq(safe.data), [safe]);
  const sections = useMemo(() => bodySections(safe.data), [safe]);

  const jsonLd = useMemo(
    () => ({ '@context': 'https://schema.org', '@graph': safe.data.jsonld }),
    [safe],
  );

  usePageMeta({
    title: safe.data.title,
    description: safe.data.description,
    path: safe.path,
    jsonLd,
  });

  if (!entry) return <Navigate to="/services" replace />;

  const related = servicesList.filter((s) => s.slug !== safe.slug).slice(0, 6);

  // Industry-specific training pages get a breadcrumb: Home > Szkolenia AI > current
  const isIndustry = INDUSTRY_TRAINING_SLUGS.includes(safe.slug);
  // Hub page (/szkolenia-ai) shows the "industries" grid before the body.
  const isTrainingsHub = safe.slug === 'szkolenia-ai';
  const industries = servicesList.filter((s) => INDUSTRY_TRAINING_SLUGS.includes(s.slug));
  // Extra hub cards (per user request): also show AI dla szkół + Szkolenia 1:1 on trainings hub
  const trainingsHubExtras = ['ai-dla-szkol', 'szkolenia-ai-indywidualne']
    .map((sl) => services[sl])
    .filter((x): x is ServiceEntry => Boolean(x));

  return (
    <PageLayout>
      <main className="fx-prose relative pt-28 md:pt-32 pb-8">
        {hasFundingBanner(pathname) && <BurFundingBanner />}

        {/* Breadcrumbs — industry training pages */}
        {isIndustry && (
          <nav
            aria-label="Ścieżka nawigacji"
            className="container mx-auto px-6 max-w-5xl mb-6"
          >
            <ol className="flex flex-wrap items-center gap-2 font-sans text-xs md:text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Strona główna
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/szkolenia-ai" className="hover:text-primary transition-colors">
                  Szkolenia AI
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground/80">{safe.navLabel}</li>
            </ol>
          </nav>
        )}

        {/* Hero */}
        <section className="fx-trace container mx-auto px-6 max-w-5xl text-center">
          <h1 className="font-heading h-display h-display-limited mb-6">
            <span className="text-gradient"><DecodeText text={safe.data.h1} accentLast /></span>
          </h1>
          <p
            className="fx-reveal font-sans text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            style={justify}
          >
            {safe.shortDesc}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact">
              <Button size="lg">
                Zapytaj o ofertę
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg">
                Zobacz wszystkie usługi
              </Button>
            </Link>
          </div>
          {isKfsTrainingSlug(safe.slug) && (
            <aside
              data-kfs-box
              aria-label="Dofinansowanie z KFS"
              className="mx-auto mt-8 flex max-w-3xl flex-col items-start gap-3 rounded-md border border-primary/40 bg-primary/5 p-4 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-5"
            >
              <div>
                <p className="font-heading text-base font-semibold text-foreground md:text-lg">
                  {KFS_TRAINING_BOX.heading}
                </p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-muted-foreground md:text-sm" style={justify}>
                  {KFS_TRAINING_BOX.body}
                </p>
              </div>
              <Link to={FUNDING_PATH} className="fx-button shrink-0 whitespace-nowrap px-4 py-2 font-sans text-sm">
                {KFS_TRAINING_BOX.cta}
              </Link>
            </aside>
          )}
        </section>

        {/* Industry categories grid — only on /szkolenia-ai */}
        {isTrainingsHub && (industries.length > 0 || trainingsHubExtras.length > 0) && (
          <section className="fx-trace container mx-auto px-6 max-w-6xl mt-16 md:mt-24">
            <h2 className="font-heading h-section text-center mb-4">
              <span className="text-gradient">
                <DecodeText text={'Szkolenia AI dopasowane do Twojej branży i roli'} accentLast />
              </span>
            </h2>
            <p
              className="fx-reveal font-sans text-base md:text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-10"
              style={justify}
            >
              Każda branża ma inne procesy, ryzyka i przepisy. Dlatego oprócz formatów oferujemy
              programy branżowe — z ćwiczeniami na dokumentach i zadaniach typowych dla Twojej pracy.
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[...industries, ...trainingsHubExtras].map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  className="fx-card fx-reveal group p-6 md:p-7"
                >
                  <h3 className="font-heading text-base md:text-lg font-semibold text-primary group-hover:text-primary/80 mb-2">
                    {s.navLabel}
                  </h3>
                  <p
                    className="font-sans text-sm text-muted-foreground leading-relaxed"
                    style={justify}
                  >
                    {s.shortDesc}
                  </p>
                  <span className="mt-3 inline-block font-sans text-sm font-semibold text-primary">
                    Zobacz program →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Body sections */}
        <div className="container mx-auto px-6 max-w-5xl mt-16 md:mt-24 space-y-16 md:space-y-24">
          {sections.map((sec, si) => {
            const isFormaty = /^Formaty/i.test(sec.h2);
            return (
              <section key={si} className="fx-trace fx-trace-offset">
                <h2 className="font-heading h-section-long mb-6">
                  <span className="text-gradient"><DecodeText text={sec.h2} /></span>
                </h2>

                {sec.p.length > 0 && (
                  <div
                    className="space-y-4 font-sans text-base md:text-lg leading-relaxed text-foreground/85"
                    style={justify}
                  >
                    {sec.p.map((p, i) => (
                      <p key={i} className="fx-reveal">{p}</p>
                    ))}
                  </div>
                )}

                {sec.li.length > 0 && (
                  <ul className="mt-4 grid gap-3 md:grid-cols-2">
                    {sec.li.map((li, i) => (
                      <li
                        key={i}
                        className="fx-card fx-reveal p-4 font-sans text-sm md:text-base text-foreground/85"
                      >
                        {li}
                      </li>
                    ))}
                  </ul>
                )}

                {sec.subs.length > 0 && (
                  <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {sec.subs.map((sub, i) => {
                      const href = isFormaty ? formatHref(sub.h3) : null;
                      const inner = (
                        <>
                          <h3 className="font-heading text-lg md:text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                            {sub.h3}
                          </h3>
                          {sub.p.map((p, j) => (
                            <p
                              key={j}
                              className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed"
                              style={justify}
                            >
                              {p}
                            </p>
                          ))}
                          {sub.li.length > 0 && (
                            (() => {
                              const voiv = matchVoivodeship(sub.h3);
                              return (
                                <ul className="mt-3 space-y-1.5 font-sans text-sm text-muted-foreground list-disc list-inside">
                                  {sub.li.map((li, j) => {
                                    const city = voiv ? matchCity(li, voiv) : null;
                                    return (
                                      <li key={j}>
                                        {city && voiv ? (
                                          <Link
                                            to={`/gdzie-dzialamy/${voiv.slug}/${city.slug}`}
                                            className="text-foreground/85 hover:text-primary underline-offset-2 hover:underline transition-colors"
                                          >
                                            {li}
                                          </Link>
                                        ) : (
                                          li
                                        )}
                                      </li>
                                    );
                                  })}
                                </ul>
                              );
                            })()
                          )}
                          {href && (
                            <span className="mt-4 inline-block font-sans text-sm font-semibold text-primary">
                              Zobacz format →
                            </span>
                          )}
                        </>
                      );
                      return href ? (
                        <Link
                          key={i}
                          to={href}
                          className="fx-card fx-reveal group p-6 md:p-7"
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div key={i} className="fx-card fx-reveal group p-6 md:p-7">
                          {inner}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>


        {/* City listing — only on flagged services */}
        {safe.showCities && (
          <ServiceAreas
            id={`gdzie-${safe.slug}`}
            heading={`${safe.navLabel} w Twoim mieście`}
            sub={`Działamy w całej Polsce — zdalnie i stacjonarnie. Wybierz miasto, aby zobaczyć szczegóły lokalnej oferty.`}
            anchorPrefix={safe.citiesAnchorPrefix ?? safe.navLabel}
          />
        )}

        {/* FAQ */}
        {faq.length > 0 && (
          <section className="fx-trace container mx-auto px-6 max-w-4xl mt-20 md:mt-28">
            <h2 className="font-heading h-section text-center mb-10">
              <span className="text-gradient"><DecodeText text={'Najczęstsze pytania'} accentLast /></span>
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="fx-card fx-reveal px-5"
                >
                  <AccordionTrigger className="text-left font-heading text-base md:text-lg font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent
                    className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed"
                    style={justify}
                  >
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        {/* Related services — text-only cards, no icons */}
        <section className="fx-trace container mx-auto px-6 max-w-6xl mt-20 md:mt-28">
          <h2 className="font-heading h-section text-center mb-10">
            <span className="text-gradient"><DecodeText text={'Pozostałe usługi'} accentLast /></span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <Link
                key={s.slug}
                to={s.path}
                className="fx-card fx-reveal group p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-primary group-hover:text-primary/80 mb-2">
                  {s.navLabel}
                </h3>
                <p
                  className="font-sans text-sm text-muted-foreground leading-relaxed"
                  style={justify}
                >
                  {s.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="fx-trace container mx-auto px-6 max-w-4xl mt-20 mb-24 text-center">
          <div
            className="rounded-3xl p-10 md:p-14"
            style={{
              background:
                'linear-gradient(145deg, hsl(176 100% 43% / 0.08), hsl(220 15% 6% / 0.6))',
              border: '1px solid hsl(176 100% 43% / 0.25)',
            }}
          >
            <h2 className="font-heading h-section mb-4">
              <DecodeText text={'Porozmawiajmy o Twoim projekcie'} accentLast />
            </h2>
            <p
              className="fx-reveal font-sans text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-6"
              style={justify}
            >
              Pierwsza konsultacja (30–45 minut, online lub w naszej siedzibie) jest zawsze
              bezpłatna i niezobowiązująca. Odpowiadamy w ciągu 24 godzin w dni robocze.
            </p>
            <Link to="/contact">
              <Button size="lg">
                Napisz do nas przez formularz
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </PageLayout>
  );
};

export default ServiceLandingPage;
