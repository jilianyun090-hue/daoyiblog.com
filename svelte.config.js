import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: ['.svelte', '.md', '.svx'],
  preprocess: [
    vitePreprocess(),
    mdsvex({
      extensions: ['.md', '.svx']
    })
  ],
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: undefined,
      precompress: false,
      strict: true
    }),
    prerender: {
      handleHttpError: ({ path, referrer, message }) => {
        throw new Error(`预渲染发现异常链接: ${path} (来自 ${referrer}) — ${message}`);
      },
      handleMissingId: 'warn'
    },
    alias: {
      $data: 'src/lib/data',
      $components: 'src/lib/components',
      $styles: 'src/lib/styles'
    }
  }
};

export default config;
