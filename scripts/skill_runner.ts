import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-hook-generator",
  "title": "AI Hook Generator - Craft scroll-stopping 3-second video hooks, headlines, and opening lines | Viết câu mở đầu giữ chân người xem 3 giây đầu cho video và bài quảng cáo",
  "description": "Craft scroll-stopping 3-second video hooks, headlines, and opening lines. Viết câu mở đầu giữ chân người xem 3 giây đầu cho video và bài quảng cáo. Target: Video Creators, Marketers / Nhà sáng tạo video, Marketer.",
  "prompts": [
    "English:",
    "Scripting the first 3 seconds of TikTok, Instagram Reels, YouTube Shorts, or paid video ads",
    "Generating A/B hook variations to lower thumb-stop ratio drop-off and boost 3-second retention"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
