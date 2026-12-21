# Ayan Kumar Batabyal — Data Science & AI Portfolio

Modern, responsive portfolio website showcasing research internships, LLM fine-tuning, agentic AI systems, large-scale NLP & econometrics, distributed pipelines, and computer vision projects.

## Live Demo
https://ayan074.github.io/portfolio/

## Highlights
- **Updated from latest CV (Dec 2026)** — IIEST Shibpur internship, FLAME University Glassdoor research, PriceScope microservices, AutoPrepAI multi-agent pipeline, and Gait Recognition
- **Interactive Category Filters** — Filter flagship projects by NLP & Data, Distributed Systems, LLMs & Agentic AI, or Computer Vision
- **Working Dark & Light Themes** — Persistent theme preference via `localStorage`
- **Messenger-Style Direct Message Widget** — Chat bubbles, timestamps, quick-reply chips, and direct JSON inbox delivery via Web3Forms (no email-app popup, no redirect)

## Activating Instant Direct Message Delivery
1. Visit https://web3forms.com and enter your email address to receive a free access key.
2. Open `script.js` and paste that key into:
   ```js
   const WEB3FORMS_ACCESS_KEY = 'YOUR_KEY_HERE';
   ```
3. Push the updated file to GitHub. Visitors can then message you straight inside the chat widget.

## Structure
```text
portfolio/
├── index.html          # Main semantic layout
├── style.css           # Dark/light theme tokens, glassmorphism & responsive grid
├── script.js           # Animations, project filters, counters & chat widget
├── Final_Resume.pdf    # Latest CV PDF
├── README.md           # Documentation
└── assets/             # Profile portrait & project illustrations
```
