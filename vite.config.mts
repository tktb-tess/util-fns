import { defineConfig, type UserConfig } from 'vite-plus';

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

const getFormat = () => {
  const format = process.env['AKN_BUILD_FORMAT'];

  if (format === 'esm' || format === 'iife') {
    return format;
  }

  return 'esm';
};

export default defineConfig((_env): UserConfig => {
  const format = getFormat();

  const entry = format === 'esm' ? fileNames.map((name) => `lib/${name}.ts`) : ['lib/index.ts'];
  const name = format === 'iife' ? 'UtilFns' : undefined;
  const outDir = `dist/${format}`;

  return {
    pack: {
      tsconfig: './tsconfig.app.json',
      entry,
      dts: true,
      format: [format],
      outDir,
      platform: 'neutral',
      minify: true,
      outputOptions: { name },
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
