import { defineConfig } from 'vite-plus';
import prefresh from '@prefresh/vite';

export default defineConfig({
  base: '',
  plugins: process.env.VITEST ? [] : [prefresh()],
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  resolve: {
    alias: {
      react: 'preact/compat',
      'react-dom': 'preact/compat',
      'react-dom/client': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime',
      'react/jsx-dev-runtime': 'preact/jsx-dev-runtime',
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
  },
  build: {
    emptyOutDir: false,
    outDir: '../custom_components/vacuum_scheduler/www',
    sourcemap: false,
    lib: {
      entry: './src/index.ts',
      fileName: () => 'vacuum-scheduler-card.js',
      formats: ['es'],
    },
  },
  server: {
    port: 4106,
  },
  lint: {
    ignorePatterns: [
      'dist/**',
      'artifacts/**',
      'coverage/**',
      'node_modules/**',
      '.pnpm/**',
      '.tmp/**',
      '.venv/**',
    ],
    plugins: ['import', 'react', 'react-perf', 'promise', 'typescript', 'vitest', 'jsx-a11y'],
    options: {
      typeAware: true,
      typeCheck: false,
    },
    categories: {
      correctness: 'error',
      suspicious: 'warn',
      pedantic: 'warn',
      style: 'off',
      perf: 'off',
    },
    rules: {
      'no-console': ['error', { allow: ['error'] }],
    },
  },
  fmt: {
    ignorePatterns: ['dist/**', 'artifacts/**'],
    tabWidth: 2,
    useTabs: false,
    singleQuote: true,
    semi: true,
    experimentalSortPackageJson: true,
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'tests/*.test.js'],
  },
});
