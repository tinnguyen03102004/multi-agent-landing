# Multi-Agent Landing Page

Landing page giới thiệu hệ thống **Multi-Agent Orchestration** của Tôm Đại Hiệp.

## Cấu trúc

```
multi-agent-landing/
├── index.html      # Main HTML
├── style.css       # Styles (dark mode, glassmorphism)
├── script.js       # Animations & interactions
└── README.md       # Documentation
```

## Tech Stack

- **HTML5** - Semantic structure
- **Vanilla CSS** - Custom properties, glassmorphism, animations
- **Vanilla JS** - Scroll animations, interactions

## Design

- **Colors**: 
  - Background: `#0f0f23`
  - Primary Purple: `#7c3aed`
  - Cyan Accent: `#06b6d4`
  - Blue: `#3b82f6`
  
- **Fonts**:
  - Headings: Space Grotesk
  - Body: Inter

- **Effects**:
  - Glassmorphism cards
  - Gradient borders
  - Smooth scroll animations
  - Grid background animation

## Sections

1. **Hero** - Title, subtitle, ASCII architecture diagram
2. **Vấn đề** - 3 pain points why multi-agent is needed
3. **Giải pháp** - Adaptive Supervisor Pattern explanation
4. **Đội thợ** - 3 agent cards (Codex, Claude, Gemini)
5. **Quy trình** - 5-step workflow
6. **Phân công** - Task delegation matrix
7. **Triển khai** - 4-phase roadmap
8. **Footer** - Credits

## Chạy Local

Mở `index.html` trong browser hoặc:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```

## Credits

Thiết kế bởi **Tôm Đại Hiệp** 🦐

Version 1.0 | February 2026
