/**
 * Copy for /szkolenia-ai-z-dofinansowaniem. Shared by the React page and the
 * static prerender so the text is identical before and after hydration.
 */
import { FUNDING_PATH } from '../lib/kfsFunding';
import { SEO_SITE } from '../lib/seoUrls';

export const FUNDING_PHONE = { href: 'tel:+48693016974', label: '+48 693 016 974' } as const;
export const KFS_SOURCE_URL = 'https://psz.praca.gov.pl/kfs-2027';

export const fundingLanding = {
  title: 'Szkolenia AI z dofinansowaniem KFS 2027 - do 90% | OpenMind AI',
  description:
    'Szkolenia AI z dofinansowaniem KFS 2027: do 90% kosztów. Jesteśmy w BUR, pomożemy z wnioskiem do urzędu pracy. Sprawdź bezpłatnie, ile dostaniesz.',
  badge: 'Nabory KFS 2027 · do 90% dofinansowania',
  h1: 'Szkolenia AI dla Twojego zespołu. Nawet 90% kosztów pokryje KFS',
  lead:
    'Ruszają nabory do Krajowego Funduszu Szkoleniowego na 2027 rok, a sztuczna inteligencja jest wprost wymieniona w priorytetach ministra. Jesteśmy wpisani do Bazy Usług Rozwojowych PARP, więc spełniamy wymóg formalny wobec firm, które prowadzą szkolenia z KFS. Bezpłatnie sprawdzimy, ile możesz dostać, i przeprowadzimy Cię przez wniosek krok po kroku.',
  primaryCta: 'Sprawdź, ile dostaniesz',
  callCta: 'Zadzwoń',
  calculator: {
    heading: 'Ile zapłacisz',
    intro:
      'Wpisz liczbę osób i cenę szkolenia za osobę. Kwoty w kalkulatorze to przykład, a nie nasza oferta. Wycenę przygotujemy po krótkiej rozmowie.',
    rule:
      'Pracodawcy zatrudniający do 9 osób, także bez pracowników, mogą otrzymać do 90% kosztów. Więksi pracodawcy do 70%.',
    disclaimer:
      'Kalkulator pokazuje najwyższy możliwy udział dofinansowania. O przyznaniu i wysokości środków decyduje urząd pracy.',
  },
  paths: {
    heading: 'Dwie ścieżki dofinansowania',
    items: [
      {
        label: 'KFS',
        title: 'Krajowy Fundusz Szkoleniowy',
        rate: 'do 90% lub do 70%',
        text:
          'Do 90% kosztów dla pracodawców zatrudniających do 9 osób, także bez pracowników, i do 70% dla większych. Wniosek składasz elektronicznie do powiatowego urzędu pracy właściwego dla siedziby firmy. Terminy naborów każdy urząd ustala osobno. Wsparcie z KFS to pomoc de minimis.',
      },
      {
        label: 'BUR',
        title: 'Baza Usług Rozwojowych w regionie',
        rate: 'zwykle 50-80%',
        text:
          'Dofinansowanie przez Bazę Usług Rozwojowych z regionalnych programów Fundusze Europejskie 2021-2027. Zwykle od 50 do 80%, zależnie od województwa i operatora. Pomożemy sprawdzić, jakie zasady obowiązują w Twoim regionie.',
      },
    ],
  },
  steps: {
    heading: '5 kroków do dofinansowania z KFS',
    items: [
      {
        title: 'Sprawdź nabór w swoim urzędzie pracy',
        text:
          'Terminy ustala każdy powiatowy urząd pracy osobno. Pierwsze nabory na 2027 rok zwykle ruszają na początku roku, a środki szybko się kończą.',
      },
      {
        title: 'Dobierz szkolenie do priorytetu AI',
        text:
          'Priorytet nr 4 KFS 2027 to kształcenie ustawiczne w związku z zastosowaniem w firmach nowych procesów, technologii i narzędzi pracy, ze szczególnym uwzględnieniem umiejętności cyfrowych i AI. Pomożemy dopasować program do tego priorytetu.',
      },
      {
        title: 'Wybierz firmę szkoleniową z BUR',
        text:
          'Od 2026 roku szkolenia z KFS może prowadzić wyłącznie firma wpisana do Bazy Usług Rozwojowych PARP. OpenMind AI Consulting jest w BUR.',
      },
      {
        title: 'Złóż wniosek przez konto praca.gov.pl',
        text:
          'Wniosek składa pracodawca, elektronicznie, do urzędu pracy właściwego dla siedziby firmy. Przygotujemy program, wycenę i informacje potrzebne do wniosku.',
      },
      {
        title: 'Podpisz umowę i zrealizuj szkolenie',
        text:
          'Szkolenie musi się odbyć po podpisaniu umowy z urzędem pracy. Termin ustalimy tak, żeby pasował do pracy Twojego zespołu.',
      },
    ],
  },
  trainings: {
    heading: 'Szkolenia, które możesz zgłosić do dofinansowania',
    intro:
      'Każdy program dopasowujemy do branży i zadań zespołu. O tym, czy szkolenie zostanie objęte wsparciem, decyduje urząd pracy.',
    items: [
      { href: '/szkolenia-microsoft-copilot', label: 'Szkolenia Microsoft Copilot' },
      { href: '/szkolenia-ai-dla-msp', label: 'Szkolenia AI dla MŚP' },
      { href: '/szkolenia-ai-dla-jdg', label: 'Szkolenia AI dla JDG' },
      { href: '/szkolenia-ai-dla-urzedow', label: 'Szkolenia AI dla urzędów' },
      { href: '/szkolenia-ai-dla-ksiegowych', label: 'Szkolenia AI dla księgowych' },
      { href: '/szkolenia-ai-dla-hr', label: 'Szkolenia AI dla HR' },
      { href: '/szkolenia-ai-stacjonarne', label: 'Szkolenia AI stacjonarne' },
      { href: '/szkolenia-ai-online', label: 'Szkolenia AI online' },
    ],
    allHref: '/szkolenia-ai',
    allLabel: 'Zobacz wszystkie szkolenia AI',
  },
  proof: {
    heading: 'Dlaczego my',
    credentials: [
      {
        href: '/aktualnosci/certyfikat-iso-9001',
        label: 'Certyfikat ISO 9001',
        text: 'System zarządzania jakością zgodny z normą ISO 9001.',
      },
      {
        href: '/aktualnosci/wpis-do-bazy-uslug-rozwojowych',
        label: 'Wpis do Bazy Usług Rozwojowych PARP',
        text: 'Jesteśmy w BUR, więc możemy prowadzić szkolenia finansowane z KFS.',
      },
    ],
    projectsHeading: 'Wybrane realizacje',
    projects: [
      { href: '/aktualnosci/dps-nowe-bielice-trzy-dni-z-ai', label: 'Trzy dni z AI w Domu Pomocy Społecznej w Nowych Bielicach' },
      { href: '/aktualnosci/sim-malopolska-szkolenie-ai', label: 'Claude, ChatGPT, Copilot i Gemini w jeden dzień. Szkolenie dla SIM Małopolska' },
      { href: '/aktualnosci/zsa-slupsk-szkolenie-chatgpt-copilot', label: 'Szkolenie z ChatGPT i Copilota w Zespole Szkół Agrotechnicznych w Słupsku' },
      { href: '/aktualnosci/szkolenie-ms-office-copilot-lobez', label: '4-dniowe szkolenie z MS Office i Copilota w Łobzie' },
    ],
  },
  faq: {
    heading: 'Najczęstsze pytania o dofinansowanie',
    items: [
      {
        q: 'Kto może złożyć wniosek o dofinansowanie z KFS?',
        a: 'Wniosek składa pracodawca, elektronicznie, do powiatowego urzędu pracy właściwego dla siedziby firmy. Wyższy pułap, do 90% kosztów, dotyczy pracodawców zatrudniających do 9 osób.',
      },
      {
        q: 'Ile dofinansowania mogę dostać?',
        a: 'Z KFS do 90% kosztów szkolenia, jeśli zatrudniasz do 9 osób, i do 70% w większych firmach. W drugiej ścieżce, przez Bazę Usług Rozwojowych z programów regionalnych, zwykle od 50 do 80%, zależnie od województwa i operatora. O przyznaniu i wysokości wsparcia decyduje urząd pracy lub operator regionalny.',
      },
      {
        q: 'Czy jednoosobowa działalność bez pracowników może skorzystać z KFS?',
        a: 'Przepisy przewidują pułap do 90% także dla podmiotów bez pracowników. O tym, czy Twoja działalność spełnia warunki danego naboru, decyduje urząd pracy. Pomożemy to sprawdzić przed złożeniem wniosku.',
      },
      {
        q: 'Kiedy ruszają nabory KFS na 2027 rok?',
        a: 'Terminy ustala każdy powiatowy urząd pracy osobno. Pierwsze nabory na 2027 rok zwykle ruszają na początku roku, a środki szybko się kończą, dlatego warto przygotować wniosek wcześniej.',
      },
      {
        q: 'Czy szkolenie online kwalifikuje się do dofinansowania?',
        a: 'To zależy od urzędu pracy. Każdy urząd określa własne zasady naboru, dlatego formę szkolenia warto potwierdzić przed złożeniem wniosku. Prowadzimy szkolenia stacjonarnie i online, więc dopasujemy formę do wymagań urzędu.',
      },
      {
        q: 'Co to jest pomoc de minimis?',
        a: 'Wsparcie z KFS jest pomocą de minimis, czyli pomocą publiczną o niewielkiej wartości, objętą limitem dla jednego przedsiębiorstwa. We wniosku podaje się informacje o pomocy de minimis otrzymanej wcześniej.',
      },
      {
        q: 'Czy szkolenie może się odbyć przed podpisaniem umowy z urzędem?',
        a: 'Nie. Szkolenie musi się odbyć po podpisaniu umowy z urzędem pracy.',
      },
      {
        q: 'Czy pomożecie z wnioskiem?',
        a: 'Tak. Bezpłatnie sprawdzimy, ile możesz dostać, dobierzemy szkolenie do priorytetu AI oraz przygotujemy program i wycenę do wniosku. Wniosek składa pracodawca ze swojego konta praca.gov.pl, a my przeprowadzimy Cię przez kolejne kroki.',
      },
    ],
  },
  closing: {
    heading: 'Sprawdź, ile dostaniesz na szkolenie AI',
    text: 'Napisz lub zadzwoń. Rozmowa jest bezpłatna i do niczego nie zobowiązuje.',
  },
  note:
    'O przyznaniu środków decyduje urząd pracy lub operator regionalny. Informacje zgodne ze stanem prawnym na grudzień 2026.',
  sourceLabel: 'Priorytety KFS 2027 na psz.praca.gov.pl',
} as const;

export function fundingLandingJsonLd() {
  const url = `${SEO_SITE}${FUNDING_PATH}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Szkolenia AI z dofinansowaniem KFS 2027',
        description: fundingLanding.description,
        url,
        serviceType: 'Szkolenia AI',
        provider: { '@type': 'Organization', name: 'OpenMind AI Consulting', url: `${SEO_SITE}/` },
        areaServed: { '@type': 'Country', name: 'Polska' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: fundingLanding.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${SEO_SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Szkolenia AI', item: `${SEO_SITE}/szkolenia-ai` },
          { '@type': 'ListItem', position: 3, name: 'Szkolenia AI z dofinansowaniem', item: url },
        ],
      },
    ],
  };
}
