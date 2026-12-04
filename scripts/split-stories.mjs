import fs from "node:fs";
import { FULL_STORIES, isPremiumStoryId } from "../src/data/stories/full.js";

const OPENING_LINES = 2;
const stories = FULL_STORIES.map((story) =>
  isPremiumStoryId(story.id) ? { ...story, lines: story.lines.slice(0, OPENING_LINES), questions: [], teaser: true } : story,
);
const body = stories.map((story) => `  ${JSON.stringify(story)},`).join("\n");
fs.writeFileSync(
  "src/data/stories/public.js",
  `export default [\n${body}\n];\n`,
);
console.log(`Wrote ${stories.length} stories, ${stories.filter((story) => story.teaser).length} as Premium openings`);
