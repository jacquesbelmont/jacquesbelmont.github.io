# Jacques Belmont | Engineering Portfolio Website

**Personal website for software engineering, artificial intelligence, academic projects and technical writing.**

[Website](https://jacquesbelmont.github.io/) · [GitHub profile](https://github.com/jacquesbelmont)

![Astro](https://img.shields.io/badge/Astro-static%20site-FF5D01?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?logo=github)

## Overview

An Astro-based portfolio using TypeScript and Markdown/MDX to organize case studies, academic work, research and technical articles. GitHub Pages deployment is configured through GitHub Actions.

## Development

```bash
npm install
npm run dev
npm run build
```

## Content structure

| Path | Purpose |
|---|---|
| `src/data/projects.ts` | Project cards and case studies |
| `src/content/projects` | Professional projects |
| `src/content/academic-projects` | Academic work and experiments |
| `src/content/publications` | Publication records with verified editorial status |
| `src/content/articles` | Technical articles |

## Deployment

The workflow at `.github/workflows/deploy.yml` builds and publishes the site. In repository settings, select GitHub Actions as the Pages deployment source. Deployment requires a successful build and configuration; the website URL alone is not proof of a working deployment.

The documented workflow also performs HTTP checks after deployment. The separate private website repository and domain/DNS settings are outside this project's scope.

## Editorial and privacy policy

Before final publication, confirm the accuracy of career and academic claims, replace illustrative imagery with authorized media, verify publication metadata and links, and avoid exposing private client code or personal information. No repository-wide content license has been confirmed.

[Author: Jacques Belmont](https://github.com/jacquesbelmont)
