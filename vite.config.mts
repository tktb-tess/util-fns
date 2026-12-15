import { defineConfig } from 'vite-plus';

const fileNames: readonly string[] = [
  'async_worker',
  'async_worker_post',
  'baillie_psw',
  'base64',
  'basejuso',
  'compression',
  'equality',
  'fraction',
  'fixed_array',
  'leb128',
  'math',
  'named_error',
  'oct',
  'pcg_minimal',
  'random',
  'util',
  'xoshiro_minimal',
  'index',
];

export default defineConfig((env) => {
  return {
    pack: {
      entry: fileNames.map((name) => `lib/${name}.ts`),
      dts: { tsc: { build: true } },
      format: ['esm'],
      outDir: 'dist/esm',
      platform: 'neutral',
    },
    fmt: {
      useTabs: false,
      tabWidth: 2,
      singleQuote: true,
      sortPackageJson: true,
      ignorePatterns: [],
    },
  };
});
