import { describe, expect, it } from "vitest";
import { learningProfiles, learningStyles } from "./learningProfiles";

describe("learning profile content", () => {
  it("provides complete and consistently structured content for all styles", () => {
    expect(learningStyles).toEqual(["visual", "auditory", "kinesthetic"]);

    for (const style of learningStyles) {
      const profile = learningProfiles[style];
      expect(profile.headline).not.toBe("");
      expect(profile.description).not.toBe("");
      expect(profile.habits).toHaveLength(4);
      expect(profile.recommendations).toHaveLength(4);
      expect(profile.tip).not.toBe("");
      expect(profile.challenge).toHaveLength(3);
    }
  });
});
