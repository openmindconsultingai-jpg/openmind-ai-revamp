import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateKfsFunding, withKfsTitle, withKfsDescription } from '../src/lib/kfsFunding';
import { cityPageTitle, cityPageDescription } from '../src/data/cityContent/localSeo';

test('employers with up to 9 people get up to 90% from KFS', () => {
  const result = calculateKfsFunding({ people: 5, pricePerPerson: 2000, size: 'small' });
  assert.deepEqual(result, { total: 10000, rate: 0.9, funding: 9000, ownContribution: 1000 });
});

test('larger employers get up to 70% from KFS', () => {
  const result = calculateKfsFunding({ people: 20, pricePerPerson: 1500, size: 'large' });
  assert.deepEqual(result, { total: 30000, rate: 0.7, funding: 21000, ownContribution: 9000 });
});

test('empty or invalid calculator input gives zero amounts', () => {
  const result = calculateKfsFunding({ people: Number.NaN, pricePerPerson: -5, size: 'small' });
  assert.deepEqual(result, { total: 0, rate: 0.9, funding: 0, ownContribution: 0 });
});

test('training titles get the KFS suffix only when they stay short', () => {
  assert.equal(
    withKfsTitle('szkolenia-ai-dla-produkcji', 'Szkolenia AI dla produkcji i przemysłu | OpenMind AI'),
    'Szkolenia AI dla produkcji i przemysłu - do 90% z KFS | OpenMind',
  );
  const long = 'Szkolenia AI dla bardzo długiej nazwy branży, która nie zmieści się w tytule | OpenMind AI';
  assert.equal(withKfsTitle('szkolenia-ai-dla-x', long), long);
  assert.match(withKfsDescription('Krótki opis szkolenia. Dalsza część.'), /^Krótki opis szkolenia\. Do 90% dofinansowania z KFS, jesteśmy w BUR\. Dalsza część\.$/);
});

test('city titles use the locative and the funding promise', () => {
  const lodz = { name: 'Łódź', locative: 'Łodzi', genitive: 'Łodzi' };
  const voivodeship = { name: 'Łódzkie', locativeName: 'łódzkim', genitiveName: 'łódzkiego' };
  assert.equal(cityPageTitle(lodz), 'AI w Łodzi: szkolenia do 90% z KFS i wdrożenia | OpenMind');
  const description = cityPageDescription(lodz, voivodeship);
  assert.match(description, /^Szkolenia i wdrożenia AI w Łodzi: /);
  assert.match(description, /Do 90% dofinansowania z KFS, jesteśmy w BUR\./);
  assert.ok(description.length <= 160);
});
