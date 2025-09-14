# Interactive Country Explorer

Interactive 3D web application that allows users to explore countries around the world using an immersive 3D globe interface. Built with React, Next.js, Three.js

## 🌍 Features

- **Interactive 3D Globe**: Rotate, zoom, and explore a beautiful 3D representation of Earth
- **Country Selection**: Click on country markers or select from search to view detailed information
- **Real-time Data**: Fetches live country data from the REST Countries API
- **Advanced Search**: Search countries by name with filtering
- **Smart Filtering**: Filter countries by region, population, and area
- **Responsive Design**: Optimized for desktop and tablet devices

- **Custom Animations**: Smooth country marker animations and camera transitions
- **Dark/Light Theme**: Toggle between light and dark themes
- **Performance Optimized**: Efficient 3D rendering with Three.js
- **Error Handling**: Comprehensive error handling for API requests

## 🚀 Tech Stack

- **Frontend**: React 18, Next.js 14
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei, GSAP
- **Styling**: Tailwind CSS, Shadcn UI, Radix UI
- **Language**: TypeScript
- **State Management**: Custom React hooks
- **API**: REST Countries API, geojson(wip)

## 🛠️ Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production

## 🎨 Design Decisions

- **Responsive Grid**: Adaptive layout for different screen sizes
- **Theme Support**: Dark/light mode with smooth transitions
- **Loading States**: Proper loading indicators and error handling
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Performance Optimizations

### 3D Rendering

- **Frustum Culling**: Only render visible objects

### React Optimizations

- **Memoization**: React.memo for expensive components
- **Bundle Optimization**: Tree shaking and chunk splitting
- **Lazy Loading**: Suspense boundaries for async components

## Challenges

- [x] filter only visible countries 3D Performance optimization
- [x] zoom to country on click with gsap animation
- [x] rotate camera to right place on Globe in action
