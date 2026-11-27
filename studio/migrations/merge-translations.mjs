/**
 * Merge per-language documents (document-internationalization) into one document
 * per entry with translated fields inside it. Images come from the language with
 * more of them (English on a tie); other shared fields from English.
 *
 * Run from studio/ (dry run prints the plan and writes migrations/out/plan.json):
 *   SANITY_STUDIO_DATASET=migration npx sanity exec migrations/merge-translations.mjs --with-user-token
 * Apply:
 *   SANITY_STUDIO_DATASET=migration npx sanity exec migrations/merge-translations.mjs --with-user-token -- --apply
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import sanityCli from 'sanity/cli';

const { getCliClient } = sanityCli;

const APPLY = process.argv.includes('--apply');
const client = getCliClient({ apiVersion: '2024-01-01' }).config({ perspective: 'raw' });
const dataset = client.config().dataset;

const MERGED_TYPES = ['project', 'journal'];
const SINGLETON_IDS = { home: 'home', about: 'about', footer: 'footer' };
const LEGAL_TYPES = ['privacyPolicy', 'legalNotice', 'cookiesPolicy'];
const SYSTEM_KEYS = ['_rev', '_createdAt', '_updatedAt', '_system'];

const notes = [];
const note = (message) => notes.push(message);

const isDraft = (id) => id.startsWith('drafts.');
const publishedId = (id) => id.replace(/^drafts\./, '');

const isEmpty = (value) =>
  value == null ||
  (typeof value === 'string' && value.trim() === '') ||
  (Array.isArray(value) && value.length === 0);

const clean = (document) => {
  const out = { ...document };
  for (const key of SYSTEM_KEYS) delete out[key];
  delete out.language;
  return out;
};

const isLocaleObject = (value) => value && typeof value === 'object' && /^locale/.test(value._type ?? '');

const locale = (type, en, es) => {
  // Already migrated (re-run): keep as is.
  if (isLocaleObject(en)) return en;
  if (isLocaleObject(es)) return es;
  const value = { _type: type };
  const enValue = isEmpty(en) ? undefined : en;
  const esValue = isEmpty(es) ? undefined : es;

  if (enValue !== undefined) value.en = enValue;
  else if (esValue !== undefined) value.en = esValue; // English is required; reuse Spanish text.
  // Identical Spanish text is left empty so it follows future English edits.
  const normalize = (item) => (typeof item === 'string' ? item.trim() : JSON.stringify(item));
  if (esValue !== undefined && normalize(esValue) !== normalize(value.en)) value.es = esValue;

  return value.en === undefined && value.es === undefined ? undefined : value;
};

const shared = (en, es) => (isEmpty(en) ? (isEmpty(es) ? en ?? es : es) : en);

const imageCount = (images) =>
  Array.isArray(images) ? images.filter((item) => item?.image?.asset || item?.image?._sanityAsset).length : 0;

/** Keep the gallery from the language with more images; English wins ties. */
const pickImages = (en, es, label) => {
  const enCount = imageCount(en);
  const esCount = imageCount(es);
  if (esCount > enCount) {
    note(`${label}: images taken from ES (${esCount} vs ${enCount})`);
    return es;
  }
  return en ?? es;
};

const slugify = (value) =>
  value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const mergeLocation = (en, es) => {
  if (!en && !es) return undefined;
  const base = en ?? es;
  const country = (key) => locale('localeString', en?.country?.[key], es?.country?.[key]);
  const out = { _type: 'location', place: shared(en?.place, es?.place) };
  const full = country('full');
  const short = country('short');
  if (full || short) {
    out.country = {};
    if (full) out.country.full = full;
    if (short) out.country.short = short;
  }
  if (base._type) out._type = base._type;
  return out;
};

const sectionImageCount = (sections) =>
  Array.isArray(sections) ? sections.reduce((sum, section) => sum + imageCount(section.images), 0) : 0;

const mergeDeeperSections = (en, es, label) => {
  const enSections = Array.isArray(en) ? en : [];
  const esSections = Array.isArray(es) ? es : [];
  if (enSections.length === 0 && esSections.length === 0) return undefined;

  const useEs = sectionImageCount(esSections) > sectionImageCount(enSections);
  const base = useEs ? esSections : enSections;
  const other = useEs ? enSections : esSections;
  if (useEs) note(`${label}: deeper sections taken from ES`);
  if (other.length > 0 && other.length !== base.length) {
    note(`${label}: deeper sections differ in count (EN ${enSections.length}, ES ${esSections.length}); other-language text dropped`);
  }
  const sameShape = other.length === base.length;

  return base.map((section, index) => {
    const match = sameShape ? other[index] : undefined;
    const enSection = useEs ? match : section;
    const esSection = useEs ? section : match;
    return {
      ...section,
      name: locale('localeString', enSection?.name, esSection?.name),
      description: locale('localeText', enSection?.description, esSection?.description),
    };
  });
};

const setIfDefined = (target, key, value) => {
  if (value === undefined) delete target[key];
  else target[key] = value;
};

/** Merge an EN and ES project/journal into one document keyed by the EN id. */
const mergeEntry = (en, es, id) => {
  const label = `${en?._type ?? es._type} "${en?.title ?? es?.title}"`;
  const base = clean(en ?? es);
  const other = es && en ? es : undefined;
  const enDoc = en ?? {};
  const esDoc = en ? es ?? {} : es;

  const out = { ...base, _id: id };

  // Shared fields: English value, Spanish when English is empty.
  if (other) {
    for (const key of Object.keys(other)) {
      if (key.startsWith('_') || key === 'language') continue;
      if (isEmpty(out[key]) && !isEmpty(other[key])) out[key] = other[key];
    }
  }

  setIfDefined(out, 'title', locale('localeString', enDoc.title, esDoc.title));
  setIfDefined(out, 'description', locale('localeText', enDoc.description, esDoc.description));
  setIfDefined(out, 'shortDescription', locale('localeText', enDoc.shortDescription, esDoc.shortDescription));
  setIfDefined(out, 'images', pickImages(enDoc.images, esDoc.images, label));

  if (out._type === 'project') {
    setIfDefined(out, 'location', mergeLocation(enDoc.location, esDoc.location));
    setIfDefined(out, 'deeperSections', mergeDeeperSections(enDoc.deeperSections, esDoc.deeperSections, label));
    if (en && es && en.selected !== es.selected && en.selected !== undefined && es.selected !== undefined) {
      note(`${label}: "selected" differed (EN ${en.selected}, ES ${es.selected}); kept EN`);
    }
  }

  // Slugs: shared slug from EN; real Spanish translations become slugEs.
  const enSlug = enDoc.slug?.current;
  const esSlug = esDoc.slug?.current;
  out.slug = enDoc.slug ?? esDoc.slug;
  if (en && es) delete out.slugEs; // recomputed below; keep an existing one on re-runs
  if (en && esSlug && enSlug && esSlug !== enSlug) {
    if (slugify(esSlug) === enSlug) {
      note(`${label}: ES slug "${esSlug}" dropped (same as EN "${enSlug}")`);
    } else {
      out.slugEs = { _type: 'slug', current: slugify(esSlug) };
      note(`${label}: ES slug kept as slugEs "${out.slugEs.current}"`);
    }
  }

  return out;
};

const remapRefs = (value, idMap) => {
  if (Array.isArray(value)) return value.map((item) => remapRefs(item, idMap));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      if (key === '_ref' && typeof item === 'string') {
        const target = idMap.get(item);
        out[key] = target ?? item;
        if (target) {
          delete out._weak;
        }
      } else {
        out[key] = remapRefs(item, idMap);
      }
    }
    return out;
  }
  return value;
};

/** Dedupe consecutive references to the same target (EN + ES both referenced). */
const dedupeRefArray = (items) => {
  if (!Array.isArray(items)) return items;
  const seen = new Set();
  return items.filter((item) => {
    if (!item?._ref) return true;
    if (seen.has(item._ref)) return false;
    seen.add(item._ref);
    return true;
  });
};

async function main() {
  const docs = await client.fetch('*[!(_id in path("_.**"))]');
  const byId = new Map(docs.map((doc) => [doc._id, doc]));
  const get = (id) => byId.get(id);

  const metas = docs.filter((doc) => doc._type === 'translation.metadata');
  const idMap = new Map(); // ES id -> EN id
  const pairs = []; // { enId, esId }

  for (const meta of metas) {
    const refs = Object.fromEntries((meta.translations ?? []).map((t) => [t.language, t.value?._ref]));
    const exists = (id) => id && (get(id) || get(`drafts.${id}`));
    if (exists(refs.en) && exists(refs.es)) {
      pairs.push({ enId: refs.en, esId: refs.es });
      idMap.set(refs.es, refs.en);
    }
  }

  const writes = [];
  const deletes = new Set(metas.map((meta) => meta._id));
  const handled = new Set();

  // Projects and journal entries.
  for (const { enId, esId } of pairs) {
    const type = (get(enId) ?? get(`drafts.${enId}`))._type;
    if (!MERGED_TYPES.includes(type)) continue;

    const enPub = get(enId);
    const esPub = get(esId);
    const enDraft = get(`drafts.${enId}`);
    const esDraft = get(`drafts.${esId}`);

    if (enPub || esPub) writes.push(mergeEntry(enPub ?? enDraft, esPub ?? esDraft, enId));
    if (enDraft || esDraft) writes.push(mergeEntry(enDraft ?? enPub, esDraft ?? esPub, `drafts.${enId}`));

    for (const id of [enId, esId, `drafts.${enId}`, `drafts.${esId}`]) handled.add(id);
    for (const id of [esId, `drafts.${esId}`]) if (get(id)) deletes.add(id);
  }

  // Credits (collaborators / photographers): when EN and ES point at different
  // name documents in the same position, they are the same entity named in two
  // languages. Keep the EN document, store the Spanish name as nameEs.
  const creditNameEs = new Map(); // EN credit id -> Spanish name
  for (const { enId, esId } of pairs) {
    const en = get(enId) ?? get(`drafts.${enId}`);
    const es = get(esId) ?? get(`drafts.${esId}`);
    if (!MERGED_TYPES.includes(en._type)) continue;
    for (const field of ['collaborators', 'photography']) {
      const enRefs = (en[field] ?? []).map((item) => item._ref);
      const esRefs = (es[field] ?? []).map((item) => item._ref);
      if (enRefs.length !== esRefs.length) {
        if (esRefs.length > 0 && enRefs.length > 0) note(`${en._type} "${en.title}": ${field} differ in count; kept EN`);
        continue;
      }
      enRefs.forEach((enRef, index) => {
        const esRef = esRefs[index];
        if (!esRef || esRef === enRef || !get(enRef) || !get(esRef)) return;
        const esName = get(esRef).name;
        if (esName && esName !== get(enRef).name) creditNameEs.set(enRef, esName);
        idMap.set(esRef, enRef);
        note(`${field}: "${esName}" folded into "${get(enRef).name}" as its Spanish name`);
      });
    }
  }
  for (const [creditId, nameEs] of creditNameEs) {
    writes.push({ ...clean(get(creditId)), nameEs });
  }

  // Unpaired projects/journals (e.g. a Spanish-only draft): convert in place.
  for (const doc of docs) {
    if (!MERGED_TYPES.includes(doc._type) || handled.has(doc._id)) continue;
    const isEs = doc.language === 'es';
    note(`unpaired ${doc._type} "${doc.title}" (${doc._id}, ${doc.language ?? 'no language'}) converted on its own`);
    writes.push(mergeEntry(isEs ? undefined : doc, isEs ? doc : undefined, doc._id));
  }

  // Singletons: home and about come from the EN document; footer is identical.
  const findLang = (type, language) =>
    docs.filter((doc) => doc._type === type && !isDraft(doc._id) && doc.language === language)[0];

  const enHome = findLang('home', 'en');
  if (enHome) {
    writes.push({ ...clean(enHome), _id: SINGLETON_IDS.home });
    for (const doc of docs.filter((d) => d._type === 'home')) {
      if (publishedId(doc._id) !== SINGLETON_IDS.home || isDraft(doc._id)) deletes.add(doc._id);
    }
    if (enHome._id !== SINGLETON_IDS.home) idMap.set(enHome._id, SINGLETON_IDS.home);
    note(`home: kept EN sections from ${enHome._id} as "home"; Spanish home discarded`);
  }

  const enAbout = findLang('about', 'en');
  const esAbout = findLang('about', 'es');
  if (enAbout) {
    const about = { ...clean(enAbout), _id: SINGLETON_IDS.about };
    about.studioDescription = locale('localeText', enAbout.studioDescription, esAbout?.studioDescription);
    about.imageSwiper = pickImages(enAbout.imageSwiper, esAbout?.imageSwiper, 'about');
    about.teamSections = (enAbout.teamSections ?? []).map((section, index) => ({
      ...section,
      title: locale('localeString', section.title, esAbout?.teamSections?.[index]?.title),
    }));
    for (const key of ['recognitions', 'initiatives']) {
      if (isEmpty(about[key]) && !isEmpty(esAbout?.[key])) about[key] = esAbout[key];
    }
    writes.push(about);
    for (const doc of docs.filter((d) => d._type === 'about')) {
      if (doc._id !== SINGLETON_IDS.about) deletes.add(doc._id);
    }
  }

  for (const doc of docs.filter((d) => d._type === 'footer')) {
    if (doc._id === SINGLETON_IDS.footer) writes.push(clean(doc));
    else deletes.add(doc._id);
  }

  for (const doc of docs.filter((d) => LEGAL_TYPES.includes(d._type) && 'language' in d)) {
    writes.push(clean(doc));
  }

  // Rewrite references to Spanish ids, then dedupe reference arrays.
  const finalWrites = writes.map((doc) => {
    const out = remapRefs(doc, idMap);
    for (const key of ['relatedProjects', 'relatedJournals', 'recognitions', 'initiatives']) {
      if (Array.isArray(out[key])) out[key] = dedupeRefArray(out[key]);
    }
    return out;
  });

  // Other documents that reference a Spanish id (should be none, but be safe).
  const writtenIds = new Set(finalWrites.map((doc) => doc._id));
  for (const doc of docs) {
    if (writtenIds.has(doc._id) || deletes.has(doc._id) || doc._type === 'translation.metadata') continue;
    const remapped = remapRefs(doc, idMap);
    if (JSON.stringify(remapped) !== JSON.stringify(doc)) {
      finalWrites.push(clean(remapped));
      note(`references remapped in ${doc._type} ${doc._id}`);
    }
  }

  // Credit documents folded into another one: delete unless still referenced elsewhere.
  for (const [fromId, toId] of idMap) {
    const from = get(fromId);
    if (!from || !['collaborator', 'photographer'].includes(from._type)) continue;
    const stillReferenced = finalWrites.some((doc) => JSON.stringify(doc).includes(`"_ref":"${fromId}"`));
    if (!stillReferenced) deletes.add(fromId);
    else note(`${from._type} ${fromId} still referenced; not deleted (merged into ${toId})`);
  }

  for (const doc of finalWrites) deletes.delete(doc._id);

  const outDir = join(dirname(fileURLToPath(import.meta.url)), 'out');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, `plan-${dataset}.json`),
    JSON.stringify({ dataset, writes: finalWrites, deletes: [...deletes], notes }, null, 2),
  );

  console.log(`Dataset: ${dataset}`);
  console.log(`Pairs found: ${pairs.length}`);
  console.log(`Documents to write: ${finalWrites.length}`);
  console.log(`Documents to delete: ${deletes.size}`);
  console.log('Notes:');
  for (const message of notes) console.log(`  - ${message}`);

  if (!APPLY) {
    console.log('\nDry run. Re-run with "-- --apply" to write.');
    return;
  }

  const transaction = client.transaction();
  for (const doc of finalWrites) transaction.createOrReplace(doc);
  for (const id of deletes) transaction.delete(id);
  const result = await transaction.commit({ visibility: 'sync' });
  console.log(`\nApplied: ${result.results.length} mutations (transaction ${result.transactionId}).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
