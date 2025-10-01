import * as esbuild from 'esbuild';
// import * as path from 'path';
import * as fs from 'fs';

import { fileURLToPath } from 'url';
import path from 'path';
import { createEsBuildAdapter } from '@softarc/native-federation-esbuild';
import { federationBuilder } from '@softarc/native-federation/build.js';

export async function buildProject() {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);


    const projectName = 'react-remote-one';
    const tsConfig = 'tsconfig.json';
    const outputPath = `dist/${projectName}`;
    /*
        *  Step 1: Initialize Native Federation
    */

    await federationBuilder.init({
        options: {
            workspaceRoot: process.cwd(),
            outputPath,
            tsConfig,
            federationConfig: `/federation.config.cjs`,
            verbose: false,
        },

        /*
            * As this core lib is tooling-agnostic, you
            * need a simple adapter for your bundler.
            * It's just a matter of one function.
        */
        adapter: createEsBuildAdapter({ plugins: [] })
    });

    /*
        *  Step 2: Trigger your build process
        *
        *      You can use any tool for this. Here, we go with a very
        *      simple esbuild-based build.
        * 
        *      Just respect the externals in `federationBuilder.externals`.
    */

    fs.rmSync(outputPath, { force: true, recursive: true });

    await esbuild.build({
        // entryPoints: [path.resolve(process.cwd(), 'src/main.ts')],
        entryPoints: [`src/main.ts`],
        external: federationBuilder.externals,
        outdir: outputPath,
        bundle: true,
        platform: 'browser',
        format: 'esm',
        mainFields: ['es2020', 'browser', 'module', 'main'],
        conditions: ['es2020', 'es2015', 'module'],
        resolveExtensions: ['.ts', '.tsx', '.mjs', '.js'],
        tsconfig: tsConfig,
        splitting: true,
    });

    fs.copyFileSync(`public/index.html`, `${outputPath}/index.html`);
    fs.copyFileSync(`public/favicon.ico`, `${outputPath}/favicon.ico`);    
    // fs.copyFileSync(`styles.css`, `${outputPath}/styles.css`);

    /*
        *  Step 3: Let the build method do the additional tasks
        *       for supporting Native Federation
    */

    await federationBuilder.build();

    fs.copyFileSync(
        path.join(outputPath, 'remoteEntry.json'),
        path.join(__dirname, 'public', 'remoteEntry.json')
    );
}

buildProject()
    .then(() => console.log('✅ Build completed'))
    .catch((err) => {
        console.error('❌ Build failed:', err);
        process.exit(1);
    });