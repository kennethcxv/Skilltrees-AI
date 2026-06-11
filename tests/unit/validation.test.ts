import { describe, expect, it } from "vitest";
import { parseYouTubeId } from "@/lib/sources/youtube";
import {
  createPathSchema,
  flashcardReviewSchema,
  previewSchema,
  signupSchema,
} from "@/lib/validation/inputs";

describe("signupSchema", () => {
  it("accepts a normal signup and normalizes email", () => {
    const out = signupSchema.parse({
      name: "  Ada  ",
      email: "ADA@Example.COM",
      password: "supersecret",
    });
    expect(out.email).toBe("ada@example.com");
    expect(out.name).toBe("Ada");
  });

  it("rejects short passwords and bad emails", () => {
    expect(() =>
      signupSchema.parse({ name: "A", email: "not-an-email", password: "supersecret" }),
    ).toThrow();
    expect(() =>
      signupSchema.parse({ name: "A", email: "a@b.com", password: "short" }),
    ).toThrow();
  });
});

describe("createPathSchema", () => {
  const base = {
    sourceType: "topic",
    topic: "Chess",
    level: "beginner",
    style: "practical",
    timePerDay: 10,
  };

  it("accepts a topic path", () => {
    expect(createPathSchema.parse(base).topic).toBe("Chess");
  });

  it("requires a YouTube URL for youtube source", () => {
    expect(() => createPathSchema.parse({ ...base, sourceType: "youtube" })).toThrow();
    expect(() =>
      createPathSchema.parse({
        ...base,
        sourceType: "youtube",
        sourceUrl: "https://vimeo.com/123",
      }),
    ).toThrow();
    expect(
      createPathSchema.parse({
        ...base,
        sourceType: "youtube",
        sourceUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      }).sourceUrl,
    ).toContain("youtube.com");
  });

  it("requires pasted text for article/notes sources", () => {
    expect(() => createPathSchema.parse({ ...base, sourceType: "article" })).toThrow();
    expect(
      createPathSchema.parse({
        ...base,
        sourceType: "notes",
        sourceText: "my long notes about chess openings",
      }).sourceText,
    ).toBeTruthy();
  });

  it("rejects junk time values", () => {
    expect(() => createPathSchema.parse({ ...base, timePerDay: 17 })).toThrow();
  });

  it("rejects oversized text payloads", () => {
    expect(() =>
      createPathSchema.parse({
        ...base,
        sourceType: "notes",
        sourceText: "x".repeat(20_001),
      }),
    ).toThrow();
  });
});

describe("misc input schemas", () => {
  it("preview input bounds", () => {
    expect(() => previewSchema.parse({ input: "a" })).toThrow();
    expect(previewSchema.parse({ input: "  mechanical watches  " }).input).toBe(
      "mechanical watches",
    );
  });

  it("flashcard ratings are a closed set", () => {
    expect(flashcardReviewSchema.parse({ rating: "easy" }).rating).toBe("easy");
    expect(() => flashcardReviewSchema.parse({ rating: "meh" })).toThrow();
  });
});

describe("parseYouTubeId", () => {
  it("parses watch, short, shorts and embed URLs", () => {
    expect(parseYouTubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(
      "dQw4w9WgXcQ",
    );
    expect(parseYouTubeId("https://youtu.be/dQw4w9WgXcQ")).toBe("dQw4w9WgXcQ");
    expect(parseYouTubeId("https://youtube.com/shorts/abcdefghijk")).toBe("abcdefghijk");
    expect(parseYouTubeId("https://www.youtube.com/embed/abcdefghijk")).toBe(
      "abcdefghijk",
    );
  });

  it("rejects non-YouTube URLs and junk", () => {
    expect(parseYouTubeId("https://vimeo.com/12345")).toBeNull();
    expect(parseYouTubeId("not a url")).toBeNull();
  });
});
