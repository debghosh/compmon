# Competitor Monitor Demo - Local Setup

Run the interactive demo on your laptop!

## Quick Start

### Prerequisites
- Node.js 16+ installed ([download here](https://nodejs.org/))

### Setup Instructions

1. **Download the demo folder** to your laptop

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser** to the URL shown (usually `http://localhost:5173`)

That's it! The demo will start running automatically.

## What You'll See

- ✅ Real-time monitoring simulation
- ✅ Automatic scanning every 20 seconds
- ✅ Live change detection with AI analysis
- ✅ Interactive tabs (Live Feed, Alerts, Competitors)
- ✅ Pause/Resume functionality

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Dependencies not installing?**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Project Structure

```
demo-app/
├── index.html          # Entry HTML file
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # Main demo component
    └── index.css       # Global styles
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool (super fast!)
- **Lucide React** - Icons
- **Tailwind CSS** - Styling (via CDN in component)

Enjoy exploring the demo! 🚀
