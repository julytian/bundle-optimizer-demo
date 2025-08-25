<template>
  <UniEcharts :custom-style="customStyle" :option="option"></UniEcharts>
</template>

<script lang="ts" setup>
import UniEcharts from 'uni-echarts'
import { LineChart, PictorialBarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
} from 'echarts/components'
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { provideEcharts } from 'uni-echarts/shared'
// 由于目前 uni-app 对于 npm 插件的编译机制问题
// 小程序端的 npm 插件内部无法正确获取到业务侧的 echarts
// 所以需要手动将 echarts 提供给插件用于构建图表
provideEcharts(echarts) // 🚨 注意：npm 方式需要添加这一行代码

echarts.use([
  LineChart,
  PictorialBarChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  CanvasRenderer,
])

defineProps({
  option: {
    type: Object,
    required: true,
  },
  customStyle: {
    type: Object,
    default: () => ({
      height: '500rpx',
    }),
  },
})
</script>
