export type GiftFormat = "letter" | "museum" | "soundtrack" | "reasons" | "surprise" | "openwhen" | "timeline";
export type GiftTheme = "celestial" | "garden" | "sunset" | "cinema";

export interface SharedGift {
  name: string;
  occasion: string;
  signature: string;
  theme: GiftTheme;
  format: GiftFormat;
  note: string;
  details: string[];
  trackTitle?: string;
  trackArtist?: string;
  trackUrl?: string;
  surpriseQuestion?: string;
  surpriseAnswer?: string;
  surpriseNote?: string;
}

const FORMAT = new Set<GiftFormat>(["letter", "museum", "soundtrack", "reasons", "surprise", "openwhen", "timeline"]);
const THEME = new Set<GiftTheme>(["celestial", "garden", "sunset", "cinema"]);
const MAX_LINK_LENGTH = 12000;

function limited(value: unknown, maxLength: number, fallback = ""): string {
  return (typeof value === "string" ? value : fallback).slice(0, maxLength);
}

function cleanGift(value: unknown): SharedGift | null {
  if (!value || typeof value !== "object") return null;
  const draft = value as Record<string, unknown>;
  if (typeof draft.note !== "string" || typeof draft.name !== "string") return null;
  const format = FORMAT.has(draft.format as GiftFormat) ? draft.format as GiftFormat : "letter";
  const theme = THEME.has(draft.theme as GiftTheme) ? draft.theme as GiftTheme : "celestial";
  const details = Array.isArray(draft.details)
    ? draft.details.slice(0, 3).map((item) => limited(item, 600))
    : [];
  return {
    name: limited(draft.name, 48, "someone wonderful"),
    occasion: limited(draft.occasion, 80, "A little something for you"),
    signature: limited(draft.signature, 48, "With all my love"),
    theme,
    format,
    note: limited(draft.note, 12000),
    details,
    trackTitle: limited(draft.trackTitle, 80),
    trackArtist: limited(draft.trackArtist, 80),
    trackUrl: limited(draft.trackUrl, 400),
    surpriseQuestion: limited(draft.surpriseQuestion, 300),
    surpriseAnswer: limited(draft.surpriseAnswer, 600),
    surpriseNote: limited(draft.surpriseNote, 2000)
  };
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - base64.length % 4) % 4));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function binaryBlob(bytes: Uint8Array): Blob {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return new Blob([copy]);
}

async function readBounded(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    size += part.value.byteLength;
    if (size > 128 * 1024) {
      await reader.cancel();
      throw new Error("Gift payload is too large");
    }
    chunks.push(part.value);
  }
  const output = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return output;
}

async function gzip(bytes: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === "undefined") return null;
  try {
    const stream = binaryBlob(bytes).stream().pipeThrough(new CompressionStream("gzip"));
    return await readBounded(stream);
  } catch {
    return null;
  }
}

async function gunzip(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === "undefined") throw new Error("Unsupported compressed gift");
  const stream = binaryBlob(bytes).stream().pipeThrough(new DecompressionStream("gzip"));
  return readBounded(stream);
}

export async function createGiftLink(value: Record<string, unknown>): Promise<string> {
  const gift = cleanGift(value);
  if (!gift) throw new Error("Invalid gift draft");
  const json = new TextEncoder().encode(JSON.stringify(gift));
  const candidates: Array<{ prefix: string; bytes: Uint8Array }> = [{ prefix: "j1.", bytes: json }];
  const compressed = await gzip(json);
  if (compressed) candidates.push({ prefix: "g1.", bytes: compressed });
  candidates.sort((a, b) => a.bytes.length - b.bytes.length);
  const payload = candidates[0].prefix + toBase64Url(candidates[0].bytes);
  if (payload.length > MAX_LINK_LENGTH) throw new Error("Gift link is too long");
  const url = new URL(window.location.href);
  url.hash = "gift=" + payload;
  return url.href;
}

export async function readGiftFromLocation(): Promise<SharedGift | null> {
  const fragment = new URLSearchParams(window.location.hash.slice(1));
  const payload = fragment.get("gift");
  if (!payload || payload.length > MAX_LINK_LENGTH) return null;
  try {
    const version = payload.slice(0, 3);
    const bytes = fromBase64Url(payload.slice(3));
    const decoded = version === "g1."
      ? await gunzip(bytes)
      : version === "j1."
        ? bytes
        : null;
    if (!decoded) return null;
    return cleanGift(JSON.parse(new TextDecoder().decode(decoded)));
  } catch {
    return null;
  }
}
