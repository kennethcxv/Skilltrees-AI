import { beforeAll, describe, expect, it } from "vitest";
import { POST as demoLogin } from "@/app/api/auth/demo/route";
import { POST as login } from "@/app/api/auth/login/route";
import { POST as signup } from "@/app/api/auth/signup/route";
import { POST as reviewCard } from "@/app/api/flashcards/[cardId]/review/route";
import { POST as quizComplete } from "@/app/api/nodes/[nodeId]/quiz/complete/route";
import { POST as explain } from "@/app/api/nodes/[nodeId]/explain/route";
import { POST as startNode } from "@/app/api/nodes/[nodeId]/start/route";
import { DELETE as deletePath } from "@/app/api/paths/[pathId]/route";
import { POST as tutorMessage } from "@/app/api/paths/[pathId]/tutor/route";
import { POST as createPath } from "@/app/api/paths/route";
import { POST as preview } from "@/app/api/preview/route";
import { GET as exportData } from "@/app/api/account/export/route";
import { db } from "@/lib/db";

/**
 * Integration suite: exercises the real route handlers against a real
 * (test) SQLite database with the mock AI provider — the entire learning
 * loop, end to end, no browser required.
 */

function jsonReq(body: unknown, cookie?: string): Request {
  return new Request("http://test.local/api", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...(cookie ? { cookie } : {}),
    },
    body: JSON.stringify(body),
  });
}

function getReq(cookie?: string): Request {
  return new Request("http://test.local/api", {
    method: "GET",
    headers: cookie ? { cookie } : {},
  });
}

function cookieFrom(res: Response): string {
  const header = res.headers.get("set-cookie");
  expect(header).toBeTruthy();
  return header!.split(";")[0];
}

const params = <T extends Record<string, string>>(p: T) => ({
  params: Promise.resolve(p),
});

let aliceCookie: string;
let malloryCookie: string;

beforeAll(async () => {
  const res = await signup(
    jsonReq({ name: "Alice", email: "alice@test.dev", password: "password123" }),
    {},
  );
  expect(res.status).toBe(201);
  aliceCookie = cookieFrom(res);

  const res2 = await signup(
    jsonReq({ name: "Mallory", email: "mallory@test.dev", password: "password123" }),
    {},
  );
  malloryCookie = cookieFrom(res2);
});

describe("auth", () => {
  it("rejects duplicate signups", async () => {
    const res = await signup(
      jsonReq({ name: "Alice2", email: "alice@test.dev", password: "password123" }),
      {},
    );
    expect(res.status).toBe(400);
  });

  it("logs in with correct credentials, rejects wrong password uniformly", async () => {
    const ok = await login(
      jsonReq({ email: "alice@test.dev", password: "password123" }),
      {},
    );
    expect(ok.status).toBe(200);
    const bad = await login(
      jsonReq({ email: "alice@test.dev", password: "wrong-password" }),
      {},
    );
    expect(bad.status).toBe(400);
    const ghost = await login(
      jsonReq({ email: "ghost@test.dev", password: "whatever123" }),
      {},
    );
    expect(ghost.status).toBe(400);
    expect((await bad.json()).error).toBe((await ghost.json()).error);
  });

  it("demo login seeds and signs in the demo account", async () => {
    const res = await demoLogin(jsonReq({}), {});
    expect(res.status).toBe(200);
    const demoUser = await db.user.findUnique({
      where: { email: "demo@skilltree.ai" },
      include: { paths: true },
    });
    expect(demoUser?.isDemo).toBe(true);
    expect(demoUser?.paths.length).toBe(5);
  }, 60_000);
});

describe("preview", () => {
  it("generates an outline without auth", async () => {
    const res = await preview(jsonReq({ input: "learn python" }), {});
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.outline.sections.length).toBeGreaterThan(0);
    expect(data.detected).toBe("topic");
  });

  it("detects YouTube URLs", async () => {
    const res = await preview(
      jsonReq({ input: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" }),
      {},
    );
    const data = await res.json();
    expect(data.detected).toBe("youtube");
  });

  it("rejects unauthenticated path creation", async () => {
    const res = await createPath(
      jsonReq({
        sourceType: "topic",
        topic: "Chess",
        level: "beginner",
        style: "practical",
        timePerDay: 10,
      }),
      {},
    );
    expect(res.status).toBe(401);
  });
});

describe("the full learning loop", () => {
  let pathId: string;
  let firstNodeId: string;
  let secondNodeId: string;

  it("creates a path with nodes, first unlocked, content ready", async () => {
    const res = await createPath(
      jsonReq(
        {
          sourceType: "topic",
          topic: "AI Startups",
          level: "intermediate",
          goal: "Launch something",
          style: "practical",
          timePerDay: 20,
        },
        aliceCookie,
      ),
      {},
    );
    expect(res.status).toBe(201);
    const data = await res.json();
    pathId = data.pathId;
    expect(data.newBadges).toContain("first_path");

    const nodes = await db.skillNode.findMany({
      where: { pathId },
      orderBy: { order: "asc" },
    });
    expect(nodes.length).toBeGreaterThanOrEqual(8);
    expect(nodes[0].status).toBe("unlocked");
    expect(nodes[1].status).toBe("locked");
    expect(nodes[0].content).toBeTruthy(); // eager generation for node 1
    firstNodeId = nodes[0].id;
    secondNodeId = nodes[1].id;

    const questions = await db.quizQuestion.count({ where: { nodeId: firstNodeId } });
    const cards = await db.flashcard.count({ where: { nodeId: firstNodeId } });
    const challenge = await db.challenge.count({ where: { nodeId: firstNodeId } });
    expect(questions).toBeGreaterThanOrEqual(3);
    expect(cards).toBeGreaterThanOrEqual(3);
    expect(challenge).toBe(1);
  }, 60_000);

  it("blocks Mallory from Alice's path (no cross-user access)", async () => {
    const res = await startNode(jsonReq({}, malloryCookie), params({ nodeId: firstNodeId }));
    expect(res.status).toBe(403);
    const del = await deletePath(getReq(malloryCookie), params({ pathId }));
    expect(del.status).toBe(403);
  });

  it("refuses to start a locked node", async () => {
    const res = await startNode(jsonReq({}, aliceCookie), params({ nodeId: secondNodeId }));
    expect(res.status).toBe(400);
  });

  it("starts the first node: in_progress + read XP", async () => {
    const res = await startNode(jsonReq({}, aliceCookie), params({ nodeId: firstNodeId }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.xpAwarded).toBeGreaterThan(0);
    const node = await db.skillNode.findUnique({ where: { id: firstNodeId } });
    expect(node?.status).toBe("in_progress");
  });

  it("passing the quiz completes the node, awards XP, unlocks the next", async () => {
    const questions = await db.quizQuestion.findMany({ where: { nodeId: firstNodeId } });
    const answers = questions.map((q) => ({
      questionId: q.id,
      answer: q.answer, // perfect score: answer with the stored solutions
    }));
    const res = await quizComplete(jsonReq({ answers }, aliceCookie), params({ nodeId: firstNodeId }));
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.score).toBe(100);
    expect(data.passed).toBe(true);
    expect(data.xpAwarded).toBeGreaterThan(0);
    expect(data.newBadges).toEqual(
      expect.arrayContaining(["quiz_perfect", "first_lesson"]),
    );
    expect(data.unlockedNodes.length).toBe(1);

    const second = await db.skillNode.findUnique({ where: { id: secondNodeId } });
    expect(second?.status).toBe("unlocked");

    const path = await db.learningPath.findUnique({ where: { id: pathId } });
    expect(path!.progress).toBeGreaterThan(0);
    expect(path!.masteryScore).toBeGreaterThan(0);

    const user = await db.user.findUnique({ where: { email: "alice@test.dev" } });
    expect(user!.xp).toBeGreaterThan(0);
    expect(user!.streak).toBeGreaterThanOrEqual(1);
  });

  it("explain-it-back stores an evaluation and lifts mastery", async () => {
    const before = await db.skillNode.findUniqueOrThrow({ where: { id: firstNodeId } });
    const res = await explain(
      jsonReq(
        {
          answer:
            "A wrapper product is just a thin prompt over someone else's model, so anyone can copy it — including the model provider. Durable AI startups instead build proprietary data and feedback loops and embed deep into the user's workflow, which creates switching costs. For example, a tool storing a firm's history is hard to leave.",
        },
        aliceCookie,
      ),
      params({ nodeId: firstNodeId }),
    );
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.evaluation.score).toBeGreaterThan(0);
    expect(data.evaluation.criteria.accuracy).toBeDefined();

    const after = await db.skillNode.findUniqueOrThrow({ where: { id: firstNodeId } });
    expect(after.explainScore).not.toBeNull();
    expect(after.masteryScore).not.toBe(before.masteryScore);
  });

  it("flashcard review applies SRS scheduling and logs it", async () => {
    const card = await db.flashcard.findFirstOrThrow({ where: { nodeId: firstNodeId } });
    const res = await reviewCard(
      jsonReq({ rating: "good" }, aliceCookie),
      params({ cardId: card.id }),
    );
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.intervalDays).toBe(3);

    const updated = await db.flashcard.findUniqueOrThrow({ where: { id: card.id } });
    expect(updated.reps).toBe(1);
    expect(updated.nextReviewAt.getTime()).toBeGreaterThan(Date.now());
    const log = await db.reviewLog.findFirst({ where: { flashcardId: card.id } });
    expect(log?.rating).toBe("good");
  });

  it("Mallory cannot review Alice's flashcards", async () => {
    const card = await db.flashcard.findFirstOrThrow({ where: { nodeId: firstNodeId } });
    const res = await reviewCard(
      jsonReq({ rating: "good" }, malloryCookie),
      params({ cardId: card.id }),
    );
    expect(res.status).toBe(403);
  });

  it("tutor replies with context and persists the conversation", async () => {
    const res = await tutorMessage(
      jsonReq({ message: "I'm stuck on what makes a moat real" }, aliceCookie),
      params({ pathId }),
    );
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.reply.length).toBeGreaterThan(20);
    const messages = await db.tutorMessage.findMany({ where: { pathId } });
    expect(messages.length).toBe(2); // user + assistant
  });

  it("export returns the user's full learning data", async () => {
    const res = await exportData(getReq(aliceCookie), {});
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.format).toBe("skilltree-ai/v1");
    expect(data.paths.length).toBe(1);
    expect(data.paths[0].nodes.length).toBeGreaterThanOrEqual(8);
    expect(data.user.email).toBe("alice@test.dev");
  });

  it("failing a quiz does not complete or unlock", async () => {
    // Build a fresh second path to test the failure branch cleanly.
    const created = await createPath(
      jsonReq(
        {
          sourceType: "topic",
          topic: "Watercolor painting",
          level: "beginner",
          style: "fun",
          timePerDay: 5,
        },
        aliceCookie,
      ),
      {},
    );
    const { pathId: p2 } = await created.json();
    const nodes = await db.skillNode.findMany({ where: { pathId: p2 }, orderBy: { order: "asc" } });
    const questions = await db.quizQuestion.findMany({ where: { nodeId: nodes[0].id } });
    const wrong = questions.map((q) => ({
      questionId: q.id,
      answer: q.type === "mcq" ? String((Number(q.answer) + 1) % 4) : "zzz",
    }));
    const res = await quizComplete(
      jsonReq({ answers: wrong }, aliceCookie),
      params({ nodeId: nodes[0].id }),
    );
    const data = await res.json();
    expect(data.passed).toBe(false);
    expect(data.xpAwarded).toBe(0);
    const after = await db.skillNode.findUnique({ where: { id: nodes[0].id } });
    expect(after?.status).not.toBe("completed");
    const second = await db.skillNode.findUnique({ where: { id: nodes[1].id } });
    expect(second?.status).toBe("locked");
  }, 60_000);

  it("deleting a path cascades all its data", async () => {
    const res = await deletePath(getReq(aliceCookie), params({ pathId }));
    expect(res.status).toBe(200);
    expect(await db.skillNode.count({ where: { pathId } })).toBe(0);
    expect(await db.flashcard.count({ where: { pathId } })).toBe(0);
    expect(await db.tutorMessage.count({ where: { pathId } })).toBe(0);
  });
});

describe("input validation at the API boundary", () => {
  it("rejects malformed bodies with 400 and field details", async () => {
    const res = await createPath(
      jsonReq({ sourceType: "topic", topic: "x", level: "wizard" }, aliceCookie),
      {},
    );
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data.error).toBe("Invalid input");
    expect(Array.isArray(data.details)).toBe(true);
  });

  it("rejects non-JSON bodies", async () => {
    const res = await createPath(
      new Request("http://test.local/api", {
        method: "POST",
        headers: { "content-type": "application/json", cookie: aliceCookie },
        body: "not json{{",
      }),
      {},
    );
    expect(res.status).toBe(400);
  });
});
