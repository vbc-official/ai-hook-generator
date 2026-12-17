# AI Hook Generator

> **EN:** Craft scroll-stopping 3-second video hooks, headlines, and opening lines | **VI:** Viết câu mở đầu giữ chân người xem 3 giây đầu cho video và bài quảng cáo
> **Target Users / Đối tượng:** Video Creators, Marketers / Nhà sáng tạo video, Marketer | **Group:** Global Bilingual | **Categories:** `Trending, Marketing, Video & Audio`

Craft scroll-stopping 3-second video hooks, headlines, and opening lines. Viết câu mở đầu giữ chân người xem 3 giây đầu cho video và bài quảng cáo.

---

## When to Use / Khi nào sử dụng

- **English:**
- Scripting the first 3 seconds of TikTok, Instagram Reels, YouTube Shorts, or paid video ads.
- Generating A/B hook variations to lower thumb-stop ratio drop-off and boost 3-second retention.
- Writing punchy opening lines for sales emails, landing pages, or social posts.
- Fixing underperforming videos where the body content is strong but viewers swipe away immediately.

## Workflow / Quy trình thực hiện

1. **Diagnose the Scroll-Stopper Angle (Xác định góc chạm tâm lý):**
2. **Generate Across 5 Hook Archetypes (Triển khai theo 5 nhóm Hook chuẩn):**
3. **Pair 3 Sensory Layers (Đồng bộ 3 lớp tín hiệu trong 3 giây đầu):**
4. **Create A/B Testing Variations (Tạo biến thể thử nghiệm A/B):**
5. **Bridge Into the Body (Viết câu chuyển tiếp vào thân bài):**
6. **Platform Pacing & Mute-First Check (Kiểm tra tốc độ & chế độ tắt tiếng):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-hook-generator/SKILL.md](./skills/ai-hook-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-hook-generator/references/templates.md](./skills/ai-hook-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-hook-generator.git
```

### Antigravity (Plugin)
Copy `ai-hook-generator/` into your plugins directory / Chép thư mục `ai-hook-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-hook-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-hook-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-hook-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-hook-generator/SKILL.md` and bilingual templates in `skills/ai-hook-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"English:"*
- *"Scripting the first 3 seconds of TikTok, Instagram Reels, YouTube Shorts, or paid video ads"*
- *"Generating A/B hook variations to lower thumb-stop ratio drop-off and boost 3-second retention"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
