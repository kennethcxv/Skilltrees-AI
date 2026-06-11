import { getProvider } from "@/lib/ai/provider";
import { db } from "@/lib/db";
import { toJson } from "@/lib/db/json";
import { fetchTranscript } from "@/lib/sources/youtube";
import type { OutlineInput, TreeOutline } from "@/lib/types";
import type { CreatePathInput } from "@/lib/validation/inputs";
import { generateAndStoreNodeContent } from "./generateNodeContent";

const XP_BY_DIFFICULTY: Record<string, number> = {
  beginner: 40,
  intermediate: 60,
  advanced: 80,
};

/** Build the provider input, resolving YouTube/article sources to text. */
export async function buildOutlineInput(input: CreatePathInput): Promise<OutlineInput> {
  let sourceText = input.sourceText;
  if (input.sourceType === "youtube" && input.sourceUrl) {
    const t = await fetchTranscript(input.sourceUrl, input.topic);
    if (t) sourceText = t.transcript;
  }
  return {
    sourceType: input.sourceType,
    topic: input.topic,
    sourceUrl: input.sourceUrl,
    sourceText,
    level: input.level,
    goal: input.goal,
    style: input.style,
    timePerDay: input.timePerDay,
  };
}

/** Generate a preview outline without persisting anything. */
export async function generatePreviewOutline(input: OutlineInput): Promise<TreeOutline> {
  const provider = await getProvider();
  return provider.generateOutline(input);
}

/**
 * Full path creation: outline -> persisted path + nodes, first node unlocked,
 * content eagerly generated for the first two nodes (the rest generate
 * lazily on unlock to control AI cost).
 */
export async function createLearningPath(userId: string, input: CreatePathInput) {
  const outlineInput = await buildOutlineInput(input);
  const provider = await getProvider();
  const outline = await provider.generateOutline(outlineInput);

  const path = await db.learningPath.create({
    data: {
      userId,
      sourceType: input.sourceType,
      sourceUrl: input.sourceUrl ?? null,
      sourceText: outlineInput.sourceText?.slice(0, 20_000) ?? null,
      topic: input.topic,
      title: outline.title,
      description: outline.description,
      emoji: outline.emoji,
      level: input.level,
      goal: input.goal ?? null,
      style: input.style,
      timePerDay: input.timePerDay,
    },
  });

  let order = 0;
  for (let s = 0; s < outline.sections.length; s++) {
    const section = outline.sections[s];
    for (const node of section.nodes) {
      await db.skillNode.create({
        data: {
          pathId: path.id,
          title: node.title,
          description: node.description,
          order,
          levelSection: section.title,
          sectionOrder: s,
          difficulty: node.difficulty,
          xpReward: XP_BY_DIFFICULTY[node.difficulty] ?? 50,
          estimatedMinutes: node.estimatedMinutes,
          status: order === 0 ? "unlocked" : "locked",
          prerequisites: toJson(order === 0 ? [] : [order - 1]),
        },
      });
      order++;
    }
  }

  // Eagerly generate content for the first two nodes so the magic moment
  // (opening node 1) is instant; the rest generate lazily on unlock.
  const firstNodes = await db.skillNode.findMany({
    where: { pathId: path.id, order: { lte: 1 } },
    orderBy: { order: "asc" },
  });
  for (const node of firstNodes) {
    await generateAndStoreNodeContent(node.id);
  }

  return path;
}
