import { defineConfig } from 'vite-plus';
import type { PackUserConfig } from 'vite-plus/pack';

const fileEntries: readonly string[] = [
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

const getFormatConfig = (): PackUserConfig => {
  const format = process.env['AKN_FORMAT_IIFE'] ? 'iife' : 'esm';

  if (format === 'esm') {
    return {
      format,
      entry: fileEntries.map((name) => `src/${name}.ts`),
      outDir: 'dist/esm',
      platform: 'neutral',
    };
  } else {
    return {
      format,
      entry: 'src/index.ts',
      outDir: 'dist/iife',
      minify: true,
      platform: 'browser',
      outputOptions: { name: 'UtilFns' },
    };
  }
};

export default defineConfig((_env) => {
  const conf = getFormatConfig();

  return {
    pack: {
      ...conf,
      dts: { generator: 'tsrs' },
    },

    fmt: {
      ignorePatterns: ['pnpm-lock.yaml'],
      useTabs: false,
      tabWidth: 2,
      singleQuote: true,
      sortPackageJson: true,
    },
    lint: {
      jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
      rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
      options: { typeAware: true, typeCheck: true },
    },
  };
});
