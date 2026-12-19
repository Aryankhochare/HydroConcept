import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createClient } from '@sanity/client';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const rootDir = process.cwd();
loadEnvFile(path.join(rootDir, '.env.local'));
loadEnvFile(path.join(rootDir, '.env'));

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || projectId === 'your_sanity_project_id' || projectId === 'dummy-project-id') {
  console.error('Error: NEXT_PUBLIC_SANITY_PROJECT_ID is missing in .env.local');
  process.exit(1);
}
if (!token) {
  console.error('Error: SANITY_API_WRITE_TOKEN is missing in .env.local');
  process.exit(1);
}

const videosDir = process.argv[2] || process.env.REELS_DIR || 'C:\\Users\\Aryan\\Documents\\GitHub\\Videos';
const maxHomepageReels = 10;

if (!fs.existsSync(videosDir)) {
  console.error(`Error: Videos directory not found: ${videosDir}`);
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

function parseFilenameMeta(filename) {
  const base = path.basename(filename, path.extname(filename));
  // Expected format: <handle>_<unixTimestamp>_<mediaId>_<userId>
  const match = base.match(/^(.+?)_(\d{9,11})_\d+_\d+$/);
  const handle = match ? match[1] : base;
  const timestamp = match ? Number(match[2]) : 0;
  const isOfficial = /^hydro_concept/i.test(handle);
  return { handle, timestamp, isOfficial, base };
}

function makeDocId(filename) {
  const hash = crypto.createHash('sha1').update(filename).digest('hex').slice(0, 12);
  return `reel-video-${hash}`;
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return undefined;
  const rounded = Math.round(seconds);
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function getVideoDurationSeconds(videoPath) {
  try {
    const out = execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-show_entries',
        'format=duration',
        '-of',
        'default=noprint_wrappers=1:nokey=1',
        videoPath,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    ).trim();
    const val = parseFloat(out);
    return Number.isFinite(val) ? val : 0;
  } catch {
    return 0;
  }
}

function extractPosterFrame(videoPath, outJpgPath, durationSec) {
  // Seek to ~20% into the clip (clamped 0.8s..4s) to avoid black/fade-in intro frames
  const seekSec = durationSec > 0 ? Math.min(4, Math.max(0.8, durationSec * 0.2)) : 1;
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-ss',
      seekSec.toFixed(2),
      '-i',
      videoPath,
      '-frames:v',
      '1',
      '-q:v',
      '2',
      '-vf',
      "scale='min(720,iw)':-2",
      outJpgPath,
    ],
    { stdio: ['ignore', 'ignore', 'ignore'] }
  );
}

async function ensureReelsCategory() {
  await client.createIfNotExists({
    _id: 'gcat-reels',
    _type: 'galleryCategory',
    title: 'Video Reels & Clips',
    value: { _type: 'slug', current: 'reels' },
    order: 1,
  });
}

async function run() {
  const entries = fs
    .readdirSync(videosDir)
    .filter((f) => /\.(mp4|mov|webm|m4v)$/i.test(f));

  if (entries.length === 0) {
    console.log(`No video files found in ${videosDir}`);
    return;
  }

  // Sort: official Hydro Concept reels first (newest -> oldest), then collab/tagged reels (newest -> oldest)
  const items = entries
    .map((filename) => ({
      filename,
      fullPath: path.join(videosDir, filename),
      sizeMB: (fs.statSync(path.join(videosDir, filename)).size / (1024 * 1024)).toFixed(1),
      ...parseFilenameMeta(filename),
    }))
    .sort((a, b) => {
      if (a.isOfficial !== b.isOfficial) return a.isOfficial ? -1 : 1;
      if (a.timestamp !== b.timestamp) return b.timestamp - a.timestamp;
      return a.filename.localeCompare(b.filename);
    });

  console.log(`Found ${items.length} videos in ${videosDir}`);
  console.log(`Target Sanity project: ${projectId} (${dataset})`);
  console.log(`Top ${maxHomepageReels} will have showInReelsShowcase = true`);

  await ensureReelsCategory();

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hydro-reels-'));
  let uploaded = 0;
  let skipped = 0;

  try {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const order = i + 1;
      const docId = makeDocId(item.filename);
      const showInReelsShowcase = order <= maxHomepageReels;

      // Check if already uploaded with both video and cover image
      const existing = await client.fetch(
        `*[_id == $id][0]{ _id, "hasVideo": defined(video.asset), "hasCover": defined(coverImage.asset) }`,
        { id: docId }
      );

      if (existing?.hasVideo && existing?.hasCover) {
        await client
          .patch(docId)
          .set({ order, showInReelsShowcase })
          .commit();
        console.log(`[${order}/${items.length}] SKIP (already uploaded): ${item.filename}`);
        skipped++;
        continue;
      }

      const durationSec = getVideoDurationSeconds(item.fullPath);
      const durationLabel = formatDuration(durationSec);
      const posterPath = path.join(tempDir, `${docId}.jpg`);

      let coverImageRef;
      try {
        extractPosterFrame(item.fullPath, posterPath, durationSec);
        if (fs.existsSync(posterPath)) {
          const imgAsset = await client.assets.upload(
            'image',
            fs.createReadStream(posterPath),
            { filename: `${docId}.jpg` }
          );
          coverImageRef = {
            _type: 'image',
            asset: { _type: 'reference', _ref: imgAsset._id },
          };
        }
      } catch (err) {
        console.warn(`  Warning: could not extract poster frame for ${item.filename}:`, err.message);
      }

      console.log(
        `[${order}/${items.length}] Uploading ${item.filename} (${item.sizeMB} MB${durationLabel ? `, ${durationLabel}` : ''})${showInReelsShowcase ? ' [HOME TOP 10]' : ''}...`
      );

      const videoAsset = await client.assets.upload(
        'file',
        fs.createReadStream(item.fullPath),
        { filename: item.filename }
      );

      const title = item.isOfficial
        ? `Hydro Concept Reel ${String(order).padStart(2, '0')}`
        : `Collab Reel ${String(order).padStart(2, '0')} (@${item.handle})`;
      const vehicle = item.isOfficial ? 'Hydro Concept Studio' : `@${item.handle}`;

      const doc = {
        _id: docId,
        _type: 'galleryItem',
        title,
        type: 'reel',
        category: { _type: 'reference', _ref: 'gcat-reels' },
        vehicle,
        tag: item.isOfficial ? 'Studio Reel' : 'Community Feature',
        ...(durationLabel ? { duration: durationLabel } : {}),
        ...(coverImageRef ? { coverImage: coverImageRef } : {}),
        video: {
          _type: 'file',
          asset: { _type: 'reference', _ref: videoAsset._id },
        },
        showInReelsShowcase,
        featuredOnHome: false,
        featuredInAbout: false,
        order,
      };

      await client.createOrReplace(doc);
      uploaded++;
      console.log(`  ✓ Saved ${docId}${showInReelsShowcase ? ' (Homepage Reels)' : ' (Gallery)'}`);
    }
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }

  console.log(`\nDone! Uploaded: ${uploaded}, Skipped (existing): ${skipped}, Total: ${items.length}`);
}

run().catch((err) => {
  console.error('Upload failed:', err);
  process.exit(1);
});
