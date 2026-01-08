# Survey Admin Portal

A modern, responsive admin portal for managing surveys built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast development with Vite
- 📊 Data visualization with Recharts
- 🎯 Icons with Lucide React
- 🔄 API integration with Axios
- 🛣️ Client-side routing with React Router

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **Recharts** - Charting library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - The `.env` file contains:
     ```
     VITE_API_URL=http://localhost:5000
     ```
   - Update `VITE_API_URL` to match your backend API URL

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
survey-admin-portal/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components (routes)
│   ├── services/        # API services and utilities
│   │   └── api.js       # Axios instance with interceptors
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Helper functions
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles (Tailwind)
├── public/              # Static assets
├── .env                 # Environment variables
└── vite.config.js       # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The app uses Axios for API calls. The base configuration is in `src/services/api.js`:

```javascript
import api from './services/api';

// Make API calls
const response = await api.get('/surveys');
const data = await api.post('/surveys', surveyData);
```

The API client includes:
- Automatic bearer token authentication
- Response/request interceptors
- Error handling
- Base URL from environment variables

## Styling

This project uses Tailwind CSS. The configuration is in `tailwind.config.js`.

Example usage:
```jsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Hello World
</div>
```

## Environment Variables

All environment variables must be prefixed with `VITE_` to be accessible in the app:

- `VITE_API_URL` - Backend API URL

Access them in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Development Tips

1. **Hot Module Replacement (HMR)** is enabled by default
2. **ESLint** is configured for code quality
3. **Tailwind CSS IntelliSense** VSCode extension is recommended
4. API calls should go through the `api` service for consistency

## Contributing

1. Follow the existing code structure
2. Use Tailwind CSS for styling
3. Keep components small and reusable
4. Use custom hooks for shared logic

## License

ISC
