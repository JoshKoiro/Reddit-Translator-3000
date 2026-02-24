import { describe, it, expect } from "vitest";
import { translateWord, yeetSentence } from "./translator";

describe("Translator Logic (The Vibe Check)", () => {
  it("should translate known keywords into memes", () => {
    const result = translateWord("deploy");
    // We can't check exact word because of RNG, but it should NOT be 'deploy'
    expect(result).not.toBe("deploy");
    expect(["yeet", "full send", "yolo", "ship it"]).toContain(result);
  });

  it("should ignore words not in the dictionary", () => {
    expect(translateWord("potato")).toBe("potato");
  });

  it("should handle basic capitalization like a gentleman", () => {
    const result = translateWord("Deploy");
    // Should start with uppercase
    expect(result[0]).toMatch(/[A-Z]/);
  });

  it("should yeet a whole sentence", () => {
    const input = "I need to deploy the code because of an error";
    const output = yeetSentence(input);

    // Check 1: The output should definitely be different from the input
    expect(output).not.toBe(input);

    // Check 2: The boring words should be gone
    // We convert to lower case to ensure we catch them even if casing changed
    const lowerOutput = output.toLowerCase();
    expect(lowerOutput).not.toContain("deploy");
    expect(lowerOutput).not.toContain("error");

    // Check 3: The sentence should logically be at least as long as the input
    // (Since our memes are usually multi-word phrases, it typically grows)
    expect(output.length).toBeGreaterThanOrEqual(input.length);
  });
});
