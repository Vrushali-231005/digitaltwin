import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

function caseInsensitiveImagesPlugin() {
  return {
    name: 'case-insensitive-images',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && /^\/images\//i.test(req.url)) {
          const requestedPath = decodeURIComponent(req.url.split('?')[0]);
          const subPath = requestedPath.replace(/^\/images\//i, '');
          const candidates = [
            path.join(process.cwd(), 'public', 'images', subPath),
            path.join(process.cwd(), 'public', 'Images', subPath),
            path.join(process.cwd(), 'public', 'images', subPath.toLowerCase()),
            path.join(process.cwd(), 'public', 'Images', subPath.toLowerCase())
          ];
          
          const fileToServe = candidates.find(f => {
            try {
              return fs.existsSync(f) && fs.statSync(f).isFile();
            } catch {
              return false;
            }
          });

          if (fileToServe) {
            const ext = path.extname(fileToServe).toLowerCase();
            const mimeTypes = {
              '.png': 'image/png',
              '.jpg': 'image/jpeg',
              '.jpeg': 'image/jpeg',
              '.svg': 'image/svg+xml',
              '.webp': 'image/webp',
              '.gif': 'image/gif'
            };
            res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
            return fs.createReadStream(fileToServe).pipe(res);
          }
        }
        next();
      });
    },
    closeBundle() {
      const distDir = path.join(process.cwd(), 'dist');
      const distImages = path.join(distDir, 'Images');
      const distImagesLower = path.join(distDir, 'images');
      if (fs.existsSync(distImages) && !fs.existsSync(distImagesLower)) {
        try {
          fs.cpSync(distImages, distImagesLower, { recursive: true });
        } catch {
          // Ignore on case-insensitive filesystems
        }
      }
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    caseInsensitiveImagesPlugin(),
  ],
})

