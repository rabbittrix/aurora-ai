
# 🧠 Project Prompt: AuroraAI – Strategic AI Prototype for ADQ

**Last updated:** 2025-08-07

---

## 🎯 Objective

To build a next-generation AI assistant better aligned to strategic and critical decision-making processes than the internal Q system. The assistant, codenamed **AuroraAI**, will be developed using open-source models with a hybrid fine-tuning strategy and a modern UI framework.

---

## 🧪 Strategic Recommendation

> "If traditional fine-tuning with DeepSeek is facing barriers, we recommend a hybrid approach: use open-source models such as **LLaMA 3** or **Mistral 7B** with **LoRA** (Low-Rank Adaptation) for fast prototyping, while also evaluating the feasibility of **RLHF** (Reinforcement Learning from Human Feedback) using internal domain experts — especially for critical decision-making processes, as required by the Q initiative."

---

## 🧱 Stack Overview

### 🧠 AI Models (Local via Ollama on Windows 11)

| Model Name               | Description |
|-------------------------|-------------|
| `llama3:latest`         | Main reasoning model |
| `mistral:latest`        | Compact and fast responses |
| `deepseek-llm:latest`   | Currently in use, can be benchmarked |
| `deepseek-coder-v2`     | Code-focused assistant |
| `codellama:13b`         | Strong coding assistant |
| `qwen2.5-coder:14b`     | LLM optimized for code + language |
| `moondream`, `llava`    | Multimodal/image support |
| `starcoder:15b`         | Developer-centric language model |
| `gemma3:27b`            | High-capacity reasoning model |
| `dolphin3:latest`       | Lightweight option for comparison |

All models managed via `Ollama` and run locally.

---

## 🧰 Tech Stack

### 🔧 Backend

- **Python 3.15** (latest)
- FastAPI for REST endpoints and inference handling
- LoRA fine-tuning pipelines via `peft` and `transformers`
- Local data store: SQLite or DuckDB for lightweight use
- Optional: LangChain or Haystack for orchestration

### 🌐 Frontend

- **Next.js** (latest version)
- TailwindCSS + custom gradient & neon effects
- React Hooks + Context for state
- SSR-ready for performance

### 🎨 Design (Theme)

Use gradient color transitions and unique neon-glow buttons.

**Color Palette (Gradient & Neon Effects):**

- `#cfe2be`
- `#b7caa7`
- `#9fb28f`
- `#879978`
- `#6f8160`

### 🧪 RLHF Strategy (Optional Phase 2)

- Collect user feedback via internal strategic experts
- Use that feedback to build preference datasets
- Train reward models and optimize with PPO or DPO

---

## 🧩 Modules

### 1. Prompt Manager

- Store and test prompt templates (chainable)
- UI and backend integration

### 2. Model Selector

- Dynamically switch between LLMs
- Evaluate performance via latency and accuracy

### 3. Feedback Loop

- Capture user feedback (👍 👎 + text)
- RLHF loop in separate container (optional)

### 4. Critical Reasoning Layer

- Cross-verify high-risk outputs with dual models (e.g., LLaMA + Mistral)
- Adds confidence threshold

---

## ✅ Goals for MVP

- Clear UX with selectable model engine
- Neon visual identity and gradient transitions
- Answer rating system
- Pythonic backend and modular design
- Prepared for RLHF and fine-tuning pipeline

---

## 💡 Name Suggestion

Let’s replace “Q” with a more futuristic and human-centric name:  
**AuroraAI** – representing dawn, clarity, and intelligence

---

## 📎 Deployment Environment (Win11 Local)

- Run models with `Ollama` CLI
- Serve backend with FastAPI + uvicorn
- Run frontend with `npm run dev` under Next.js

---

## 🔐 Security

- Use HTTPS even in local
- Token-based access for endpoints (JWT or OAuth2)
- Local encryption of logs and history (optional)

---

## 📝 Notes

This prompt is fully open-source oriented, fast to prototype, modular, and visually appealing. Perfect for demoing a smarter alternative to Q for the ADQ organization.
