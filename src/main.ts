import { createSSRApp } from 'vue'
import App from './App.vue'

import './styles/index.scss'

export function createApp() {
  // 创建 vue 实例
  const app = createSSRApp(App)

  return {
    app,
  }
}
