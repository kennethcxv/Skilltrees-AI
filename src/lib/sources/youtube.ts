/**
 * YouTube ingestion pipeline.
 *
 * MVP behavior: we parse and validate the video ID, then fall back to a
 * synthesized "transcript brief" built from the user's topic hint so path
 * generation always succeeds offline.
 *
 * PRODUCTION: replace `fetchTranscript` with a real pipeline:
 *   1. Try YouTube timedtext captions (e.g. the `youtube-transcript` npm
 *      package or InnerTube captions endpoint).
 *   2. Fall back to audio download + Whisper transcription for videos
 *      without captions.
 *   3. Cache transcripts by videoId (they never change) to control cost.
 * Everything downstream (outline + node generation) already consumes the
 * transcript via `OutlineInput.sourceText`, so no other code changes.
 */

export function parseYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
    if (host.endsWith("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(shorts|embed|live)\/([\w-]{6,})/);
      if (m) return m[2];
    }
    return null;
  } catch {
    return null;
  }
}

export interface TranscriptResult {
  videoId: string;
  transcript: string;
  isMock: boolean;
}

export async function fetchTranscript(
  url: string,
  topicHint: string,
): Promise<TranscriptResult | null> {
  const videoId = parseYouTubeId(url);
  if (!videoId) return null;

  // PRODUCTION: real caption fetching goes here (see file header).
  // The mock brief keeps the generation pipeline shaped exactly as it
  // will be with real transcripts: a chunk of source text about the topic.
  const transcript = [
    `[Video ${videoId} — transcript unavailable in offline mode; synthesized brief]`,
    `This tutorial covers ${topicHint}. It walks through the fundamentals,`,
    `demonstrates core techniques step by step, highlights common mistakes`,
    `beginners make with ${topicHint}, and finishes with practical next steps`,
    `for applying ${topicHint} in the real world.`,
  ].join(" ");

  return { videoId, transcript, isMock: true };
}
