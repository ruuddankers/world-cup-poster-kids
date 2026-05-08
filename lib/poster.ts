export interface PosterData {
  name: string;
  country: string; // ISO code like "NL"
  createdAt: number;
}

export interface ScoreEntry {
  home: string;
  away: string;
}

export type Scores = Record<string, ScoreEntry>;

/** Encode poster data into a URL-safe base64 string */
export function encodePosterData(data: PosterData): string {
  const json = JSON.stringify(data);
  const b64 = Buffer.from(json, "utf8").toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

/** Decode URL-safe base64 string back to PosterData */
export function decodePosterData(id: string): PosterData | null {
  try {
    const b64 = id.replace(/-/g, "+").replace(/_/g, "/");
    const json = Buffer.from(b64, "base64").toString("utf8");
    return JSON.parse(json) as PosterData;
  } catch {
    return null;
  }
}

/** localStorage key for scores */
export function scoresKey(posterId: string): string {
  return `wk2026_scores_${posterId}`;
}
