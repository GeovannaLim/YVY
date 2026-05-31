# Y V Y
### Satellite-powered fertilizer intelligence

> Apply fertilizer where it matters. When it matters.

---

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts** — vegetation & soil charts
- **Lucide React** — icons

---

## Quick Start (Local)

```bash
# 1. Clone / unzip the project
cd yvy

# 2. Install dependencies
npm install

# 3. Copy env file
cp .env.example .env.local

# 4. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — auto-redirects to `/dashboard`.

---

## Environment Variables

Create `.env.local`:

```env
# Optional: real API keys for production data
COPERNICUS_CLIENT_ID=
COPERNICUS_CLIENT_SECRET=
WEATHER_API_KEY=
MAPBOX_TOKEN=

# If all empty, the platform runs in full DEMO mode automatically
```

---

## Project Structure

```
yvy/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── farms/route.ts
│   │   │   ├── fields/route.ts
│   │   │   ├── analysis/route.ts
│   │   │   ├── weather/route.ts
│   │   │   ├── recommendations/route.ts
│   │   │   ├── fertiscore/route.ts
│   │   │   └── report/route.ts
│   │   ├── dashboard/page.tsx
│   │   ├── farms/page.tsx
│   │   ├── fields/page.tsx        ← Cadastro de Talhão
│   │   ├── analysis/page.tsx
│   │   ├── recommendations/page.tsx
│   │   ├── fertiscore/page.tsx
│   │   ├── reports/page.tsx
│   │   ├── weather/page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   ├── KpiCard.tsx
│   │   ├── FieldMap.tsx
│   │   ├── RecommendationsPanel.tsx
│   │   ├── FertiScoreRing.tsx
│   │   └── VegetationChart.tsx
│   ├── lib/
│   │   ├── demo-data.ts           ← All mock data
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/farms` | List all farms |
| POST | `/api/farms` | Create new farm |
| GET | `/api/fields` | List all fields |
| GET | `/api/analysis` | NDVI, NDRE, stress index |
| GET | `/api/weather` | Current weather + forecast |
| GET | `/api/recommendations` | AI zone recommendations |
| GET | `/api/fertiscore` | FertiScore + history |
| GET | `/api/report` | Full executive report data |

---

## Deploy on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set env vars in Vercel dashboard or:
vercel env add COPERNICUS_CLIENT_ID
vercel env add WEATHER_API_KEY
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) — zero config, auto-deploy on push.

---

## Features

| Module | Description |
|--------|-------------|
| **Dashboard** | KPI cards, satellite map, AI recommendations, FertiScore |
| **Farms** | Farm listing with health scores and status |
| **Fields** | Field registration form (polygon, soil, fertilizer history) |
| **Analysis** | NDVI/NDRE time series, zone-level nutritional risk |
| **Recommendations** | AI engine: Where · How much · When · Impact |
| **FertiScore** | Waste avoided, efficiency, savings, environmental impact |
| **Reports** | Executive summary with PDF export |
| **Weather** | 3-day forecast, agrometeorological parameters |

---

## Demo Mode

All pages work out-of-the-box with **Fazenda Santa Maria** mock data:

- 🌾 Cultura: Soja · 1.245 ha
- 💚 Crop Health Score: 92/100
- ⚡ Fertilizer Efficiency: 87%
- 💰 Estimated Savings: R$ 18.450
- 🌿 Impact Avoided: -32%
- 🌧 Rain Risk (48h): Alto

---

*YVY — Where satellites meet soil.*
