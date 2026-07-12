# Best Out of Waste Website

A creative showcase website featuring best out of waste projects, with Vercel Speed Insights integration for performance monitoring.

## Features

- Interactive gallery of creative projects
- Feedback submission system
- Project idea submission
- **Vercel Speed Insights** for real-time performance monitoring

## Setup

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Build the Speed Insights bundle:
```bash
npm run build
```

This will create the `dist/speedInsights.js` file that is referenced in `index.html`.

## Development

To run a local development server:

```bash
npm run dev
```

To preview the production build:

```bash
npm run preview
```

## Deployment

This project is designed to be deployed on Vercel. The Speed Insights will automatically track real visitors on the production deployment.

**Note:** Speed Insights only tracks data in production mode. It will not collect metrics during local development.

## Speed Insights

The site includes Vercel Speed Insights to monitor real user performance metrics. The integration:

- Automatically tracks Core Web Vitals (LCP, FID, CLS, etc.)
- Only runs in production environment
- Uses the bundled `speedInsights.js` file loaded from the `/dist` directory
- Requires no additional configuration once deployed to Vercel

### How It Works

1. The `@vercel/speed-insights` package is installed as a dependency
2. The `speed-insights.js` file imports and initializes the Speed Insights module
3. Vite bundles this into a standalone script in the `dist/` folder
4. The HTML file loads this script via a `<script>` tag in the `<head>` section

## Project Structure

```
Website Best Out of Waste/
├── index.html              # Main HTML file with Speed Insights script
├── speed-insights.js       # Speed Insights initialization code
├── dist/
│   └── speedInsights.js   # Bundled Speed Insights script (generated)
├── package.json           # Project dependencies and scripts
├── vite.config.js        # Vite bundler configuration
└── README.md             # This file
```

## License

ISC
