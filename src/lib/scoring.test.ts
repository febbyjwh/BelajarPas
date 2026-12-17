import { describe, expect, it } from "vitest";
import { questions } from "../data/questions";
import { scoreAnswers } from "./scoring";

describe("quiz data and scoring", () => {
  it("contains exactly eight questions with three VAK options each", () => {
    expect(questions).toHaveLength(8);
    for (const question of questions) {
      expect(question.options).toHaveLength(3);
      expect(new Set(question.options.map((option) => option.style)).size).toBe(3);
    }
  });

  it("counts answers and returns every tied highest preference", () => {
    const result = scoreAnswers([
      "visual",
      "auditory",
      "kinesthetic",
      "visual",
      "auditory",
      "kinesthetic",
      "visual",
      "auditory",
    ]);

    expect(result.scores).toEqual({ visual: 3, auditory: 3, kinesthetic: 2 });
    expect(result.topStyles).toEqual(["visual", "auditory"]);
  });

  it("does not produce a preference when no answers have been given", () => {
    const result = scoreAnswers(Array(8).fill(null));

    expect(result.scores).toEqual({ visual: 0, auditory: 0, kinesthetic: 0 });
    expect(result.topStyles).toEqual([]);
  });
});
