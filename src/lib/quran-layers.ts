import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import arabicPayload from '../data/arabic-uthmani-payload.json';
import latinPayload from '../data/transliteration-en-payload.json';
interface ArabicChapter { id: number; notice: string; verses: { id: number; text: string }[] }
interface LatinChapter { id: number; verses: { id: number; transliteration: string }[] }
function unpack<T>(payload: { data: string; sha256: string }): T {
  const original = gunzipSync(Buffer.from(payload.data, 'base64'));
  if (createHash('sha256').update(original).digest('hex') !== payload.sha256) {
    throw new Error('Quran source integrity check failed');
  }
  return JSON.parse(original.toString('utf8')) as T;
}
const arabic = unpack<ArabicChapter[]>(arabicPayload);
const latin = unpack<LatinChapter[]>(latinPayload);
export type QuranLayers = { bismillah: { arabic: string; transliteration: string } | null; verses: Record<string, { arabic: string; transliteration: string }> };
export function getQuranLayers(number: string): QuranLayers | null {
  const s = Number(number);
  const ar = arabic[s-1]; const tr = latin[s-1];
  if (!ar || !tr || ar.id !== s || tr.id !== s) return null;
  if (ar.verses.length !== tr.verses.length) throw new Error(`Verse-count mismatch in surah ${s}`);
  let bismillah: QuranLayers['bismillah'] = null;
  const verses = Object.fromEntries(ar.verses.map((verse, i) => {
    const translit = tr.verses[i];
    if (verse.id !== translit.id || !verse.text || !translit.transliteration) throw new Error(`Verse mismatch in ${s}:${verse.id}`);
    let text = verse.text;
    // Tanzil stores the unnumbered opening phrase in ayah 1 for these surahs.
    // Display it on its own line; the original source bytes remain unchanged.
    if (i === 0 && s !== 1 && s !== 9) {
      const opening = text.match(/^(\S+\s+\S+\s+\S+\s+\S+)\s+([\s\S]+)$/u);
      if (!opening) throw new Error(`Missing opening phrase for ${s}`);
      bismillah = { arabic: opening[1], transliteration: latin[0].verses[0].transliteration };
      text = opening[2];
    }
    return [String(verse.id), { arabic: text, transliteration: translit.transliteration }];
  }));
  return { bismillah, verses };
}
