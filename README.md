# StayScape 🏨

A modern, responsive hotel booking frontend built with **React**, **Vite**, and **Tailwind CSS** — find and book the perfect hotel for your next adventure.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📖 About

StayScape is a hotel discovery and booking UI built as a frontend capstone project. It integrates with the public **Demo Hotels API** to display a searchable, filterable, responsive catalog of hotels, complete with detail pages, a booking modal, and a favorites list.

## ✨ Features

- 🏠 **Home Page** — Hero section, search bar, and a responsive hotel grid
- 🔍 **Search & Filter** — Search by name/location, filter by price range and rating
- 🏨 **Hotel Details Page** — Full hotel info with photo gallery and a booking modal
- ❤️ **Favorites** — Save hotels to `localStorage` and view them on a dedicated Favorites page
- 📱 **Responsive Design** — Optimized for mobile, tablet, and desktop
- 🎨 **Modern UI** — Clean layout, smooth transitions, custom gold accent theme
- ⚡ **Fast Dev Experience** — Powered by Vite's instant HMR

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18 (JSX) |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 7 |
| Icons | Lucide React |
| Linting | ESLint 9 (flat config) + React Hooks/Refresh plugins |
| Font | Inter (Google Fonts) |

## 🔗 Data Source

The app fetches hotel data directly from the public **Demo Hotels API**:

- **Docs:** https://demohotelsapi.pythonanywhere.com/
- **Endpoint:** https://demohotelsapi.pythonanywhere.com/hotels/

No API key is required. Data is fetched client-side and normalized for the UI in `src/services/api.js`.

## 📁 Project Structure

```
stayscape/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Footer.jsx
│   │   ├── HotelCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   └── Spinner.jsx
│   ├── hooks/
│   │   └── useHotels.js     # Custom hook for fetching/managing hotel data
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HotelDetailsPage.jsx
│   │   └── FavoritesPage.jsx
│   ├── services/
│   │   └── api.js           # API integration layer
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/<your-username>/stayscape.git
cd stayscape
npm install
```

### Development

```bash
npm run dev
```

App runs at **http://localhost:5173**

### Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment (Vercel)

**Option 1 — Vercel CLI**
```bash
npm i -g vercel
vercel
```

**Option 2 — GitHub Integration**
1. Push your code to GitHub (see below).
2. Import the repo at [vercel.com](https://vercel.com).
3. Vercel auto-detects the Vite setup — click **Deploy**.

No environment variables are required for the current setup.

## 📤 Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: StayScape hotel booking app"
git branch -M main
git remote add origin https://github.com/<your-username>/stayscape.git
git push -u origin main
```

## 📸 Screenshots

> Add screenshots/GIFs here once deployed, e.g.:
> `![Home](docs/screenshots/home.png)`

## 🔮 Future Improvements

- Real booking/reservation flow with confirmation
- User authentication and profile-based favorites (instead of localStorage)
- Map view for hotel locations
- Dark mode toggle
- Pagination or infinite scroll for large result sets

## 📄 License

MIT License
