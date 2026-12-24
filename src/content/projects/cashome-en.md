---
title: "Cashome — Family Budget"
description: "100% local Progressive Web App (PWA) for planning a family budget in MXN and USD, with biweekly, monthly, and annual views, interactive charts, and offline support."
tags: ["React", "TypeScript", "Tailwind CSS", "PWA", "Zustand"]
lang: "en"
link: "https://jviera.github.io/cashome/"
github: "https://github.com/jviera/cashome"
featured: true
pubDate: 2026-12-23
---

A Progressive Web App (PWA) designed to manage and plan a family budget with complete privacy: all data is stored locally in the browser (`localStorage`), with no servers, accounts, or third-party tracking.

### Key Highlights:
- **Multi-currency (`MXN` & `USD`)**: Track income, expenses, and savings goals with automatic conversion using your configured exchange rate.
- **Configurable frequency**: Switch instantly between **biweekly**, **monthly**, and **annual** views while keeping each item's own frequency.
- **Percentage distribution**: Sliders for fixed expenses, variable expenses, and savings with quick presets (`50/30/20`, `60/20/20`, `70/20/10`, `40/30/30`) and one-click balancing to 100%.
- **Cash flow & interactive charts**: Compare *Target vs. Assigned vs. Available/Exceeded* with **Recharts** visualizations.
- **Backup & privacy**: Export and import full budgets as **JSON**, light/dark mode toggle, and offline PWA support.

### Tech Stack:
- React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide React, Recharts, Zustand, `vite-plugin-pwa`, and Vitest.
