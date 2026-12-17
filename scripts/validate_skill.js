#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
