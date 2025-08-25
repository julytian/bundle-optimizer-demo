import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import TurboConsole from 'unplugin-turbo-console/vite'
import UniHelperManifest from '@uni-helper/vite-plugin-uni-manifest'
import UniComponents from '@uni-helper/vite-plugin-uni-components'
import commonjs from '@rollup/plugin-commonjs'
import { UnifiedViteWeappTailwindcssPlugin } from 'weapp-tailwindcss/vite'
import Optimization from '@uni-ku/bundle-optimizer'
import postcssPlugins from './postcss.config'

// https://vitejs.dev/config/
export default defineConfig(({ command }) => {
  const isDevelopment = command === 'serve'
  return {
    envDir: resolve(__dirname, 'env'),
    build: {
      // 开发阶段启用源码映射：https://uniapp.dcloud.net.cn/tutorial/migration-to-vue3.html#需主动开启-sourcemap
      sourcemap: isDevelopment,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: !isDevelopment,
          drop_debugger: !isDevelopment,
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('src', import.meta.url)),
      },
    },
    plugins: [
      TurboConsole({}),
      // https://github.com/uni-helper/vite-plugin-uni-manifest
      UniHelperManifest(),
      // https://github.com/antfu/unplugin-auto-import
      AutoImport({
        imports: ['vue', 'pinia', 'uni-app'],
        dts: './src/types/auto-imports.d.ts',
        eslintrc: {
          enabled: true,
        },
        vueTemplate: true,
      }),
      // make sure put it before `Uni()`
      UniComponents({
        dts: './src/types/auto-components.d.ts',
      }),
      uni(),
      commonjs(),
      UnifiedViteWeappTailwindcssPlugin({}),
      Optimization({
        enable: {
          optimization: !isDevelopment,
          'async-import': false,
          'async-component': false,
        },
        logger: false,
      }),
    ],
    css: {
      postcss: {
        plugins: postcssPlugins,
      },
    },
  }
})
