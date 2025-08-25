/// <reference types="vite/client" />

import { ComponentCustomProperties } from 'vue'

declare module '*.vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    getOpenerEventChannel(): UniApp.EventChannel
  }
}
