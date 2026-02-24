// Translator logic - now with phrase support!
// Checks multi-word phrases FIRST, then individual words

import { brainRotDictionary } from "../data/brainRotDictionary.js";
import { brainRotPhrases } from "../data/brainRotPhrases.js";

// Translates a single word using the dictionary
export const translateWord = (word) => {
  if (!word) return word;

  // Clean the word: lowercase and remove punctuation
  const cleanKey = word.toLowerCase().replace(/[^\w]/g, "");

  // Check if we have a translation
  if (brainRotDictionary[cleanKey]) {
    const options = brainRotDictionary[cleanKey];
    const pick = options[Math.floor(Math.random() * options.length)];

    // Preserve capitalization of first letter
    if (word[0] === word[0].toUpperCase()) {
      return pick.charAt(0).toUpperCase() + pick.slice(1);
    }
    return pick;
  }

  // No translation found, return original word
  return word;
};

// Translates entire sentences - handles phrases THEN individual words
export const yeetSentence = (text) => {
  let result = text;
  const placeholders = [];
  let placeholderIndex = 0;

  // STEP 1: Replace multi-word phrases first
  // Sort phrases by length (longest first) to avoid conflicts
  // e.g., "Bill Gates" should match before "Bill" or "Gates" individually
  const sortedPhrases = Object.keys(brainRotPhrases).sort(
    (a, b) => b.length - a.length,
  );

  for (const phrase of sortedPhrases) {
    // Create regex that matches the phrase with word boundaries
    // \b ensures we match whole words, not partial matches
    const regex = new RegExp(`\\b${phrase}\\b`, "gi");

    result = result.replace(regex, (match) => {
      const options = brainRotPhrases[phrase.toLowerCase()];
      const pick = options[Math.floor(Math.random() * options.length)];

      // Preserve capitalization of first letter
      const replacement =
        match[0] === match[0].toUpperCase()
          ? pick.charAt(0).toUpperCase() + pick.slice(1)
          : pick;

      // Use a unique placeholder to protect this phrase from word-level processing
      const placeholder = `__PHRASE_${placeholderIndex}__`;
      placeholders.push({ placeholder, replacement });
      placeholderIndex++;
      return placeholder;
    });
  }

  // STEP 2: Now translate individual words (phrases are protected by placeholders)
  result = result.split(" ").map(translateWord).join(" ");

  // STEP 3: Restore the phrase replacements
  for (const { placeholder, replacement } of placeholders) {
    result = result.replace(placeholder, replacement);
  }

  return result;
};
