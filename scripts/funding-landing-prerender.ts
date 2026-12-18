import { fundingLanding as copy, fundingLandingJsonLd, FUNDING_PHONE, KFS_SOURCE_URL } from '../src/data/fundingLanding';
import { FUNDING_CONTACT_PATH, FUNDING_PATH, KFS_TRAINING_BOX, isKfsTrainingSlug } from '../src/lib/kfsFunding';
import { buildCityFundingSection } from '../src/data/cityContent/localSeo';

const esc = (value: string) => value.replace(/[&<>"]/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
}[character] ?? character));

const links = (items: ReadonlyArray<{ href: string; label: string }>) =>
  `<ul>${items.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a></li>`).join('')}</ul>`;

/** Static copy of the funding landing page, in the same order as the React page. */
export function fundingLandingMeta() {
  const body = [
    `<p><strong>${esc(copy.badge)}</strong></p>`,
    `<p>${esc(copy.lead)}</p>`,
    `<p><a href="${esc(FUNDING_CONTACT_PATH)}">${esc(copy.primaryCta)}</a> <a href="${FUNDING_PHONE.href}">${esc(copy.callCta)}: ${FUNDING_PHONE.label}</a></p>`,
    `<h2>${esc(copy.calculator.heading)}</h2>`,
    `<p>${esc(copy.calculator.rule)}</p><p>${esc(copy.calculator.intro)}</p><p>${esc(copy.calculator.disclaimer)}</p>`,
    `<h2>${esc(copy.paths.heading)}</h2>`,
    ...copy.paths.items.map((item) => `<h3>${esc(item.title)}: ${esc(item.rate)}</h3><p>${esc(item.text)}</p>`),
    `<h2>${esc(copy.steps.heading)}</h2>`,
    `<ol>${copy.steps.items.map((step) => `<li><h3>${esc(step.title)}</h3><p>${esc(step.text)}</p></li>`).join('')}</ol>`,
    `<p>Źródło: <a href="${KFS_SOURCE_URL}" rel="noopener noreferrer">${esc(copy.sourceLabel)}</a></p>`,
    `<h2>${esc(copy.trainings.heading)}</h2><p>${esc(copy.trainings.intro)}</p>`,
    links(copy.trainings.items),
    `<p><a href="${copy.trainings.allHref}">${esc(copy.trainings.allLabel)}</a></p>`,
    `<h2>${esc(copy.proof.heading)}</h2>`,
    `<ul>${copy.proof.credentials.map((item) => `<li><a href="${item.href}">${esc(item.label)}</a>. ${esc(item.text)}</li>`).join('')}</ul>`,
    `<h3>${esc(copy.proof.projectsHeading)}</h3>`,
    links(copy.proof.projects),
    `<h2>${esc(copy.faq.heading)}</h2>`,
    ...copy.faq.items.map((item) => `<h3>${esc(item.q)}</h3><p>${esc(item.a)}</p>`),
    `<h2>${esc(copy.closing.heading)}</h2><p>${esc(copy.closing.text)}</p>`,
    `<p><small>${esc(copy.note)}</small></p>`,
  ].join('\n');
  return {
    route: FUNDING_PATH,
    meta: { title: copy.title, description: copy.description, h1: esc(copy.h1), body, jsonLd: fundingLandingJsonLd() },
  };
}

/** Static KFS box for training pages, shown right after the page heading. */
export function kfsTrainingBoxPrerender(routePath: string): string {
  const slug = routePath.replace(/^\/services\//, '/').slice(1);
  if (slug.includes('/') || !isKfsTrainingSlug(slug) || routePath === FUNDING_PATH) return '';
  return `<aside data-kfs-box><p><strong>${esc(KFS_TRAINING_BOX.heading)}</strong></p><p>${esc(KFS_TRAINING_BOX.body)} <a href="${FUNDING_PATH}">${esc(KFS_TRAINING_BOX.cta)}</a></p></aside>`;
}

/** Static funding section for a city page. */
export function cityFundingPrerender(city: { name: string; locative: string; genitive: string }): string {
  const section = buildCityFundingSection(city);
  return `<h2>${esc(section.heading)}</h2>${section.paragraphs.map((text) => `<p>${esc(text)}</p>`).join('')}<p><a href="${FUNDING_PATH}">${esc(section.cta)}</a></p>`;
}
