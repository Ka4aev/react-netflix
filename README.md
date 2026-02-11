# React Netflix Course

A modern Netflix-inspired web application built with React, TypeScript, Vite, and Redux Toolkit.

## 🚀 Features

- ⚡️ **React 19** with TypeScript
- 🎨 **Tailwind CSS** for styling
- 🔄 **Redux Toolkit** for state management
- 🎭 **Theme support** (dark/light mode)
- 🎬 **Movie browsing** with trailers
- ❤️ **Favorites system** with Redux
- 🔍 **Search functionality** 
- 📱 **Responsive design**
- 🏗️ **Feature-based architecture**


## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Redux Toolkit** - State management
- **React Router** - Routing
- **Tailwind CSS** - Styling

## 🚀 Getting Started

### Install dependencies
```bash
npm install
```

### Development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/     # Layout components
├── features/       # Feature modules (movies, theme)
├── hooks/          # Custom hooks
├── providers/      # Context providers
├── screens/        # Page components
├── shared/         # Shared resources (types, constants, UI)
└── store/          # Redux store and slices
```

## 🎯 State Management

This project uses a **hybrid approach**:
- **Redux Toolkit** - Global state (movies, favorites, search)
- **Context API** - UI state (theme)
- **Local state** - Component-specific state


## 🧩 Key Features

### Movies Management
- Browse movies with ratings
- Watch trailers in modal
- Add/remove favorites (Redux powered)
- Search and filter movies

### Theme System
- Dark/Light mode toggle
- Context API implementation
- Persistent theme preference

## 📝 Development Notes

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
