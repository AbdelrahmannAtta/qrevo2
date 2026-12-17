import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import Anthropic from '@anthropic-ai/sdk';
import sharp from 'sharp';

type RawItem = { name: string; x: number; y: number; w: number };

const MEDIA: Record<string, 'image/jpeg' | 'image/png' | 'image/webp'> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
};

const PROMPT = `You are given a restaurant menu image.
Find every dish (name with its price or description).
Ignore section titles like "Breakfast", "Lunch", logos, and decorative text.
For each dish return:
- name: the dish name exactly as printed
- x: left edge of its text block, as a percentage (0-100) of the image width
- y: top edge of its text block, as a percentage (0-100) of the image height
- w: width of its text block, as a percentage (0-100) of the image width
Return ONLY valid JSON, no markdown, no explanation, in this shape:
{"items":[{"name":"...","x":0,"y":0,"w":0}]}`;

const clamp = (n: number) => Math.min(100, Math.max(0, n));

async function main() {
  const [, , inputArg, outArg = 'src/config/menuLayout.json'] = process.argv;
  if (!inputArg) throw new Error('Usage: npx tsx scripts/analyze-menu.ts <image> [out.json]');

  const path = resolve(inputArg);
  const mediaType = MEDIA[extname(path).toLowerCase()];
  if (!mediaType) throw new Error(`Unsupported image type: ${extname(path)}`);

  const buffer = readFileSync(path);
  const meta = await sharp(buffer).metadata();
  if (!meta.width || !meta.height) throw new Error('Could not read image size');

  // بيقرأ ANTHROPIC_API_KEY من متغيرات البيئة، ومفيش مفتاح في الكود
  const client = new Anthropic();

  const res = await client.messages.create({
    model: 'claude-sonnet-5-5',
    max_tokens: 3000,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: { type: 'base64', media_type: mediaType, data: buffer.toString('base64') },
          },
          { type: 'text', text: PROMPT },
        ],
      },
    ],
  });

  const text = res.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
  const parsed = JSON.parse(text.replace(/```json|```/g, '').trim()) as { items: RawItem[] };

  const items = parsed.items
    .filter((it) => it.name && Number.isFinite(it.x) && Number.isFinite(it.y) && Number.isFinite(it.w))
    .map((it) => ({
      name: it.name.trim(),
      x: clamp(it.x),
      y: clamp(it.y),
      w: clamp(it.w),
    }));

  const out = {
    aspectRatio: Number((meta.width / meta.height).toFixed(4)),
    items,
  };

  const outPath = resolve(outArg);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8');
  console.log(`Saved ${items.length} items to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
