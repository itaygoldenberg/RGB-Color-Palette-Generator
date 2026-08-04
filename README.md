<p align="center">
  <img src="./docs/readme-banner.svg" alt="RGB Color Palette Generator animated project banner" width="100%" />
</p>

<p align="center">
  <a href="https://itaygoldenberg.github.io/RGB-Color-Palette-Generator/"><img src="./docs/actions/primary.svg" alt="Open the live RGB Color Palette Generator application" width="250" /></a>
  <a href="https://github.com/itaygoldenberg/RGB-Color-Palette-Generator"><img src="./docs/actions/source.svg" alt="View RGB Color Palette Generator source code" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Connect with Itay Goldenberg on LinkedIn" width="250" /></a>
</p>

<p align="center">
  <a href="#overview">Overview</a>&nbsp;&middot;&nbsp;
  <a href="#features">Features</a>&nbsp;&middot;&nbsp;
  <a href="#workflow">Workflow</a>&nbsp;&middot;&nbsp;
  <a href="#technology">Technology</a>&nbsp;&middot;&nbsp;
  <a href="#running-locally">Local setup</a>
</p>

> [!NOTE]
> A compact frontend utility centered on numeric validation, live color generation and persistent palettes.

## Overview

RGB Color Palette Generator is a focused browser utility for composing colors from red, green and blue channel values.

Each valid combination becomes a visual swatch with its RGB value and creation time, then remains available through localStorage.

<table><tr><td align="center" width="25%"><strong>3</strong><br /><sub>RGB channels</sub></td><td align="center" width="25%"><strong>0-255</strong><br /><sub>valid range</sub></td><td align="center" width="25%"><strong>LIVE</strong><br /><sub>color preview</sub></td><td align="center" width="25%"><strong>LOCAL</strong><br /><sub>saved palette</sub></td></tr></table>

| Project detail | Implementation |
|---|---|
| Input | Independent red, green and blue channels |
| Validation | Integer values restricted to 0-255 |
| Output | Live rgb() swatch and timestamp |
| Persistence | Browser-stored color collection |

## Contents

- [Overview](#overview)
- [Features](#features)
- [Workflow](#workflow)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Operational notes](#operational-notes)
- [Author](#author)

## Features

### Controlled color input

Each RGB channel is validated independently against the 0-255 range before a color can be generated.

### Immediate visual feedback

Valid values are converted into a CSS `rgb()` color and displayed as a visual swatch with its recorded timestamp.

### Reusable palette

Generated colors are stored locally, counted and restored whenever the application opens.

## Workflow

<p align="center">
  <img src="./docs/workflow.svg" alt="RGB Color Palette Generator animated application workflow" width="100%" />
</p>

## Technology

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="RGB Color Palette Generator primary technology logos" />
</p>

| Technology | Role |
|---|---|
| HTML5 | Numeric controls and palette structure |
| CSS3 | Swatches, layout and responsive styling |
| JavaScript | Range validation and color generation |
| Web Storage API | Persistent palette collection |

## Project structure

```text
RGB-Color-Palette-Generator/
|-- index.html     Generator interface
|-- style.css      Layout and swatch presentation
|-- main.js        RGB validation and storage logic
|-- docs/          README-only visual assets
`-- README.md      Project documentation
```

## Running locally

```bash
git clone https://github.com/itaygoldenberg/RGB-Color-Palette-Generator.git
cd RGB-Color-Palette-Generator
```

Open `index.html` in a modern browser. No dependencies or build tools are required.

## Operational notes

- Colors are represented with standard CSS rgb() values.
- The saved palette belongs to the current browser profile.

## Author

<p align="center">
  <strong>Itay Goldenberg</strong><br />
  Full Stack Developer Student
</p>

<p align="center">
  <a href="https://github.com/itaygoldenberg"><img src="./docs/actions/github.svg" alt="Itay Goldenberg on GitHub" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Itay Goldenberg on LinkedIn" width="250" /></a>
</p>
