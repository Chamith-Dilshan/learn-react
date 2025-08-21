# React + TypeScript + Vite + Tailwind CSS

This template provides a minimal setup to get React working in Vite with HMR, TypeScript, Tailwind CSS, and some ESLint rules.

---

## 📸 Project Preview

<!-- Add your project screenshots or GIFs here -->
![Project Screenshot 1](./src/assets/test.png)
---

## 🧩 Techniques & Features

- **Custom Hooks**: Encapsulate reusable logic (e.g., for managing todos, handling form state, or fetching data).
- **Reusable Components**: Modular React components such as TodoList, TodoItem, Button, and Input for consistent UI and maintainability.
- **TypeScript Types & Interfaces**: Strong typing for props, state, and data models (e.g., `Todo` type).
- **State Management with Hooks**: Use of `useState`, `useEffect`, and possibly `useReducer` for managing component and application state.
- **Props Drilling & Lifting State Up**: Passing data and callbacks between parent and child components for controlled state updates.
- **Conditional Rendering**: Dynamically display UI elements based on state (e.g., completed vs. active todos).
- **Event Handling**: Handle user interactions such as adding, toggling, and deleting todos.
- **Styling with Tailwind CSS**: Utility-first styling for responsive

## 🚀 Requirements

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) (v9+ recommended)
- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

---

## 🛠️ Installation

Follow these steps to set up the project:

### 1. Create your project

If you don’t have a Vite project yet, create one:

```sh
npm create vite@latest my-project
cd my-project
```

### 2. Install Tailwind CSS

Install Tailwind CSS and the Vite plugin:

```sh
npm install tailwindcss @tailwindcss/vite
```

### 3. Configure the Vite plugin

Add the Tailwind plugin to your `vite.config.ts`:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
```

### 4. Import Tailwind CSS

Add the following to your main CSS file (e.g., `src/index.css`):

```css
@import "tailwindcss";
```

### 5. Start your build process

Run the development server:

```sh
npm run dev
```

---

## 🧑‍💻 Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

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

export default tseslint.config([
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