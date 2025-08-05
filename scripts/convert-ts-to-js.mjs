// scripts/convert-ts-to-js.mjs
// Usage: node scripts/convert-ts-to-js.mjs [rootDir]
// Converts all .ts/.tsx files inside the given directory (default ./src)
// to .js/.jsx, stripping TypeScript types via @swc/core.
// ---------------------------------------------------------------------
// 1. Installs dev deps (once): npm i -D @swc/core glob
// 2. Run: node scripts/convert-ts-to-js.mjs
// ---------------------------------------------------------------------

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { globSync } from 'glob';
import { transform } from '@swc/core';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const root = process.argv[2] || path.resolve(process.cwd(), 'src');

const files = globSync('**/*.{ts,tsx}', {
  cwd: root,
  absolute: true,
  ignore: ['**/*.d.ts'],
});

if (files.length === 0) {
  console.log('No TypeScript files found in', root);
  process.exit(0);
}

console.log(`Converting ${files.length} TypeScript files under ${root}...`);

await Promise.all(
  files.map(async (file) => {
    const ext = path.extname(file); // .ts or .tsx
    const isTsx = ext === '.tsx';
    const newExt = isTsx ? '.jsx' : '.js';
    const newFile = file.slice(0, -ext.length) + newExt;

    const src = await fs.readFile(file, 'utf8');

    const { code } = await transform(src, {
      filename: path.basename(file),
      sourceMaps: false,
      jsc: {
        parser: {
          syntax: 'typescript',
          tsx: isTsx,
          decorators: true,
          dynamicImport: true,
        },
        target: 'es2020',
        transform: {
          react: {
            runtime: 'automatic',
          },
        },
      },
      module: {
        type: 'es6',
      },
    });

    // Simple string replace to drop .ts / .tsx import extensions
    const fixed = code.replace(/\.tsx?['"]/g, (match) => match.replace(/\.tsx?/, newExt));

    await fs.writeFile(newFile, fixed, 'utf8');
    await fs.unlink(file);
    console.log(`  ✓ ${path.relative(root, file)} → ${path.relative(root, newFile)}`);
  })
);

console.log('🎉 Conversion complete!');
