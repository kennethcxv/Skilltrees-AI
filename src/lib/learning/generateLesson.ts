import { getProvider } from "@/lib/ai/provider";
import { db } from "@/lib/db";
import { toJson } from "@/lib/db/json";
import type { Level, Style } from "@/lib/types";

/**
 * Regenerate just the lesson body for a node (e.g. a future "rewrite this
 * lesson simpler" action). Routine generation flows through
 * generateNodeContent, which produces the full bundle in one provider call.
 */
export async function regenerateLesson(nodeId: string): Promise<void> {
  const node = await db.skillNode.findUniqueOrThrow({
    where: { id: nodeId },
    include: { path: true },
  });
  const provider = await getProvider();
  const content = await provider.generateNodeContent({
    pathTopic: node.path.topic,
    pathTitle: node.path.title,
    level: node.path.level as Level,
    style: node.path.style as Style,
    nodeTitle: node.title,
    nodeDescription: node.description,
    sectionTitle: node.levelSection,
    sourceText: node.path.sourceText ?? undefined,
  });
  await db.skillNode.update({
    where: { id: nodeId },
    data: { content: toJson(content.lesson) },
  });
}
