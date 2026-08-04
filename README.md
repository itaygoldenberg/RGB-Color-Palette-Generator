<div align="center">

# RGB Color Palette Generator

**A compact color laboratory for creating, previewing and saving custom RGB values.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Generator-8b5cf6?style=for-the-badge&logo=githubpages&logoColor=white)](https://itaygoldenberg.github.io/RGB-Color-Palette-Generator/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

## Overview

RGB Color Palette Generator is a vanilla JavaScript utility for composing colors from red, green and blue channel values. Every valid color becomes a reusable visual swatch and remains available after the page is refreshed.

## Features

- Accept red, green and blue values from `0` to `255`.
- Reject invalid or incomplete color channels.
- Build the final CSS `rgb()` value automatically.
- Preview each generated color as a visual swatch.
- Record the creation time for every palette entry.
- Display the current number of saved colors.
- Persist the palette with browser `localStorage`.
- Remove saved entries when they are no longer needed.

## Data Flow

```text
R + G + B input -> range validation -> rgb() color -> swatch -> localStorage
```

## Tech Stack

| Technology | Role |
|---|---|
| HTML5 | Input controls and palette structure |
| CSS3 | Swatches, layout and responsive styling |
| JavaScript | Validation, color generation and rendering |
| Web Storage API | Persistent palette state |

## Project Structure

```text
RGB-Color-Palette-Generator/
|-- index.html     Generator interface
|-- style.css      Layout and swatch presentation
|-- main.js        RGB validation and storage logic
`-- README.md      Project documentation
```

## Run Locally

```bash
git clone https://github.com/itaygoldenberg/RGB-Color-Palette-Generator.git
cd RGB-Color-Palette-Generator
```

Open `index.html` in a modern browser. No dependencies or build tools are required.

## Author

Built by **Itay Goldenberg**.

[GitHub](https://github.com/itaygoldenberg) | [LinkedIn](https://www.linkedin.com/in/itay-goldenberg/)
