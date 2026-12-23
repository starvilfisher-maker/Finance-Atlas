import {defineConfig} from 'astro/config'
import mdx from '@astrojs/mdx'
export default defineConfig({site:'https://starvilfisher-maker.github.io',base:'/Finance-Atlas/',integrations:[mdx()],vite:{build:{assetsInlineLimit:0}}})
