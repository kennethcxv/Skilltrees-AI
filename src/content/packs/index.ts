import type { TopicPack } from "../types";
import { aiStartupsPack } from "./aiStartups";
import { fitnessPack } from "./fitness";
import { mechanicalWatchesPack } from "./mechanicalWatches";
import { personalFinancePack } from "./personalFinance";
import { pythonPack } from "./python";

export const allPacks: TopicPack[] = [
  aiStartupsPack,
  pythonPack,
  mechanicalWatchesPack,
  fitnessPack,
  personalFinancePack,
];

/** Match free-form user input ("learn python", a YouTube title…) to a pack. */
export function findPack(input: string): TopicPack | undefined {
  const q = input.toLowerCase();
  let best: { pack: TopicPack; len: number } | undefined;
  for (const pack of allPacks) {
    for (const m of pack.matchers) {
      if (q.includes(m) && (!best || m.length > best.len)) {
        best = { pack, len: m.length };
      }
    }
  }
  return best?.pack;
}

export function findPackNode(pack: TopicPack, nodeTitle: string) {
  for (const section of pack.sections) {
    for (const node of section.nodes) {
      if (node.title === nodeTitle) return { section, node };
    }
  }
  return undefined;
}
