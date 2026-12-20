import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// Pages publiques statiques produites par site/generer.mjs, plus l'ancienne application (app.html).
function pagesDuSite(): Record<string, string> {
  const pages: Record<string, string> = {
    index: path.resolve(__dirname, 'index.html'),
    confidentialite: path.resolve(__dirname, 'confidentialite.html'),
    'mentions-legales': path.resolve(__dirname, 'mentions-legales.html'),
    demo: path.resolve(__dirname, 'demo.html'),
    tarifs: path.resolve(__dirname, 'tarifs.html'),
    app: path.resolve(__dirname, 'app.html'),
  }
  const dossier = path.resolve(__dirname, 'modules')
  if (fs.existsSync(dossier)) {
    for (const f of fs.readdirSync(dossier)) {
      if (f.endsWith('.html')) pages[`modules/${f.replace(/\.html$/, '')}`] = path.join(dossier, f)
    }
  }
  return pages
}

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
    // Désactiver le cache HTTP pour éviter les problèmes de cache navigateur
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    },
    // Améliorer le HMR pour éviter les problèmes de cache
    hmr: {
      overlay: true
    }
  },
  // Optimisations pour le développement
  optimizeDeps: {
    // Forcer la revalidation des dépendances
    force: true,
    // Ne pas mettre en cache les dépendances
    holdUntilCrawlEnd: false
  },
  // Désactiver le cache en développement
  clearScreen: false,
  // Désactiver le cache des modules en développement
  build: {
    rollupOptions: {
      input: pagesDuSite(),
      output: {
        // Ajouter un hash pour forcer le rechargement
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  }
})