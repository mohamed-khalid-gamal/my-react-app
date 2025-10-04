import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Build optimizations
  build: {
    target: 'es2015',
    minify: 'terser',
    sourcemap: false,
    reportCompressedSize: false, // Disable gzip size reporting for faster builds
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // More granular chunking for better caching
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'react-vendor';
            }
            if (id.includes('react-router')) {
              return 'router';
            }
            if (id.includes('axios')) {
              return 'http-client';
            }
            if (id.includes('motion') || id.includes('framer-motion')) {
              return 'animations';
            }
            if (id.includes('react-helmet')) {
              return 'seo';
            }
            return 'vendor';
          }
          
          // Split admin pages into separate chunks
          if (id.includes('/admin/')) {
            return 'admin';
          }
          
          // Split components into logical chunks
          if (id.includes('/components/')) {
            if (id.includes('AestheticSection')) {
              return 'aesthetic-components';
            }
            if (id.includes('Admin')) {
              return 'admin-components';
            }
            return 'components';
          }
        },
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (!assetInfo.name) return 'assets/[name]-[hash].[ext]';
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico|webp|avif)$/i.test(assetInfo.name)) {
            return `assets/images/[name]-[hash].${ext}`;
          }
          if (/\.(woff2?|eot|ttf|otf)$/i.test(assetInfo.name)) {
            return `assets/fonts/[name]-[hash].${ext}`;
          }
          if (/\.(css)$/i.test(assetInfo.name)) {
            return `assets/css/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        }
      }
    },
    chunkSizeWarningLimit: 500 // Lower warning limit to catch large chunks
  },

  // Development server
  server: {
    port: 5173,
    host: true, // Allow external connections
    proxy: {
      '/api': {
        target: 'https://elzahygroupback.premiumasp.net',
        changeOrigin: true,
        secure: true,
        configure: (proxy) => {
          proxy.on('error', (err: any) => {
            console.log('Proxy error:', err);
          });
          proxy.on('proxyReq', (_proxyReq: any, req: any) => {
            console.log('Sending Request to the Target:', req.method, req.url);
          });
          proxy.on('proxyRes', (proxyRes: any, req: any) => {
            console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
          });
        },
      }
    }
  },

  // Preview server (for testing built app)
  preview: {
    port: 4173,
    host: true
  },

  // Path resolution
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@pages': resolve(__dirname, 'src/pages'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@api': resolve(__dirname, 'src/api'),
      '@types': resolve(__dirname, 'src/types'),
      '@context': resolve(__dirname, 'src/context')
    }
  },

  // CSS optimization
  css: {
    devSourcemap: false,
    postcss: {
      plugins: [
        // Add PostCSS plugins for CSS optimization
      ]
    }
  },

  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-helmet-async',
      'axios',
      'motion',
      'framer-motion'
    ],
    exclude: ['@vite/client', '@vite/env'],
    force: true // Force re-optimization
  },

  // Define global constants
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString())
  }
})
