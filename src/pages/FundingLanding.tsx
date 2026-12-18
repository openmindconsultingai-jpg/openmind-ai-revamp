import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DecodeText from '@/components/fx/DecodeText';
import PageLayout from '@/components/PageLayout';
import Footer from '@/components/Footer';
import usePageMeta from '@/hooks/usePageMeta';
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { fundingLanding as copy, fundingLandingJsonLd, FUNDING_PHONE, KFS_SOURCE_URL } from '@/data/fundingLanding';
import {
  calculateKfsFunding,
  FUNDING_CONTACT_PATH,
  FUNDING_PATH,
  type CompanySize,
} from '@/lib/kfsFunding';
import { noWidows } from '@/lib/typography';
import isoLogo from '@/assets/iso9001-teal.png.asset.json';
import burLogo from '@/assets/parp-bur-light.png.asset.json';

const prose: React.CSSProperties = { textAlign: 'left', hyphens: 'auto' };
const money = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

const SIZE_OPTIONS: Array<{ value: CompanySize; label: string; hint: string }> = [
  { value: 'small', label: 'Do 9 osób', hint: 'do 90%' },
  { value: 'large', label: '10 osób i więcej', hint: 'do 70%' },
];

const SectionHeading = ({ text }: { text: string }) => (
  <h2 className="font-heading h-section-long mb-6">
    <span className="text-gradient"><DecodeText text={text} /></span>
  </h2>
);

const FundingCalculator = () => {
  const [people, setPeople] = useState('10');
  const [price, setPrice] = useState('1500');
  const [size, setSize] = useState<CompanySize>('small');
  const result = calculateKfsFunding({
    people: Number(people),
    pricePerPerson: Number(price.replace(',', '.')),
    size,
  });
  const percent = Math.round(result.rate * 100);

  return (
    <div className="fx-card grid gap-8 p-6 md:grid-cols-2 md:p-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="funding-people" className="mb-2 block font-sans text-sm font-medium text-foreground">
            Liczba osób na szkoleniu
          </label>
          <Input
            id="funding-people"
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
            value={people}
            onChange={(event) => setPeople(event.target.value)}
          />
        </div>
        <div>
          <label htmlFor="funding-price" className="mb-2 block font-sans text-sm font-medium text-foreground">
            Cena szkolenia za osobę (zł, przykład)
          </label>
          <Input
            id="funding-price"
            type="number"
            inputMode="decimal"
            min={0}
            step={50}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>
        <fieldset>
          <legend className="mb-2 font-sans text-sm font-medium text-foreground">Wielkość firmy</legend>
          <div className="grid grid-cols-2 gap-3">
            {SIZE_OPTIONS.map((option) => {
              const selected = size === option.value;
              return (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-md border p-3 text-center font-sans text-sm transition-colors ${
                    selected
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border text-muted-foreground hover:border-primary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="funding-size"
                    value={option.value}
                    checked={selected}
                    onChange={() => setSize(option.value)}
                    className="sr-only"
                  />
                  <span className="block font-medium">{option.label}</span>
                  <span className="mt-1 block text-xs text-primary">{option.hint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between gap-6" aria-live="polite">
        <dl className="space-y-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
            <dt className="font-sans text-sm text-muted-foreground">Koszt szkolenia</dt>
            <dd className="font-heading text-xl text-foreground" data-testid="funding-total">{money.format(result.total)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
            <dt className="font-sans text-sm text-muted-foreground">Dofinansowanie z KFS (do {percent}%)</dt>
            <dd className="font-heading text-3xl text-primary md:text-4xl" data-testid="funding-amount">{money.format(result.funding)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="font-sans text-sm text-muted-foreground">Twój wkład własny</dt>
            <dd className="font-heading text-xl text-foreground" data-testid="funding-own">{money.format(result.ownContribution)}</dd>
          </div>
        </dl>
        <div>
          <p className="mb-4 font-sans text-xs leading-relaxed text-muted-foreground" style={prose}>
            {copy.calculator.disclaimer}
          </p>
          <Link to={FUNDING_CONTACT_PATH} className="fx-button block px-5 py-3 text-center font-sans text-sm">
            {copy.primaryCta}
          </Link>
        </div>
      </div>
    </div>
  );
};

const FundingLanding = () => {
  const jsonLd = useMemo(() => fundingLandingJsonLd(), []);
  usePageMeta({
    title: copy.title,
    description: copy.description,
    keywords:
      'szkolenia AI z dofinansowaniem, KFS 2027, Krajowy Fundusz Szkoleniowy AI, dofinansowanie szkoleń AI, szkolenia AI BUR, Baza Usług Rozwojowych',
    path: FUNDING_PATH,
    jsonLd,
  });

  return (
    <PageLayout>
      <div className="fx-prose relative pb-8 pt-28 md:pt-32">
        <nav aria-label="Ścieżka nawigacji" className="container mx-auto mb-6 max-w-5xl px-6">
          <ol className="flex flex-wrap items-center gap-2 font-sans text-xs text-muted-foreground md:text-sm">
            <li><Link to="/" className="transition-colors hover:text-primary">Strona główna</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/szkolenia-ai" className="transition-colors hover:text-primary">Szkolenia AI</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-foreground/80">Dofinansowanie</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="fx-trace container mx-auto max-w-5xl px-6 text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-primary">
            {copy.badge}
          </p>
          <h1 className="font-heading h-display h-display-limited mb-6">
            <span className="text-gradient"><DecodeText text={copy.h1} accentLast /></span>
          </h1>
          <p
            className="fx-reveal mx-auto max-w-3xl font-sans text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl"
            style={prose}
          >
            {noWidows(copy.lead)}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to={FUNDING_CONTACT_PATH} className="fx-button px-8 py-4 font-sans text-base md:text-lg">
              {copy.primaryCta}
            </Link>
            <a href={FUNDING_PHONE.href} className="fx-button-outline px-8 py-4 font-sans text-base text-foreground md:text-lg">
              {copy.callCta}: {FUNDING_PHONE.label}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Link to="/aktualnosci/certyfikat-iso-9001" aria-label="Certyfikat ISO 9001">
              <img src={isoLogo.url} alt="ISO 9001" className="h-9 w-auto" width="92" height="36" loading="lazy" />
            </Link>
            <Link to="/aktualnosci/wpis-do-bazy-uslug-rozwojowych" aria-label="PARP, Baza Usług Rozwojowych">
              <img src={burLogo.url} alt="PARP Baza Usług Rozwojowych" className="h-12 w-auto" width="87" height="48" loading="lazy" />
            </Link>
          </div>
        </section>

        <div className="container mx-auto mt-16 max-w-5xl space-y-16 px-6 md:mt-24 md:space-y-24">
          {/* Calculator */}
          <section className="fx-trace fx-trace-offset" id="kalkulator">
            <SectionHeading text={copy.calculator.heading} />
            <p className="fx-reveal mb-3 font-sans text-base leading-relaxed text-foreground/85 md:text-lg" style={prose}>
              {copy.calculator.rule}
            </p>
            <p className="fx-reveal mb-8 font-sans text-sm leading-relaxed text-muted-foreground md:text-base" style={prose}>
              {copy.calculator.intro}
            </p>
            <FundingCalculator />
          </section>

          {/* Two paths */}
          <section className="fx-trace fx-trace-offset">
            <SectionHeading text={copy.paths.heading} />
            <div className="grid gap-5 md:grid-cols-2">
              {copy.paths.items.map((item) => (
                <div key={item.label} className="fx-card fx-reveal p-6 md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-primary">{item.label}</p>
                  <h3 className="mt-2 font-heading text-xl font-semibold text-foreground md:text-2xl">{item.title}</h3>
                  <p className="mt-2 font-heading text-2xl text-primary md:text-3xl">{item.rate}</p>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-muted-foreground md:text-base" style={prose}>
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Steps */}
          <section className="fx-trace fx-trace-offset">
            <SectionHeading text={copy.steps.heading} />
            <ol className="grid gap-4">
              {copy.steps.items.map((step, index) => (
                <li key={step.title} className="fx-card fx-reveal flex gap-5 p-5 md:p-6">
                  <span className="font-heading text-3xl leading-none text-primary md:text-4xl" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground md:text-xl">{step.title}</h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground md:text-base" style={prose}>
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 font-sans text-sm text-muted-foreground">
              Źródło:{' '}
              <a href={KFS_SOURCE_URL} target="_blank" rel="noopener noreferrer">
                {copy.sourceLabel}
              </a>
            </p>
          </section>

          {/* Trainings */}
          <section className="fx-trace fx-trace-offset">
            <SectionHeading text={copy.trainings.heading} />
            <p className="fx-reveal mb-8 font-sans text-base leading-relaxed text-foreground/85 md:text-lg" style={prose}>
              {copy.trainings.intro}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.trainings.items.map((item) => (
                <Link key={item.href} to={item.href} className="fx-card fx-reveal group p-5">
                  <h3 className="font-heading text-base font-semibold text-primary group-hover:text-primary/80">
                    {item.label}
                  </h3>
                  <span className="mt-3 inline-block font-sans text-sm text-muted-foreground">Zobacz program →</span>
                </Link>
              ))}
            </div>
            <p className="mt-6 font-sans text-sm">
              <Link to={copy.trainings.allHref}>{copy.trainings.allLabel}</Link>
            </p>
          </section>

          {/* Proof */}
          <section className="fx-trace fx-trace-offset">
            <SectionHeading text={copy.proof.heading} />
            <div className="grid gap-5 md:grid-cols-2">
              {copy.proof.credentials.map((item) => (
                <Link key={item.href} to={item.href} className="fx-card fx-reveal group p-6">
                  <h3 className="font-heading text-lg font-semibold text-primary group-hover:text-primary/80">
                    {item.label}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground" style={prose}>{item.text}</p>
                </Link>
              ))}
            </div>
            <h3 className="mb-4 mt-10 font-heading text-lg font-semibold text-foreground md:text-xl">
              {copy.proof.projectsHeading}
            </h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {copy.proof.projects.map((item) => (
                <li key={item.href} className="font-sans text-sm leading-relaxed md:text-base">
                  <Link to={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="fx-trace fx-trace-offset">
            <SectionHeading text={copy.faq.heading} />
            <Accordion type="single" collapsible className="w-full space-y-3">
              {copy.faq.items.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="fx-card fx-reveal px-5">
                  <AccordionTrigger className="text-left font-heading text-base font-semibold hover:no-underline md:text-lg">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-sm leading-relaxed text-muted-foreground md:text-base" style={prose}>
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>

        {/* Closing CTA */}
        <section className="fx-trace container mx-auto mb-12 mt-20 max-w-4xl px-6 text-center">
          <div
            className="rounded-3xl p-10 md:p-14"
            style={{
              background: 'linear-gradient(145deg, hsl(176 100% 43% / 0.08), hsl(220 15% 6% / 0.6))',
              border: '1px solid hsl(176 100% 43% / 0.25)',
            }}
          >
            <h2 className="font-heading h-section mb-4">
              <DecodeText text={copy.closing.heading} accentLast />
            </h2>
            <p className="fx-reveal mx-auto mb-6 max-w-2xl font-sans text-base text-muted-foreground md:text-lg">
              {copy.closing.text}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link to={FUNDING_CONTACT_PATH} className="fx-button px-8 py-4 font-sans text-base">
                {copy.primaryCta}
              </Link>
              <a href={FUNDING_PHONE.href} className="fx-button-outline px-8 py-4 font-sans text-base text-foreground">
                {copy.callCta}: {FUNDING_PHONE.label}
              </a>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl font-sans text-xs leading-relaxed text-muted-foreground">
            {copy.note}
          </p>
        </section>
      </div>
      <Footer />
    </PageLayout>
  );
};

export default FundingLanding;
