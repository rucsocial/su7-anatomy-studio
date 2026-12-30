import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';

const path=(relative:string)=>fileURLToPath(new URL(relative,import.meta.url));
export default defineConfig({
  root:path('./vercel-app'),
  publicDir:path('./public'),
  plugins:[react()],
  resolve:{alias:{'@':path('./')}},
  css:{postcss:{plugins:[tailwindcss()]}},
  server:{host:'127.0.0.1',port:3015},
  build:{outDir:path('./dist/vercel'),emptyOutDir:true},
});
