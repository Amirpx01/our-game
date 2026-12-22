import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {fileURLToPath,URL} from 'node:url';
export default defineConfig({
  plugins:[react()],server:{host:'127.0.0.1',port:5173},
  build:{rollupOptions:{input:{game:fileURLToPath(new URL('./index.html',import.meta.url)),characters:fileURLToPath(new URL('./characters.html',import.meta.url))},output:{manualChunks(id){
    if(id.includes('/node_modules/three/'))return 'three';
  }}},chunkSizeWarningLimit:700}
});
