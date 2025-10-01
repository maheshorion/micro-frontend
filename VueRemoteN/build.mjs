// build.mjs - Native Federation + esbuild + Vue (remote-first previewable)
import * as esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vue from 'unplugin-vue/esbuild';
import { esBuildAdapter } from '@softarc/native-federation-esbuild';
import { federationBuilder } from '@softarc/native-federation/build.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outDir = path.join(__dirname, 'dist');
const isWatch = process.argv.includes('--watch');

fs.mkdirSync(outDir, { recursive: true });

function writeIndexHtml() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Vue Remote App Preview</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./main.js"></script>
</body>
</html>`;
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

// 1) Build federation artefacts (exposes)
await federationBuilder.init({
  options: {
    workspaceRoot: __dirname,
    outputPath: 'dist', // relative to avoid double path issue
    federationConfig: 'federation.config.cjs',
    tsConfig: path.join(__dirname, 'tsconfig.json'),
    verbose: true,
    adapterOptions: {
      entryPoints: [
        './src/exposes/VueRemoteWebComponent.js',
        './src/exposes/VueRemoteAppComponent.js'
      ],
      outdir: outDir,
      entryNames: '[name]-[hash]',
      bundle: true,
      format: 'esm',
      splitting: true,
      sourcemap: true,
      target: 'esnext',
      logLevel: 'info',
      plugins: [], // exposes are plain JS
      loader: { '.js': 'js', '.css': 'css' }
    }
  },
  adapter: esBuildAdapter
});

// 2) Preview build (bundle Vue; DO NOT mark it external)
const appBuild = {
  entryPoints: ['src/main.js'],
  outdir: outDir,
  entryNames: 'main', // stable name so index.html can point to it
  bundle: true,
  format: 'esm',
  splitting: true,
  sourcemap: true,
  target: ['esnext'],
  logLevel: 'info',
  define: {
    'process.env.NODE_ENV': JSON.stringify(isWatch ? 'development' : 'production')
  },
  // IMPORTANT: don't set "external" here — we want vue bundled for preview
  plugins: [vue()],
  loader: { '.vue': 'ts', '.css': 'css' }
};

if (isWatch) {
  const ctx = await esbuild.context(appBuild);
  await ctx.watch();
  await federationBuilder.build({ watch: true });
  writeIndexHtml();
  console.log('\n[Remote] watch mode ready');
  console.log('Open: http://localhost:3003  (npm run preview)\n');
} else {
  await esbuild.build(appBuild);
  await federationBuilder.build();
  writeIndexHtml();
  console.log('\nBuild complete. Preview with: npm run preview (http://localhost:3003)\n');
}
