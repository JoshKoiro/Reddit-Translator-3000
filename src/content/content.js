// src/content/content.js
// The main content script that infects the DOM with brain rot

import { yeetSentence } from "../logic/translator";
import { getGifForPhrase } from "../data/gifMappings";

console.log("🔥 Reddit Translator loaded. Preparing to cringeify...");

// Extension Settings
let settings = {
  textEnabled: true,
  gifEnabled: true,
  buttonEnabled: true,
};

// Load settings from storage
chrome.storage.sync.get(
  {
    textEnabled: true,
    gifEnabled: true,
    buttonEnabled: true,
  },
  (items) => {
    settings = items;
    console.log("⚙️ Settings loaded:", settings);
  },
);

// Listen for settings changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === "sync") {
    if (changes.textEnabled)
      settings.textEnabled = changes.textEnabled.newValue;
    if (changes.gifEnabled) settings.gifEnabled = changes.gifEnabled.newValue;
    if (changes.buttonEnabled)
      settings.buttonEnabled = changes.buttonEnabled.newValue;
    console.log("⚙️ Settings updated:", settings);
  }
});

// Elements to avoid modifying
const NO_TOUCHY_ZONE = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "INPUT",
  "CODE",
  "PRE",
]);

// Track processed elements to avoid re-processing
const processedImages = new WeakSet();
const processedInputs = new WeakSet();
const processedCites = new WeakSet();

// Statistics tracking
let stats = {
  wordsChanged: 0,
  gifsReplaced: 0,
};

/**
 * Check if a text node is safe to translate
 */
const isSafeToYeet = (node) => {
  if (node.nodeType !== Node.TEXT_NODE) return false;
  if (NO_TOUCHY_ZONE.has(node.parentNode.tagName)) return false;
  if (!node.textContent.trim()) return false;
  if (node.parentNode.isContentEditable) return false;
  return true;
};

/**
 * Translate all text nodes in a given root element
 */
const infectNode = (rootNode, source = "initial") => {
  if (!settings.textEnabled) {
    console.log(`⏭️ [${source}] Text translation disabled, skipping`);
    return;
  }

  const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      return isSafeToYeet(node)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });

  const nodesToChange = [];

  while (walker.nextNode()) {
    nodesToChange.push(walker.currentNode);
  }

  console.log(
    `🎯 [${source}] Found ${nodesToChange.length} text nodes to potentially translate`,
  );

  let changedCount = 0;
  nodesToChange.forEach((node) => {
    const original = node.textContent;
    const newText = yeetSentence(node.textContent);

    if (newText !== original) {
      node.textContent = newText;
      changedCount++;
      stats.wordsChanged++;

      if (changedCount <= 3) {
        console.log(
          `✨ [${source}] Changed: "${original.substring(0, 50)}" → "${newText.substring(0, 50)}"`,
        );
      }
    }
  });

  console.log(
    `🔥 [${source}] Total changed: ${changedCount} out of ${nodesToChange.length} nodes`,
  );

  // Update stats in storage
  chrome.storage.local.set({ wordCount: stats.wordsChanged });
};

/**
 * Translate <cite> tags (commonly used for URLs on search result pages)
 */
const infectCiteTags = (rootNode, source = "initial") => {
  if (!settings.textEnabled) return;

  const cites = rootNode.querySelectorAll
    ? rootNode.querySelectorAll("cite")
    : [];

  console.log(`🎯 [${source}] Found ${cites.length} <cite> tags`);

  let changedCount = 0;
  cites.forEach((cite) => {
    // Skip if already processed
    if (processedCites.has(cite)) {
      return;
    }

    // Mark as processed
    processedCites.add(cite);

    const originalText = cite.textContent;
    if (!originalText || !originalText.trim()) {
      return;
    }

    const newText = yeetSentence(originalText);

    if (newText !== originalText) {
      // Store original text in dataset
      cite.dataset.originalText = originalText;
      cite.textContent = newText;
      changedCount++;
      stats.wordsChanged++;

      if (changedCount <= 3) {
        console.log(
          `✨ [${source}] Changed <cite>: "${originalText.substring(0, 50)}" → "${newText.substring(0, 50)}"`,
        );
      }
    }
  });

  console.log(
    `🔥 [${source}] Total <cite> tags changed: ${changedCount} out of ${cites.length}`,
  );

  // Update stats in storage
  chrome.storage.local.set({ wordCount: stats.wordsChanged });
};

/**
 * Translate input/button elements that use the 'value' attribute
 */
const infectInputValues = (rootNode, source = "initial") => {
  if (!settings.buttonEnabled) {
    console.log(`⏭️ [${source}] Button translation disabled, skipping`);
    return;
  }

  const inputs = rootNode.querySelectorAll
    ? rootNode.querySelectorAll(
        'input[type="submit"][value], input[type="button"][value], input[type="reset"][value], button[value]',
      )
    : [];

  console.log(
    `🎯 [${source}] Found ${inputs.length} button inputs with value attributes`,
  );

  let changedCount = 0;
  inputs.forEach((input) => {
    // Skip if already processed
    if (processedInputs.has(input)) {
      return;
    }

    // Mark as processed
    processedInputs.add(input);

    const originalValue = input.value;
    if (!originalValue || !originalValue.trim()) {
      return;
    }

    const newValue = yeetSentence(originalValue);

    if (newValue !== originalValue) {
      // Store original value in dataset
      input.dataset.originalValue = originalValue;
      input.value = newValue;
      changedCount++;
      stats.wordsChanged++;

      if (changedCount <= 3) {
        console.log(
          `✨ [${source}] Changed button value: "${originalValue}" → "${newValue}"`,
        );
      }
    }
  });

  console.log(
    `🔥 [${source}] Total button values changed: ${changedCount} out of ${inputs.length}`,
  );

  // Update stats in storage
  chrome.storage.local.set({ wordCount: stats.wordsChanged });
};

/**
 * Process a single image: translate alt text and replace with GIF if available
 */
const yeetImage = (img) => {
  if (!settings.gifEnabled) return;

  // Skip if already processed
  if (processedImages.has(img)) {
    return;
  }

  // Skip if no alt text
  const altText = img.alt?.trim();
  if (!altText) {
    return;
  }

  // Mark as processed immediately to prevent re-processing
  processedImages.add(img);

  // Translate the alt text
  const translatedAlt = yeetSentence(altText);

  // If translation didn't change anything, skip
  if (translatedAlt === altText) {
    return;
  }

  console.log(`🖼️ Processing image: "${altText}" → "${translatedAlt}"`);

  // Look up GIF in our static mapping
  const gifUrl = getGifForPhrase(translatedAlt);

  if (!gifUrl) {
    console.log(`⏭️ No GIF mapping found for: "${translatedAlt}"`);
    return;
  }

  // Store original data in case we want to restore later
  img.dataset.originalSrc = img.src;
  img.dataset.originalAlt = altText;

  // Replace the image
  img.src = gifUrl;
  img.alt = translatedAlt;

  // Add a class for potential styling
  img.classList.add("brain-rot-gif");

  stats.gifsReplaced++;

  console.log(`✅ Replaced image with GIF: ${gifUrl}`);

  // Update stats in storage
  chrome.storage.local.set({ gifCount: stats.gifsReplaced });
};

/**
 * Find and process all images with alt text in a given root node
 */
const infectImages = (rootNode, source = "initial") => {
  if (!settings.gifEnabled) {
    console.log(`⏭️ [${source}] GIF replacement disabled, skipping`);
    return;
  }

  const images = rootNode.querySelectorAll
    ? rootNode.querySelectorAll("img[alt]")
    : [];

  console.log(`🎯 [${source}] Found ${images.length} images with alt text`);

  images.forEach(yeetImage);
};

/**
 * Full infection: text nodes, cite tags, input values, and images
 */
const fullInfection = (rootNode, source = "initial") => {
  infectNode(rootNode, source);
  infectCiteTags(rootNode, source);
  infectInputValues(rootNode, source);
  infectImages(rootNode, source);
};

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initial infection when page loads
if (document.readyState === "loading") {
  console.log("⏳ Waiting for DOM to load...");
  document.addEventListener("DOMContentLoaded", () => {
    console.log("✅ DOM loaded! Starting infection...");
    fullInfection(document.body, "DOMContentLoaded");
  });
} else {
  console.log("✅ DOM already loaded! Starting infection...");
  fullInfection(document.body, "immediate");
}

// ============================================================================
// MUTATION OBSERVER - Watch for dynamic content
// ============================================================================

let mutationCount = 0;

const observer = new MutationObserver((mutations) => {
  console.log(
    `👁️ MutationObserver triggered! Processing ${mutations.length} mutations...`,
  );

  mutations.forEach((mutation) => {
    if (mutation.addedNodes.length > 0) {
      console.log(`  📦 Found ${mutation.addedNodes.length} added nodes`);

      mutation.addedNodes.forEach((node) => {
        // Process element nodes
        if (node.nodeType === Node.ELEMENT_NODE) {
          mutationCount++;
          console.log(
            `  🧬 Processing mutation #${mutationCount}:`,
            node.tagName,
            node.className,
          );

          // Process text nodes
          infectNode(node, `mutation-${mutationCount}`);

          // Process cite tags
          if (node.tagName === "CITE") {
            infectCiteTags(node.parentNode, `mutation-${mutationCount}`);
          } else if (node.querySelectorAll) {
            infectCiteTags(node, `mutation-${mutationCount}`);
          }

          // Process input values
          if (
            node.tagName === "INPUT" &&
            (node.type === "submit" ||
              node.type === "button" ||
              node.type === "reset") &&
            node.value
          ) {
            infectInputValues(node.parentNode, `mutation-${mutationCount}`);
          } else if (node.querySelectorAll) {
            infectInputValues(node, `mutation-${mutationCount}`);
          }

          // Process images
          if (node.tagName === "IMG" && node.alt) {
            yeetImage(node);
          } else if (node.querySelectorAll) {
            infectImages(node, `mutation-${mutationCount}`);
          }
        }
        // Also process text nodes directly
        else if (node.nodeType === Node.TEXT_NODE && isSafeToYeet(node)) {
          if (!settings.textEnabled) return;

          const original = node.textContent;
          const newText = yeetSentence(node.textContent);
          if (newText !== original) {
            node.textContent = newText;
            stats.wordsChanged++;
            console.log(
              `  ✨ [direct-text] Changed: "${original.substring(0, 50)}" → "${newText.substring(0, 50)}"`,
            );

            // Update stats in storage
            chrome.storage.local.set({ wordCount: stats.wordsChanged });
          }
        }
      });
    }

    // Watch for attribute changes on inputs
    if (mutation.type === "attributes" && mutation.attributeName === "value") {
      if (!settings.buttonEnabled) return;

      const target = mutation.target;
      if (
        target.tagName === "INPUT" &&
        (target.type === "submit" ||
          target.type === "button" ||
          target.type === "reset") &&
        !processedInputs.has(target)
      ) {
        infectInputValues(target.parentNode, "attribute-change");
      }
    }
  });
});

// Start observing
if (document.body) {
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["value"],
  });
  console.log("👁️ MutationObserver is now watching for changes...");
} else {
  console.log("⚠️ Warning: document.body not ready for observer!");
}

// Log final stats on page unload
window.addEventListener("beforeunload", () => {
  console.log("📊 Final Stats:", {
    wordsChanged: stats.wordsChanged,
    gifsReplaced: stats.gifsReplaced,
  });
});
