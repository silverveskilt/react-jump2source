# react-jump2source

A React library that enables quick navigation from the UI elements to the source code using your favourite IDE.

![Jump to source demonstration](jump2source.gif)

## Installation

```bash
npm install react-jump2source --save-dev
```

## Setup

### For Create React App Projects

1. Install CRACO:
```bash
npm install @craco/craco --save-dev
```

2. Create a `craco.config.js` file in your project root:
```javascript
module.exports = {
  babel: {
    plugins: [
      require('react-jump2source/babel')
    ]
  }
};
```

3. Update your package.json scripts to use CRACO:
```json
{
  "scripts": {
    "start": "craco start",
  }
}
```

### For Custom React Projects

Add the Babel plugin to your `.babelrc` or `babel.config.js`:
```json
{
  "plugins": [
    "react-jump2source/babel"
  ]
}
```

### For Vite Projects

Conditionally add the Babel plugin to `@vitejs/plugin-react` in your `vite.config.ts`, only in development:
```ts
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  return {
    plugins: [
      react(env.DEV ? {
        babel: {
          plugins: [
            'react-jump2source/babel',
          ],
        },
      } : {}),
    ],
  };
});
```

Then call `initJ2S` in `App.tsx` (see Usage below). If you want to make the resolver configurable via an env var, Vite only exposes variables prefixed with `VITE_` to client code:
```tsx
initJ2S({
  resolver: import.meta.env.VITE_J2S_RESOLVER || 'cursor',
});
```

## Usage

```tsx
import { initJ2S } from 'react-jump2source';

function App() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      initJ2S({
        resolver: process.env.REACT_APP_J2S_RESOLVER || 'cursor'
      });
    }
  }, []);

  return (
    // Your app components
  );
}
```

### Configuration Options

- `enabled` (optional): Whether the feature is enabled. Defaults to `true`
- `resolver` (optional): How to generate the IDE URL. Can be:
  - `'cursor'`: Uses Cursor IDE format
  - `'vscode'`: Uses VS Code format
  - A custom function: `(filePath: string) => string`
- `trigger` (optional): Key combination (held while clicking) required to navigate. Defaults to `'meta'`.
  - `'meta'`: cmd-click on macOS / ctrl-click on Windows-Linux
  - `'shift'`: shift-click

Example of a custom resolver for using another IDE (WebStorm, IntelliJ, etc.):
```tsx
initJ2S({
  // filePath is the absolute path with line number: /path/to/project/src/components/MyComponent.tsx:32
  resolver: (filePath) => `anotherApp://openFile://${filePath}`
});
```

(optional) Use `REACT_J2S_IGNORE_PATHS`  environment variable to exclude certain file paths:
```env
REACT_JUMP2SOURCE_IGNORE_PATHS=src/components
```

## Features

- Automatically adds `data-source` attributes to components in development mode
- Enables ctrl/cmd-click (or shift-click, if configured) navigation from browser to your preferred IDE
- Supports multiple IDEs (Cursor, VS Code) with predefined resolvers
- Works with Create React App and custom React projects
- TypeScript support
- Zero impact in production builds

## License

MIT 