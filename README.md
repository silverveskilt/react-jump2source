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
    "start": "REACT_APP_J2S_WORKSPACE_ROOT=$(pwd) craco start",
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

Since Vite only exposes environment variables prefixed with `VITE_` to client code, use those names in `App.tsx` instead of `process.env`:
```tsx
initJ2S({
  projectDir: import.meta.env.VITE_J2S_ROOT_PATH,
  resolver: import.meta.env.VITE_J2S_RESOLVER,
});
```

Set the matching variables in a `.env.development` file (or your shell) so they're picked up by Vite:
```env
VITE_J2S_ROOT_PATH=/path/to/your/project
VITE_J2S_RESOLVER=cursor
```

## Usage

```tsx
import { initJ2S } from 'react-jump2source';

function App() {
  // Only initialize react-jump2source in development
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      initJ2S({
        projectDir: process.env.REACT_APP_WORKSPACE_ROOT, // inject using $(pwd) during dev server start (example above)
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

- `projectDir` (required): Absolute path to your project's root directory. Example: /Users/John/repos/myReactApp
- `enabled` (optional): Whether the feature is enabled. Defaults to `process.env.NODE_ENV === 'development'`
- `resolver` (optional): How to generate the IDE URL. Can be:
  - `'cursor'`: Uses Cursor IDE format
  - `'vscode'`: Uses VS Code format
  - A custom function: `(filePath: string) => string`
- `trigger` (optional): Key combination (held while clicking) required to navigate. Defaults to `'meta'`.
  - `'meta'`: cmd-click on macOS / ctrl-click on Windows-Linux
  - `'shift'`: shift-click

Example of a custom resolver for using another IDEs (WebStorm, IntelliJ, etc.):
```tsx
initJ2S({
  projectDir: process.env.REACT_APP_WORKSPACE_ROOT || '',
  // The filePath argument will be in the format: components/MyComponent.tsx:32
  // where the last number is the line number in the file
  resolver: (filePath) => `anotherApp://openFile://${filePath}`
});
```

Set the `REACT_APP_WORKSPACE_ROOT` environment variable to your project's root directory:

```env
REACT_APP_WORKSPACE_ROOT=/path/to/your/project
```

(optional) Use `REACT_JUMP2SOURCE_IGNORE_PATHS` environment variable to exclude certain file paths:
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