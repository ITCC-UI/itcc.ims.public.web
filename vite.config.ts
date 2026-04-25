import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import viteTsConfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'
// import { nitro } from 'nitro/vite'

const config = defineConfig({
  plugins: [
    devtools(),
    // nitro(),
    viteTsConfigPaths({
      projects: ['./tsconfig.json'],
    }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,

        // Automatically finds all static routes (like /devs) and prerenders them
        autoStaticPathsDiscovery: true,

        // Follows links found in prerendered pages and prerenders those too
        crawlLinks: true,

        // /page/index.html instead of /page.html — better for most hosts
        autoSubfolderIndex: true,
        failOnError: false,
      },
    }),
    viteReact(),
  ],
})

export default config
