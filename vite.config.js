import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm', '.mov', '.m4v', '.ogg']);

function localVideosApiPlugin() {
  return {
    name: 'local-videos-api',
    configureServer(server) {
      server.middlewares.use('/api/local-videos', (req, res, next) => {
        if (req.method !== 'GET') return next();
        try {
          const videosDir = path.resolve(process.cwd(), 'public', 'videos');
          if (!fs.existsSync(videosDir)) {
            fs.mkdirSync(videosDir, { recursive: true });
          }
          const entries = fs.readdirSync(videosDir, { withFileTypes: true });
          const videos = entries
            .filter(entry => entry.isFile() && VIDEO_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
            .map(entry => {
              const fullPath = path.join(videosDir, entry.name);
              const stat = fs.statSync(fullPath);
              return {
                name: entry.name,
                url: `/videos/${encodeURIComponent(entry.name)}`,
                sizeMB: +(stat.size / (1024 * 1024)).toFixed(1)
              };
            })
            .sort((a, b) => a.name.localeCompare(b.name, 'tr'));

          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ videos }));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: err.message, videos: [] }));
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [localVideosApiPlugin()]
});
