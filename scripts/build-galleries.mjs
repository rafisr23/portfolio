// Converts project UI screenshots into web-ready WebP files and writes a manifest the site reads.
//
//   design-assets/projects/<gallery>/<screens>       original screenshots (not deployed)
//   public/images/projects/<gallery>/<slug>.webp     full size
//   public/images/projects/<gallery>/<slug>-thumb.webp
//   src/data/galleries.json                          { <gallery>: { layout, ratio, screens: [...] } }
//
// File names set the order and the badge shown on each screen:
//   "(2.1).png"          -> step "2.1"                      (a step in a user flow)
//   "3-bin-capacity.png" -> order 3, label "Bin capacity"   (a named screen)
//   "overview.png"       -> label "Overview", sorted after numbered screens
//
// Layout is picked per gallery: screens that all share one aspect ratio get a uniform "grid";
// mixed ratios (e.g. dashboard pages) get a "masonry" layout with larger files so text stays legible.
//
// Run with: npm run galleries

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const SOURCE = 'design-assets/projects';
const OUTPUT = 'public/images/projects';
const MANIFEST = 'src/data/galleries.json';
const IMAGE = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const UNIFORM_TOLERANCE = 1.06; // max/min aspect ratio still treated as "the same shape"

const SIZES = {
  grid: { full: 1200, thumb: 480 },
  gridWide: { full: 1600, thumb: 960 },
  masonry: { full: 1800, thumb: 960 },
};

function parseName(file) {
  const base = file.slice(0, -extname(file).length).trim();
  const match = base.match(/^\(?(\d+(?:\.\d+)*)\)?(?:[\s._-]+(.+))?$/);
  const rawLabel = match ? match[2] : base;
  const label = rawLabel ? rawLabel.replace(/[-_]+/g, ' ').trim().replace(/^\w/, (c) => c.toUpperCase()) : null;
  return { step: match ? match[1] : null, label };
}

const compareSteps = (a, b) => {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? -1) - (pb[i] ?? -1);
    if (diff !== 0) return diff;
  }
  return 0;
};

const compareScreens = (a, b) => {
  if (a.step && b.step) return compareSteps(a.step, b.step);
  if (a.step || b.step) return a.step ? -1 : 1;
  return a.label.localeCompare(b.label);
};

const slugOf = ({ step, label }) =>
  label ? label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `step-${step.replace(/\./g, '-')}`;

async function buildGallery(name) {
  const files = (await readdir(join(SOURCE, name))).filter((f) => IMAGE.has(extname(f).toLowerCase()));
  const screens = [];
  for (const file of files) {
    const meta = await sharp(join(SOURCE, name, file)).metadata();
    screens.push({ file, ...parseName(file), ratio: meta.width / meta.height });
  }
  screens.sort(compareScreens);

  const ratios = screens.map((s) => s.ratio);
  const uniform = Math.max(...ratios) / Math.min(...ratios) <= UNIFORM_TOLERANCE;
  const ratio = [...ratios].sort((a, b) => a - b)[Math.floor(ratios.length / 2)];
  const layout = uniform ? 'grid' : 'masonry';
  const size = !uniform ? SIZES.masonry : ratio < 1 ? SIZES.grid : SIZES.gridWide;

  const outDir = join(OUTPUT, name);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const entries = [];
  for (const screen of screens) {
    const slug = slugOf(screen);
    const input = sharp(join(SOURCE, name, screen.file));
    const full = await input
      .clone()
      .resize({ width: size.full, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join(outDir, `${slug}.webp`));
    await input
      .clone()
      .resize({ width: size.thumb, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(join(outDir, `${slug}-thumb.webp`));

    entries.push({
      step: screen.step,
      label: screen.label,
      src: `/images/projects/${name}/${slug}.webp`,
      thumb: `/images/projects/${name}/${slug}-thumb.webp`,
      width: full.width,
      height: full.height,
    });
    console.log(`  ${(screen.label ?? screen.step).padEnd(26)} ${screen.file} -> ${slug}.webp (${(full.size / 1024).toFixed(0)} KB)`);
  }

  console.log(`  layout: ${layout}`);
  return { layout, ratio: Number(ratio.toFixed(3)), screens: entries };
}

const galleries = {};
for (const entry of await readdir(SOURCE, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  console.log(`${entry.name}:`);
  galleries[entry.name] = await buildGallery(entry.name);
}

await writeFile(MANIFEST, `${JSON.stringify(galleries, null, 2)}\n`);
console.log(`Wrote ${MANIFEST}`);
