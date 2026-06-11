import { apiHandler, json, readJsonBody } from "@/lib/api";
import { generatePreviewOutline } from "@/lib/learning/generatePath";
import { checkRateLimit } from "@/lib/rateLimit";
import { parseYouTubeId } from "@/lib/sources/youtube";
import { previewSchema } from "@/lib/validation/inputs";

/**
 * Public, rate-limited preview: turns a topic or YouTube URL into a tree
 * outline without persisting anything — the landing page magic moment.
 */
export const POST = apiHandler(async (req) => {
  checkRateLimit(req, "preview");
  const { input } = previewSchema.parse(await readJsonBody(req));

  const isUrl = /^https?:\/\//i.test(input);
  const youtubeId = isUrl ? parseYouTubeId(input) : null;
  const topic = youtubeId
    ? `this YouTube tutorial (video ${youtubeId})`
    : isUrl
      ? input.replace(/^https?:\/\/(www\.)?/i, "").split(/[/?#]/)[0]
      : input;

  const outline = await generatePreviewOutline({
    sourceType: youtubeId ? "youtube" : "topic",
    topic,
    sourceUrl: youtubeId ? input : undefined,
    level: "beginner",
    style: "practical",
    timePerDay: 10,
  });

  return json({
    outline,
    detected: youtubeId ? "youtube" : "topic",
    prefillTopic: youtubeId ? "" : input,
    prefillUrl: youtubeId ? input : "",
  });
});
