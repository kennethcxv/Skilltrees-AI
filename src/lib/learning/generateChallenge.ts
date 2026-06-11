import { db } from "@/lib/db";
import { parseStringArray } from "@/lib/db/json";

/** Challenge for a node, with rubric parsed for display. */
export async function getChallengeForNode(nodeId: string) {
  const challenge = await db.challenge.findFirst({ where: { nodeId } });
  if (!challenge) return null;
  return {
    id: challenge.id,
    kind: challenge.kind,
    prompt: challenge.prompt,
    rubric: parseStringArray(challenge.rubric),
    // sampleAnswer intentionally not exposed until after submission
  };
}

export async function getChallengeWithSample(challengeId: string) {
  return db.challenge.findUnique({ where: { id: challengeId } });
}
