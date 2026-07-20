# Study Mate

Study Mate is an interactive flashcard and study application designed to help users learn and memorize complex topics, such as Computer Networking. Currently, it supports building bilingual study decks, facilitating the translation and management of technical content (like the Kurose & Ross Networking material) into Hebrew.

## Features

- **Interactive Flashcards:** Modern, responsive UI for studying flashcards.
- **Translation Management Pipeline:** Custom Node.js scripts to manage translation batches, allowing for chunked translation workflows and overlaying Hebrew text on top of original English content.
- **Python Scrapers:** Utilities to extract study questions and content automatically.
- **Modern Tech Stack:** Built with Vite, React, TanStack Start/Router, and styled using Tailwind CSS v4 and Radix UI components.

## Prerequisites

- Node.js (v22+ recommended)
- Bun or npm for package management

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd study-mate
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

## Development Workflow

To start the development server:

```bash
npm run dev
```

This will launch the Vite development server. You can access the app locally, typically at `http://localhost:5173`.

## Translation Pipeline

The project includes an advanced pipeline for translating decks efficiently in batches. It maintains an "overlay" file that merges English originals with Hebrew translations.

- **`npm run translate:batch`**: Generates a new batch of 25 untranslated flashcards from the master overlay file into a new `batch_XXX.tsv` file in `public/decks/translations/work_batches/`.
- **`npm run translate:apply`**: Applies the completed translations from the latest batch file back into the master `kurose_he_overlay.tsv` file.
- **`npm run build:he`**: Rebuilds the final Hebrew `.tsv` deck file by pulling the completed translations and formatting them correctly for the application to consume.

## Scrapers

There are Python scripts included for data extraction and processing:

- `scraper.py`: General scraper utility.
- `scraper_interactive.py`: Scraper specifically for interactive problem sets.

Ensure you have Python installed and run them as needed to fetch new question banks.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Routing & State:** [TanStack Router & Query](https://tanstack.com/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Building for Production

To build the project for production, run:

```bash
npm run build
```

This will output the static files into the `dist/` directory, ready to be deployed.
