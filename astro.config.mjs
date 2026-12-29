import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  output: 'static',
  site: 'https://cocorillaaa.github.io',
  base: isGitHubPages ? '/landing-integranet' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
