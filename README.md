# Qurbanəli Feyzullayev Portfolio

Personal portfolio website for `qurbaneliii`, built with React, TypeScript, Vite, and Tailwind CSS, and deployed with GitHub Pages.

Live URL: <https://qurbaneliii.github.io>

## Overview

This repository contains the public portfolio website used to present projects, technical focus areas, and GitHub work. It is designed as a lightweight static frontend with curated project data and a GitHub Pages deployment workflow.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Deployment | GitHub Actions, GitHub Pages |

## Project Structure

```text
.
  src/                 Portfolio source code
  src/data/            Curated project data
  public/              Static assets
  .github/workflows/   GitHub Pages deployment
```

## Local Development

```bash
npm ci
npm run dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite dev server |
| `npm run build` | Type-check and build the site |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Deployment

This repository is configured for GitHub Pages through `.github/workflows/deploy.yml`.

For the user Pages repository `qurbaneliii.github.io`, Vite uses `base: "/"`.

If Pages does not deploy automatically, enable:

```text
Settings -> Pages -> Source -> GitHub Actions
```

## Content Notes

Project descriptions and evidence links are maintained in `src/data/projects.ts`. Recent GitHub activity is loaded only when the disclosure is opened. The main project cards and profile links are available independently of the GitHub API.

- [Colorectal external validation report](https://github.com/qurbaneliii/colorectal-field-cancerization/blob/9f721db1d498444996df13f54cb6a478554ca83b/reports/external_validation_report.md) and [ROC / precision-recall figure](https://github.com/qurbaneliii/colorectal-field-cancerization/blob/9f721db1d498444996df13f54cb6a478554ca83b/results/figures/external_validation_roc_pr.png).
- The DDR image is from the [committed Streamlit dashboard](https://github.com/qurbaneliii/ddr-ai-system/blob/1ec19012f7f0f1c3780f4d82dda186b901ea0c84/ddr_ai_system/docs/evidence/streamlit-overview.png).
- The ARIA image is from the [light-mode Create screen](https://github.com/qurbaneliii/AI-Social-Media-Manager/blob/7166329fd1209292ed020b5975f6ec4ef3d99063/docs/product/screenshots/after/light/desktop/create-1440x900.png).
- The sharing card is published from the public folder as social-preview.png.

## Status

Status: Active portfolio website.
