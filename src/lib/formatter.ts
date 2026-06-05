import { IssueAnalysis } from "./gemini";

/**
 * Formats the structured Gemini analysis into the specified markdown template
 * for posting as a GitHub comment.
 */
export function formatComment(analysis: IssueAnalysis): string {
  const skillsList = analysis.skills.map((s) => `* ${s.trim()}`).join("\n");
  const docsList = analysis.officialDocs.map((d) => `* ${d.trim()}`).join("\n");
  const resourcesList = analysis.learningResources.map((r) => `* ${r.trim()}`).join("\n");
  const tipsList = analysis.implementationTips.map((t) => `* ${t.trim()}`).join("\n");

  return `🤖 IssuePilot

## Issue Summary

${analysis.summary.trim()}

## Skills Required

${skillsList || "* None specified"}

## Difficulty

${analysis.difficulty.trim()}

## Estimated Learning Time

${analysis.estimatedLearningTime.trim()}

## Official Documentation

${docsList || "* None specified"}

## Learning Resources

${resourcesList || "* None specified"}

## Implementation Tips

${tipsList || "* None specified"}

Good luck building! 🚀`;
}
